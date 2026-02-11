"use client";

import React, { useEffect, useRef, useState } from "react";
import { useChat } from "ai/react";
import { ChatBubble } from "./chat-bubble";
import { ChatHeader } from "./chat-header";
import { ConfirmationCard } from "@/components/zis/confirmation-card";
import { TransactionReceipt } from "@/components/zis/transaction-receipt";
import { AkadBubble } from "./akad-bubble";
import { Button } from "@/components/ui/button";
import { Square } from "lucide-react";
import { useTenant } from "@/components/providers/tenant-provider";
import { useAdab } from "@/hooks/use-adab";
import { cn } from "@/lib/utils";
import { sessionMapping } from "@/lib/security/session-mapping";

/**
 * ChatWindow Component
 */
export function ChatWindow({ viewMode: propViewMode }: { viewMode?: string } = {}) {
  const tenant = useTenant();
  const { isAgreed } = useAdab();
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const viewMode = propViewMode || tenant?.viewMode || "standalone";
  const isWidgetMode = viewMode === 'widget';

  const [activeConfirmation, setActiveConfirmation] = React.useState<any>(null);
  const [activeReceipt, setActiveReceipt] = React.useState<any>(null);
  const [sourceMap, setSourceMap] = useState<Record<string, { name: string; category: "official" | "scripture" }>>({});
  const [hasConnectionError, setHasConnectionError] = useState(false);

  const { messages, input, setInput, handleInputChange, handleSubmit, isLoading, stop, data } = useChat({
    id: `chat_${tenant?.slug || "default"}`,
    api: "/api/chat",
    onResponse: (response) => {
      setHasConnectionError(false);
      if (input) sessionMapping.storeFromText(input);
    },
    onError: (error) => {
      console.error("Chat connection error:", error);
      setHasConnectionError(true);
    },
    onFinish: (message) => {
      const lastToolCall = data?.findLast((d: any) => d.tool === "extract_parameters");
      if (lastToolCall) {
        setActiveConfirmation(lastToolCall);
      }

      const lastCalc = data?.findLast((d: any) => d.tool === "calculate_zakat") as any;
      if (lastCalc && lastCalc.nextStep === "payment-intent") {
        setActiveReceipt(lastCalc);
      }
    }
  });

  // Real-time metadata capture (important for citations during streaming)
  useEffect(() => {
    const sourceMapping = data?.find((d: any) => d.type === "source_map") as any;
    if (sourceMapping?.map) {
      setSourceMap(prev => ({ ...prev, ...sourceMapping.map }));
    }
  }, [data]);

  const handleConfirm = () => {
    setActiveConfirmation(null);
    handleSubmit(new Event("submit") as any, {
      options: { body: { messages: [...messages, { role: "user", content: "Angka tersebut sudah benar." }] } }
    });
  };

  const handleEdit = () => {
    setActiveConfirmation(null);
    setInput("");
  };

  const isLocked = !!activeConfirmation;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, isAgreed]);

  return (
    <div className={cn(
      "flex flex-col bg-stone-50 overflow-hidden shadow-2xl",
      isWidgetMode
        ? "h-[500px] max-h-[80vh] border rounded-2xl"
        : "h-screen max-h-screen border-x max-w-2xl mx-auto"
    )}>
      {!isWidgetMode && <ChatHeader institutionName={tenant?.name || "Chat-ZIS"} />}

      {/* Message List Area */}
      <div className={cn(
        "flex-1 overflow-y-auto bg-gradient-to-b from-stone-50 to-emerald-50/30",
        isWidgetMode ? "p-2" : "p-4 scrollbar-zis"
      )}>
        {!isAgreed ? (
          <AkadBubble />
        ) : (
          <>
            {messages.map((m) => (
              <ChatBubble key={m.id} message={m as any} sourceMap={sourceMap} />
            ))}
            {activeConfirmation && (
              <div className="px-2">
                <ConfirmationCard
                  amount={activeConfirmation.amount}
                  unit={activeConfirmation.unit}
                  description={activeConfirmation.description}
                  onConfirm={handleConfirm}
                  onEdit={handleEdit}
                />
              </div>
            )}
            {activeReceipt && (
              <div className="px-2">
                <TransactionReceipt
                  amount={activeReceipt.roundedAmount}
                  category={activeReceipt.category || "Maal"}
                  explanation={activeReceipt.explanation}
                />
              </div>
            )}
            {hasConnectionError && (
              <div className="flex justify-center my-4">
                <div className="px-4 py-2 bg-red-50 border border-red-100 rounded-full text-[10px] text-red-600 font-bold uppercase tracking-widest flex items-center gap-2 shadow-sm">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
                  Koneksi Terputus
                </div>
              </div>
            )}
            {isLoading && !hasConnectionError && (
              <div className="flex items-center gap-2 px-4 mb-4 text-[10px] text-emerald-600 font-bold tracking-widest animate-pulse">
                <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full" />
                USTADZ MENGETIK...
              </div>
            )}
          </>
        )}
        <div ref={scrollRef} className="h-4" />
      </div>

      {/* Input Area */}
      <div className={cn(
        "p-4 bg-white border-t border-emerald-100 transition-all",
        (!isAgreed || isLocked) && "opacity-50 grayscale pointer-events-none"
      )}>
        <form onSubmit={handleSubmit} className="relative flex gap-2 items-center">
          <input
            className={cn(
              "border border-stone-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all disabled:opacity-50",
              isWidgetMode ? "flex-1 p-2 rounded-xl text-xs bg-stone-50" : "flex-1 p-4 bg-stone-50 rounded-2xl text-sm"
            )}
            value={input}
            placeholder={!isAgreed ? "Selesaikan Akad..." : isLocked ? "Konfirmasi angka di atas..." : "Tulis pesan Anda..."}
            onChange={handleInputChange}
            disabled={!isAgreed || isLoading || isLocked}
            maxLength={1000}
          />

          {isLoading ? (
            <Button type="button" variant="destructive" size="icon" onClick={stop} className={cn("shadow-lg", isWidgetMode ? "rounded-xl h-9 w-9" : "rounded-2xl h-12 w-12")}>
              <Square className="w-4 h-4 fill-current" />
            </Button>
          ) : (
            <Button
              type="submit"
              className={cn(
                "bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/20",
                isWidgetMode ? "rounded-xl h-9 px-4 text-xs" : "rounded-2xl h-12 px-6"
              )}
              disabled={!isAgreed || !input.trim()}
            >
              Kirim
            </Button>
          )}
        </form>

        <div className={cn("flex justify-between mt-2", isWidgetMode ? "text-[8px] px-0" : "px-1")}>
          <span className={cn("text-stone-400", isWidgetMode ? "text-[7px]" : "text-[10px]")}>
            {input.length}/1000 karakter
          </span>
          {!isAgreed && (
            <span className={cn("font-medium italic", isWidgetMode ? "text-[7px]" : "text-[10px] text-amber-600")}>
              *Mohon baca Akad Konsultasi
            </span>
          )}
        </div>
      </div>
    </div>
  );
}