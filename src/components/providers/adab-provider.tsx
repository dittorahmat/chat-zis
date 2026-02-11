"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useTenant } from "./tenant-provider";

type AdabContextType = {
  isAgreed: boolean;
  setAgreed: (val: boolean) => void;
  isLoading: boolean;
};

export const AdabContext = createContext<AdabContextType | undefined>(undefined);

export function AdabProvider({ children }: { children: React.ReactNode }) {
  const tenant = useTenant();
  const [isAgreed, setIsAgreed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const storageKey = `zis_agreement_${tenant?.slug || "default"}_v1`;

  useEffect(() => {
    // Reset state when tenant changes
    setIsAgreed(false);
    setIsLoading(true);

    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === "true") {
        setIsAgreed(true);
      }
    } catch (e) {
      console.warn("LocalStorage access denied:", e);
    } finally {
      setIsLoading(false);
    }
  }, [storageKey]);

  const handleSetAgreed = (val: boolean) => {
    setIsAgreed(val);
    if (val) {
      try {
        localStorage.setItem(storageKey, "true");
      } catch (e) {
        console.error("Failed to save agreement:", e);
      }
    }
  };

  return (
    <AdabContext.Provider value={{ isAgreed, setAgreed: handleSetAgreed, isLoading }}>
      {children}
    </AdabContext.Provider>
  );
}
