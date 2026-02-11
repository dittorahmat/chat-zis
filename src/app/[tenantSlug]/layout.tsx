import type { Metadata } from "next";
import { getTenantBySlug } from "@/lib/tenants";
import { TenantProvider } from "@/components/providers/tenant-provider";
import { AdabProvider } from "@/components/providers/adab-provider";
import { AccessibilityProvider } from "@/components/providers/accessibility-provider";
import "@/app/globals.css";

import { db } from "@/db";
import { tenantDocuments } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { notFound } from "next/navigation";
import { headers } from "next/headers";

type Props = {
  params: Promise<{ tenantSlug: string }>;
  children: React.ReactNode;
};

export async function generateMetadata({ params }: { params: Promise<{ tenantSlug: string }> }): Promise<Metadata> {
  const { tenantSlug } = await params;
  const tenant = await getTenantBySlug(tenantSlug);
  
  if (!tenant) return { title: "Chat-ZIS" };

  return {
    title: `Chat Konsultasi - ${tenant.name}`,
    description: "Asisten Digital Zakat, Infaq, dan Shodaqoh",
    icons: tenant?.logoUrl ? [{ rel: "icon", url: tenant.logoUrl }] : undefined,
  };
}

export default async function TenantLayout({ params, children }: Props) {
  const { tenantSlug } = await params;
  const tenant = await getTenantBySlug(tenantSlug);
  
  if (!tenant) notFound();

  const headerList = await headers();
  const viewMode = (headerList.get("x-view-mode") || "standalone") as "standalone" | "widget";

  // Check for active grounding docs
  const activeDocs = await db.query.tenantDocuments.findMany({
    where: and(
      eq(tenantDocuments.tenantId, tenant.id),
      eq(tenantDocuments.isActive, true)
    ),
    limit: 1
  });

  const hasActiveDocs = activeDocs.length > 0;

  // Injeksi warna via CSS Variables
  const brandStyles = {
    "--primary": tenant.primaryColor || "#059669",
    "--secondary": tenant.secondaryColor || "#F5F5F4",
    "--accent": tenant.accentColor || "#D97706",
  } as React.CSSProperties;

  return (
    <div
      style={brandStyles}
      className="min-h-screen bg-background font-sans antialiased"
    >
      <TenantProvider initialData={{ ...tenant, hasActiveDocs, viewMode }}>
        <AdabProvider>
          <AccessibilityProvider>
            {children}
          </AccessibilityProvider>
        </AdabProvider>
      </TenantProvider>
    </div>
  );
}
