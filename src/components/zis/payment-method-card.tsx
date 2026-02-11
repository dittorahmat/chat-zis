"use client";

import React, { useState } from "react";
import { Copy, Check, MessageCircle, QrCode, Banknote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { createWaLink, cn } from "@/lib/utils";

type BankAccount = {
  bankName: string;
  accountNumber: string;
  holderName: string;
  category: string;
};

type Props = {
  transactionId: string;
  amount: string;
  bankAccounts: BankAccount[];
  adminPhone: string;
  tenantName: string;
  qrisUrl?: string | null;
};

const BANK_COLORS: Record<string, string> = {
  bsi: "bg-[#00a39e] text-white",
  muamalat: "bg-[#5c2d91] text-white",
  mandiri: "bg-[#003d79] text-white",
  bca: "bg-[#0060af] text-white",
  default: "bg-stone-100 text-stone-500"
};

export function PaymentMethodCard({ transactionId, amount, bankAccounts, adminPhone, tenantName, qrisUrl }: Props) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text.replace(/\D/g, ""));
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleWaClick = () => {
    const url = createWaLink(adminPhone, transactionId, amount, tenantName);
    window.open(url, "_blank");
  };

  return (
    <div className="space-y-6">
      {/* Transaction Summary inside Drawer */}
      <div className="bg-primary/5 p-4 rounded-2xl border border-primary/10 text-center space-y-1">
        <p className="text-[10px] text-stone-400 uppercase font-bold tracking-widest">Total Pembayaran</p>
        <p className="text-2xl font-bold text-stone-900 font-mono tabular-nums">{amount}</p>
        <p className="text-[9px] text-stone-400 font-mono uppercase mt-1">{transactionId}</p>
      </div>

      <Tabs defaultValue="bank" className="w-full">
        <TabsList className={cn(
          "grid w-full bg-stone-100 p-1 rounded-xl",
          qrisUrl ? "grid-cols-2" : "grid-cols-1"
        )}>
          <TabsTrigger value="bank" className="data-[state=active]:bg-white rounded-lg gap-2">
            <Banknote className="w-4 h-4" /> Transfer Bank
          </TabsTrigger>
          {qrisUrl && (
            <TabsTrigger value="qris" className="data-[state=active]:bg-white rounded-lg gap-2">
              <QrCode className="w-4 h-4" /> QRIS
            </TabsTrigger>
          )}
        </TabsList>
        
        <TabsContent value="bank" className="mt-4 space-y-3">
          {bankAccounts.length === 0 ? (
            <div className="text-center text-xs text-stone-400 py-10 bg-stone-50 rounded-xl border border-dashed">
              Belum ada data rekening tersedia.
            </div>
          ) : (
            bankAccounts.map((bank, idx) => {
              const bankKey = bank.bankName.toLowerCase();
              const colorClass = BANK_COLORS[bankKey] || BANK_COLORS.default;
              
              return (
                <Card key={idx} className="p-3 border-stone-200 flex justify-between items-center bg-white shadow-sm hover:border-primary/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-[10px] font-bold shadow-inner", colorClass)}>
                      {bank.bankName.substring(0, 3).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-stone-400">{bank.bankName}</p>
                      <p className="font-mono font-bold text-stone-800 text-lg tracking-tight tabular-nums">{bank.accountNumber}</p>
                      <p className="text-[10px] text-stone-500 truncate max-w-[150px]">{bank.holderName}</p>
                    </div>
                  </div>
                  <Button 
                    size="icon" 
                    variant="ghost" 
                    onClick={() => handleCopy(bank.accountNumber, idx)}
                    className={copiedIndex === idx ? "text-emerald-600 bg-emerald-50" : "text-stone-300 hover:text-primary"}
                  >
                    {copiedIndex === idx ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </Card>
              );
            })
          )}
        </TabsContent>
        
        {qrisUrl && (
          <TabsContent value="qris">
            <div className="flex flex-col items-center justify-center p-6 border rounded-2xl bg-white shadow-inner">
              <img src={qrisUrl} alt="QRIS Code" className="w-48 h-48 object-contain" />
              <p className="mt-4 text-[10px] text-center text-stone-500 leading-relaxed italic">
                "Scan kode di atas menggunakan aplikasi bank <br/>atau e-wallet pilihan Anda."
              </p>
            </div>
          </TabsContent>
        )}
      </Tabs>

      <div className="space-y-3 pt-2">
        <Button 
          onClick={handleWaClick} 
          className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold h-12 shadow-lg shadow-green-500/20 rounded-xl"
        >
          <MessageCircle className="w-5 h-5 mr-2" /> Konfirmasi via WhatsApp
        </Button>
        <div className="text-center">
          <p className="text-[10px] text-stone-400">
            Pastikan Anda menyimpan bukti transfer untuk verifikasi.
          </p>
        </div>
      </div>
    </div>
  );
}