"use client";

import React from "react";
import { motion } from "framer-motion";
import { HandHeart, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAdab } from "@/hooks/use-adab";
import { useTenant } from "@/components/providers/tenant-provider";

export function AkadBubble() {
  const { setAgreed } = useAdab();
  const tenant = useTenant() as any;

  const greeting = tenant?.customGreeting || "Assalamu'alaikum, saya asisten digital Anda.";
  const akad = tenant?.adabAgreementText || "Sebelum kita mulai, mohon setujui akad konsultasi ini agar percakapan kita berkah dan amanah.";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className="flex w-full mb-6 justify-start"
    >
      <div className="max-w-[90%] bg-white border border-primary/20 rounded-2xl rounded-bl-none shadow-md overflow-hidden">
        {/* Banner Image */}
        <div className="h-32 w-full overflow-hidden">
          <img 
            src="/images/sedekah.webp" 
            alt="Sedekah Banner" 
            className="w-full h-full object-cover opacity-90"
          />
        </div>

        <div className="p-4 space-y-3">
          <div className="flex items-center gap-2 text-primary font-bold text-sm">
            <HandHeart className="w-4 h-4" />
            <span>Akad Konsultasi</span>
          </div>
          
          <div className="space-y-3 text-sm text-stone-700 leading-relaxed">
            <p className="font-semibold text-stone-900">{greeting}</p>
            <p className="italic text-stone-600 bg-stone-50 p-3 rounded-xl border border-stone-100">
              "{akad}"
            </p>
            <div className="text-[11px] text-stone-500 bg-emerald-50/50 p-2 rounded-lg">
              <strong>Privasi:</strong> Data Anda disensor otomatis dan tidak disimpan permanen oleh sistem kami.
            </div>
          </div>
        </div>
        
        <div className="bg-primary/5 p-3 border-t border-primary/10">
          <Button 
            onClick={() => setAgreed(true)} 
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold shadow-lg shadow-primary/20"
          >
            Bismillah, Mulai <ChevronRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
