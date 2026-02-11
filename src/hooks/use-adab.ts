"use client";

import { useContext } from "react";
import { AdabContext } from "@/components/providers/adab-provider";

/**
 * Hook untuk mengakses status persetujuan adab (akad).
 */
export function useAdab() {
  const context = useContext(AdabContext);
  if (context === undefined) {
    throw new Error("useAdab must be used within an AdabProvider");
  }
  return context;
}
