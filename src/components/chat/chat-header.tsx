"use client";

import { ShieldCheck, Settings2, BookOpenCheck, Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useAdab } from "@/hooks/use-adab";
import { useAccessibility } from "@/hooks/use-accessibility";
import { useTenant } from "@/components/providers/tenant-provider";

/**
 * ChatHeader Component
 */
export function ChatHeader({ institutionName }: { institutionName: string }) {
  const tenant = useTenant();
  const { isAgreed } = useAdab();
  const { fontSize, setFontSize, speechRate, setSpeechRate } = useAccessibility();

  return (
    <header className="relative flex items-center justify-between p-4 bg-primary text-primary-foreground shadow-lg sticky top-0 z-10 overflow-hidden min-h-[90px]">
      {/* Header Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/sedekah.webp" 
          alt="" 
          className="w-full h-full object-cover opacity-30 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col">
        <h1 className="font-bold text-xl chat-text truncate max-w-[150px] sm:max-w-xs drop-shadow-sm">{institutionName}</h1>
        {/* Knowledge Indicator */}
        <div className="flex items-center gap-1 mt-0.5">
          {tenant?.hasActiveDocs ? (
            <div className="flex items-center gap-1 text-[10px] text-emerald-100 font-bold uppercase tracking-tighter">
              <BookOpenCheck className="w-3 h-3" />
              Rujukan Resmi Aktif
            </div>
          ) : (
            <div className="flex items-center gap-1 text-[10px] text-emerald-200/70 font-medium uppercase tracking-tighter">
              <Info className="w-3 h-3" />
              Pengetahuan Umum
            </div>
          )}
        </div>
      </div>
      
      <div className="relative z-10 flex items-center gap-3">
        {/* Privacy Shield */}
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className={`flex items-center gap-1 cursor-help transition-colors duration-500 ${isAgreed ? "text-white" : "text-emerald-300"}`}>
                <ShieldCheck className={`w-5 h-5 ${isAgreed ? "animate-pulse" : ""}`} />
                <span className="text-[10px] sm:text-xs font-medium hidden sm:inline">{isAgreed ? "Privacy ON" : "Standby"}</span>
              </div>
            </TooltipTrigger>
            <TooltipContent className="bg-white text-emerald-900 border-emerald-200">
              <p className="max-w-xs text-xs leading-relaxed">
                Data pribadi Anda disensor otomatis.
              </p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        {/* Accessibility Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-white/20 text-white">
              <Settings2 className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Ukuran Teks</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => setFontSize(16)}>
              <span className={fontSize === 16 ? "font-bold" : ""}>Normal (16px)</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setFontSize(20)}>
              <span className={fontSize === 20 ? "font-bold" : ""}>Besar (20px)</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setFontSize(24)}>
              <span className={fontSize === 24 ? "font-bold" : ""}>Sangat Besar (24px)</span>
            </DropdownMenuItem>
            
            <DropdownMenuSeparator />
            
            <DropdownMenuLabel>Kecepatan Suara</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => setSpeechRate(0.8)}>
              <span className={speechRate === 0.8 ? "font-bold" : ""}>Lambat (Jelas)</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSpeechRate(1.0)}>
              <span className={speechRate === 1.0 ? "font-bold" : ""}>Normal</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSpeechRate(1.2)}>
              <span className={speechRate === 1.2 ? "font-bold" : ""}>Cepat</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}