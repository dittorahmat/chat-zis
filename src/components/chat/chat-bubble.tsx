"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useUnmask } from "@/hooks/use-unmask";
import { cn } from "@/lib/utils";
import { Volume2, VolumeX } from "lucide-react";
import { tts } from "@/lib/ui/tts-adapter";
import { useAccessibility } from "@/hooks/use-accessibility";
import { CitationBadge } from "./citation-badge";

type Source = {
  name: string;
  category: "official" | "scripture";
  url?: string;
};

type Message = {
  id: string;
  role: "user" | "assistant" | "system" | "data";
  content: string;
};

/**
 * Parses text content and replaces citation markers [^ID:Page] with CitationBadge components
 */
function renderContentWithCitations(text: string, sourceMap: Record<string, Source>) {
  const citationRegex = /\[\^(\d+)(?::([^\]]*))?\]/g;
  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = citationRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(<span key={`text-${lastIndex}`}>{text.slice(lastIndex, match.index)}</span>);
    }

    const id = match[1];
    const page = match[2];
    const source = sourceMap[id];

    if (source) {
      parts.push(
        <CitationBadge 
          key={`cite-${id}-${match.index}`} 
          id={id} 
          page={page} 
          source={{ id, ...source } as any} 
        />
      );
    } else {
      parts.push(<span key={`cite-missing-${match.index}`} className="text-stone-400 font-mono text-[10px] opacity-50">{match[0]}</span>);
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(<span key={`text-${lastIndex}`}>{text.slice(lastIndex)}</span>);
  }

  return parts;
}

/**
 * Waveform Component
 */
function Waveform() {
  return (
    <div className="flex items-center gap-[2px] h-3 ml-2" aria-hidden="true">
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="w-[2px] bg-primary rounded-full"
          animate={{ height: [4, 12, 4] }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            delay: i * 0.1,
          }}
        />
      ))}
    </div>
  );
}

/**
 * ChatBubble Component
 */
export function ChatBubble({ message, sourceMap = {} }: { message: Message, sourceMap?: Record<string, Source> }) {
  const { unmaskText } = useUnmask();
  const { speechRate, currentlyPlayingId, setCurrentlyPlayingId } = useAccessibility();
  
  const isAssistant = message.role === "assistant";
  const isPlaying = currentlyPlayingId === message.id;
  
  const displayText = isAssistant ? unmaskText(message.content) : message.content;
  const citationRegex = /(\[\^\d+(?::[^\]]*)?\])/g;

  const handlePlay = () => {
    if (isPlaying) {
      tts.stop();
      setCurrentlyPlayingId(null);
    } else {
      setCurrentlyPlayingId(message.id);
      const spokenText = displayText.replace(citationRegex, "");
      tts.speak(spokenText, speechRate, () => {
        setCurrentlyPlayingId(null);
      });
    }
  };

  // Extract unique citations for footnotes
  const usedCitationIds = Array.from(displayText.matchAll(/\[\^(\d+)(?::[^\]]*)?\]/g)).map(m => m[1]);
  const uniqueCitations = Array.from(new Set(usedCitationIds))
    .map(id => ({ id, ...sourceMap[id] }))
    .filter(s => !!s.name);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className={cn(
        "flex w-full mb-4 group items-end gap-2 chat-bubble-container",
        isAssistant ? "justify-start" : "justify-end"
      )}
    >
      <div
        className={cn(
          "max-w-[85%] px-4 py-3 rounded-2xl leading-relaxed shadow-sm chat-text",
          isAssistant
            ? "bg-card border border-primary/20 text-stone-800 rounded-bl-none"
            : "bg-primary text-primary-foreground rounded-br-none"
        )}
      >
        <div className="flex flex-wrap items-baseline gap-x-0.5">
          {isAssistant ? renderContentWithCitations(displayText, sourceMap) : displayText}
        </div>

        {/* Footnotes section */}
        {isAssistant && uniqueCitations.length > 0 && (
          <div className="mt-3 pt-2 border-t border-primary/10">
            <p className="text-[9px] font-bold text-primary uppercase tracking-wider mb-1">Rujukan:</p>
            <ul className="space-y-1">
              {uniqueCitations.map((src, idx) => (
                <li key={`${message.id}-foot-${src.id}`} className="text-[10px] text-stone-500 flex items-start gap-1">
                  <span className="font-mono text-primary text-[9px] mt-0.5">[{src.id}]</span>
                  <span>{src.name}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {isAssistant && (
        <button
          onClick={handlePlay}
          className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100 flex items-center"
          title={isPlaying ? "Hentikan suara" : "Bacakan teks"}
        >
          {isPlaying ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          {isPlaying && <Waveform />}
        </button>
      )}
    </motion.div>
  );
}
