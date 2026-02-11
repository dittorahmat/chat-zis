"use client";

import React, { createContext, useContext } from "react";

type TenantData = {
  id: string;
  slug: string;
  name: string;
  logoUrl: string | null;
  customGreeting: string | null;
  bankAccountInfo?: string | null;
  adminPhone?: string | null;
  hasActiveDocs?: boolean;
  viewMode?: "standalone" | "widget";
} | null;

const TenantContext = createContext<{
  tenant: TenantData;
} | undefined>(undefined);

export function TenantProvider({
  initialData,
  children,
}: {
  initialData: TenantData;
  children: React.ReactNode;
}) {
  return (
    <TenantContext.Provider value={{ tenant: initialData }}>
      {children}
    </TenantContext.Provider>
  );
}

export function useTenant() {
  const context = useContext(TenantContext);
  if (context === undefined) {
    throw new Error("useTenant must be used within a TenantProvider");
  }
  return context.tenant;
}
