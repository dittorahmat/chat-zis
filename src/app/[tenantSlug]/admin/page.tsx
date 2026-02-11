import { db } from "@/db";
import { tenants, tenantDocuments, waSessions } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { AdminDashboard } from "./admin-dashboard";

export default async function AdminPage({
  params,
}: {
  params: Promise<{ tenantSlug: string }>;
}) {
  const { tenantSlug } = await params;

  // 1. Get Tenant Data
  const tenant = await db.query.tenants.findFirst({
    where: eq(tenants.slug, tenantSlug),
  });

  if (!tenant) notFound();

  // 2. Get Existing Documents
  const documents = await db.query.tenantDocuments.findMany({
    where: eq(tenantDocuments.tenantId, tenant.id),
    orderBy: (docs, { desc }) => [desc(docs.createdAt)],
  });

  // 3. Get Initial WA Sessions
  const waSessionsData = await db.query.waSessions.findMany({
    where: eq(waSessions.tenantId, tenant.id),
    orderBy: (s, { desc }) => [desc(s.updatedAt)],
    limit: 20,
  });

  return (
    <div className="min-h-screen bg-stone-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <AdminDashboard 
        tenant={tenant} 
        initialDocuments={documents} 
        initialWaSessions={waSessionsData as any}
      />
    </div>
  );
}
