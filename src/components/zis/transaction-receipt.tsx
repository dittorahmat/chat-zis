"use client";

import React, { useRef, useState, useEffect } from "react";
import { toPng } from "html-to-image";
import { Download, ExternalLink, ScrollText, Heart, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useTenant } from "@/components/providers/tenant-provider";
import { toTerbilang } from "@/lib/zis/terbilang";
import { PaymentMethodCard } from "./payment-method-card";
import { cn } from "@/lib/utils";

type Props = {
  amount: string;
  category: string;
  explanation: string;
};

export function TransactionReceipt({ amount, category, explanation }: Props) {
  const tenant = useTenant() as any;
  const receiptRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);
  const [transactionId, setTransactionId] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isLoadingId, setIsLoadingId] = useState(true);

  // Niat Text Mapping
  const niatTexts: Record<string, { arab: string, latin: string, translation: string }> = {
    profesi: {
      arab: "نَوَيْتُ أَنْ أُخْرِجَ زَكَاةَ مَالِي فَرْضًا لِلَّهِ تَعَالَى",
      latin: "Nawaitu an ukhrija zakata maali fardhan lillahi ta'ala.",
      translation: "Saya berniat mengeluarkan zakat harta saya, fardhu karena Allah Ta'ala."
    },
    fitrah: {
      arab: "نَوَيْتُ أَنْ أُخْرِجَ زَكَاةَ الْفِطْرِ عَنْ نَفْسِي فَرْضًا لِلَّهِ تَعَالَى",
      latin: "Nawaitu an ukhrija zakatal fithri 'an nafsi fardhan lillahi ta'ala.",
      translation: "Saya berniat mengeluarkan zakat fitrah untuk diri saya sendiri, fardhu karena Allah Ta'ala."
    },
    default: {
      arab: "نَوَيْتُ أَنْ أُخْرِجَ زَكَاةَ مَالِي فَرْضًا لِلَّهِ تَعَالَى",
      latin: "Nawaitu an ukhrija zakata maali fardhan lillahi ta'ala.",
      translation: "Saya berniat mengeluarkan zakat harta saya, fardhu karena Allah Ta'ala."
    }
  };

  const niat = niatTexts[category.toLowerCase()] || niatTexts.default;

  // Parse bank accounts from tenant data (JSON string or placeholder)
  const bankAccounts = React.useMemo(() => {
    try {
      if (typeof tenant?.bankAccountInfo === "string") {
        return JSON.parse(tenant.bankAccountInfo);
      }
      return [
        { bankName: "BSI", accountNumber: "7001234567", holderName: tenant?.name || "Lembaga ZIS", category: "all" },
        { bankName: "Muamalat", accountNumber: "1010098765", holderName: tenant?.name || "Lembaga ZIS", category: "all" }
      ];
    } catch {
      return [];
    }
  }, [tenant]);

  // Create transaction on mount - with fix for strict mode double calls
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const init = async () => {
      try {
        const res = await fetch("/api/transaction/create", {
          method: "POST",
          body: JSON.stringify({
            tenantId: tenant?.id,
            slug: tenant?.slug || "ZIS",
            amount,
            category
          }),
        });
        const data = await res.json();
        if (data.success) setTransactionId(data.transactionId);
      } catch (e) {
        console.error("Init transaction failed", e);
      } finally {
        setIsLoadingId(false);
      }
    };
    init();
  }, []);

  const handleDownload = async () => {
    if (!receiptRef.current) return;
    setIsGenerating(true);
    try {
      // Small delay to ensure styles are applied
      const dataUrl = await toPng(receiptRef.current, { 
        quality: 1, 
        pixelRatio: 2,
        cacheBust: true 
      });
      const link = document.createElement("a");
      link.download = `kuitansi-${transactionId || "zis"}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Failed to generate image", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const formattedAmount = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(Number(amount));
  const terbilang = toTerbilang(amount);

  return (
    <div className="my-6 space-y-4">
      {/* Container for Image Capture */}
      <div 
        ref={receiptRef}
        className="p-6 bg-white border rounded-2xl shadow-md relative overflow-hidden"
        style={{ backgroundImage: 'radial-gradient(var(--primary) 0.5px, transparent 0.5px)', backgroundSize: '24px 24px', opacity: 0.95 }}
      >
        <div className="absolute inset-0 bg-white/95 -z-10" />
        
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-xl font-bold text-primary leading-tight">{tenant?.name || "Chat-ZIS"}</h2>
            <div className="flex items-center gap-1.5 mt-1">
              {isLoadingId ? (
                <div className="h-3 w-24 bg-stone-100 animate-pulse rounded" />
              ) : (
                <p className="text-[9px] text-stone-400 uppercase tracking-widest font-mono">{transactionId}</p>
              )}
            </div>
          </div>
          <div className="bg-primary p-2.5 rounded-xl text-white shadow-lg shadow-primary/20">
            <ScrollText className="w-5 h-5" />
          </div>
        </div>

        <div className="space-y-5 mb-8">
          <div>
            <label className="text-[9px] text-stone-400 uppercase font-bold tracking-wider">Jenis Ibadah</label>
            <p className="text-sm font-semibold text-stone-800 capitalize flex items-center gap-1.5 mt-0.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-primary" /> Zakat {category}
            </p>
          </div>
          
          <div>
            <label className="text-[9px] text-stone-400 uppercase font-bold tracking-wider">Nominal</label>
            <div className={cn(
              "font-bold text-stone-900 font-mono tabular-nums leading-none mt-1 break-all",
              amount.length > 9 ? "text-2xl" : "text-3xl"
            )}>
              {formattedAmount}
            </div>
            <p className="text-[10px] text-primary italic mt-1.5 font-medium leading-relaxed">
              Terbilang: {terbilang}
            </p>
          </div>

          <div className="pt-4 border-t border-stone-100 space-y-3">
            <div className="text-center space-y-2 py-2 bg-stone-50 rounded-xl border border-stone-100">
              <p className="text-sm font-serif text-stone-800" dir="rtl">{niat.arab}</p>
              <p className="text-[9px] text-stone-500 italic px-4">{niat.latin}</p>
              <p className="text-[9px] text-stone-400 px-4">"{niat.translation}"</p>
            </div>
            <p className="text-[9px] text-stone-400 text-center leading-relaxed flex items-center justify-center gap-1">
              <Heart className="w-2.5 h-2.5 text-red-400 fill-current" />
              Semoga menjadi pembersih harta dan jiwa Bapak/Ibu.
            </p>
          </div>
        </div>

        <div className="text-center text-[7px] text-stone-300 uppercase tracking-[0.2em] border-t pt-4">
          Diterbitkan secara amanah oleh asisten digital
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <Button 
          variant="outline" 
          onClick={handleDownload} 
          disabled={isGenerating || isLoadingId}
          className="w-full bg-white text-stone-700 border-stone-200 hover:bg-stone-50 rounded-xl h-11"
        >
          <Download className="w-4 h-4 mr-2" /> 
          {isGenerating ? "Menyiapkan..." : "Simpan Gambar"}
        </Button>
        
        <Sheet>
          <SheetTrigger asChild>
            <Button disabled={isLoadingId} className="w-full bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 rounded-xl h-11">
              Lanjut Pembayaran <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[85vh] rounded-t-3xl sm:max-w-md sm:mx-auto border-t-0 p-0 overflow-hidden">
            <div className="bg-primary h-1.5 w-16 mx-auto rounded-full mt-3 mb-1 opacity-20" />
            <div className="p-6">
              <SheetHeader className="mb-6">
                <SheetTitle className="text-center text-primary font-bold">Checkout Ibadah</SheetTitle>
              </SheetHeader>
              <PaymentMethodCard 
                transactionId={transactionId}
                amount={formattedAmount}
                bankAccounts={bankAccounts}
                adminPhone={tenant?.adminPhone || "081234567890"}
                tenantName={tenant?.name || "Lembaga ZIS"}
                qrisUrl={null}
              />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}