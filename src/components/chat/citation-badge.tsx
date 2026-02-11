"use client";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Book, FileText, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  id: string;
  page?: string;
  source?: {
    name: string;
    category: "official" | "scripture";
    url?: string;
  };
};

export function CitationBadge({ id, page, source }: Props) {
  const isScripture = source?.category === "scripture";

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          aria-label={`Rujukan ${id}: ${source?.name || 'Dokumen'}`}
          className={cn(
            "inline-flex items-center gap-1 mx-1 px-1.5 py-0.5 rounded-full text-[10px] font-medium cursor-pointer transition-all hover:scale-105 active:scale-95 align-middle transform -translate-y-0.5",
            isScripture 
              ? "bg-amber-100 text-amber-800 border border-amber-300 shadow-[0_0_8px_rgba(217,119,6,0.3)]"
              : "bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20"
          )}
        >
          {isScripture ? <Sparkles className="w-3 h-3" /> : <Book className="w-3 h-3" />}
          <span>{id}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-64 p-3 bg-white border shadow-lg">
        <div className="space-y-2">
          <div className="flex items-start gap-2">
            <FileText className={cn("w-4 h-4 mt-0.5", isScripture ? "text-amber-600" : "text-primary")} />
            <div>
              <h4 className="text-xs font-bold text-stone-800 leading-tight">
                {source?.name || "Rujukan Umum"}
              </h4>
              <p className="text-[10px] text-stone-500 capitalize">
                {isScripture ? "Dalil Syar'i" : "Dokumen Resmi"}
              </p>
            </div>
          </div>
          
          {page && (
            <div className="bg-stone-50 px-2 py-1 rounded text-[10px] text-stone-600 font-mono">
              Halaman {page}
            </div>
          )}

          {source?.url && (
            <a 
              href={source.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[10px] text-primary hover:underline block text-right pt-2"
            >
              Buka Dokumen PDF &rarr;
            </a>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
