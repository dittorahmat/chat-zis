"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type FontSize = 16 | 20 | 24;
type SpeechRate = 0.8 | 1.0 | 1.2;

type AccessibilityContextType = {
  fontSize: FontSize;
  setFontSize: (size: FontSize) => void;
  speechRate: SpeechRate;
  setSpeechRate: (rate: SpeechRate) => void;
  currentlyPlayingId: string | null;
  setCurrentlyPlayingId: (id: string | null) => void;
};

export const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [fontSize, setFontSizeState] = useState<FontSize>(16);
  const [speechRate, setSpeechRateState] = useState<SpeechRate>(1.0);
  const [currentlyPlayingId, setCurrentlyPlayingId] = useState<string | null>(null);

  // Load preferences from localStorage
  useEffect(() => {
    try {
      const savedSize = localStorage.getItem("zis_font_size");
      const savedRate = localStorage.getItem("zis_speech_rate");
      if (savedSize) setFontSizeState(parseInt(savedSize) as FontSize);
      if (savedRate) setSpeechRateState(parseFloat(savedRate) as SpeechRate);
    } catch (e) {
      console.warn("LocalStorage access failed:", e);
    }
  }, []);

  const setFontSize = (size: FontSize) => {
    setFontSizeState(size);
    try {
      localStorage.setItem("zis_font_size", size.toString());
    } catch {}
  };

  const setSpeechRate = (rate: SpeechRate) => {
    setSpeechRateState(rate);
    try {
      localStorage.setItem("zis_speech_rate", rate.toString());
    } catch {}
  };

  return (
    <AccessibilityContext.Provider value={{ 
      fontSize, 
      setFontSize, 
      speechRate, 
      setSpeechRate,
      currentlyPlayingId,
      setCurrentlyPlayingId
    }}>
      <div style={{ "--chat-font-size": `${fontSize}px` } as React.CSSProperties}>
        {children}
      </div>
    </AccessibilityContext.Provider>
  );
}
