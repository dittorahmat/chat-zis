"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Edit3, CircleAlert, Sparkles } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toTerbilang } from "@/lib/zis/terbilang";
import { cn } from "@/lib/utils";

type Props = {
  amount: string;
  unit: "rupiah" | "gram";
  description: string;
  onConfirm: () => void;
  onEdit: () => void;
};

/**
 * ConfirmationCard Component
 * Verifikasi visual untuk angka yang diekstrak AI.
 */
export function ConfirmationCard({ amount, unit, description, onConfirm, onEdit }: Props) {
  const [isConfirmed, setIsConfirmed] = useState(false);

  const formattedAmount = unit === "rupiah" 
    ? new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(Number(amount))
    : `${amount} Gram`;

  const terbilang = toTerbilang(amount, unit);

  const handleConfirm = () => {
    setIsConfirmed(true);
    setTimeout(() => {
      onConfirm();
    }, 1500); // Allow animation to play
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="my-4 relative"
    >
      <Card className={cn(
        "transition-all duration-500 overflow-hidden",
        isConfirmed 
          ? "bg-emerald-600 border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.4)]" 
          : "bg-primary/5 border-primary/20 shadow-md"
      )}>
        <CardHeader className="pb-2">
          <CardTitle className={cn(
            "text-xs font-semibold uppercase tracking-wider flex items-center gap-2",
            isConfirmed ? "text-white" : "text-primary"
          )}>
            {isConfirmed ? <Sparkles className="w-3 h-3 animate-spin" /> : <Edit3 className="w-3 h-3" />}
            {isConfirmed ? "Data Diverifikasi" : `Konfirmasi ${description}`}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-3">
          <motion.div 
            animate={isConfirmed ? { scale: 1.1, y: -2 } : {}}
            className={cn(
              "text-2xl font-bold font-mono tabular-nums tracking-tighter break-all",
              isConfirmed ? "text-white" : "text-stone-900"
            )}
          >
            {formattedAmount}
          </motion.div>
          
          <AnimatePresence mode="wait">
            {!isConfirmed && (
              <motion.div 
                exit={{ opacity: 0, height: 0 }}
                className="flex items-start gap-2 p-2 bg-white/50 rounded border border-primary/10"
              >
                <CircleAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span className="text-[11px] text-stone-600 italic leading-snug">
                  Terbilang: <strong>{terbilang}</strong>
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>

        <CardFooter className={cn(
          "grid grid-cols-2 gap-2 p-3 transition-colors",
          isConfirmed ? "bg-emerald-700/50" : "bg-primary/10"
        )}>
          {!isConfirmed ? (
            <>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={onEdit}
                className="text-xs border-primary/20 hover:bg-white hover:text-primary"
              >
                Ubah Angka
              </Button>
              <Button 
                size="sm" 
                onClick={handleConfirm}
                className="text-xs bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm"
              >
                <Check className="mr-1 w-3 h-3" /> Ya, Benar
              </Button>
            </>
          ) : (
            <div className="col-span-2 text-center py-1 text-xs text-white font-medium flex items-center justify-center gap-2">
              <Check className="w-4 h-4" /> Bismillah, dicatat...
            </div>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  );
}