import { db } from "@/db";
import { tenants } from "@/db/schema";
import { eq } from "drizzle-orm";
import { unstable_cache } from "next/cache";

export const getTenantBySlug = unstable_cache(
  async (slug: string) => {
    try {
      const result = await db
        .select()
        .from(tenants)
        .where(eq(tenants.slug, slug.toLowerCase()))
        .limit(1);

      return result[0] || null;
    } catch (error) {
      console.error("Database error while fetching tenant:", error);
      return null;
    }
  },
  ["tenant-by-slug"], // Base key
  { 
    tags: ["tenants"], 
    revalidate: 3600 
  }
);

export async function getDefaultTenant() {
  const defaultSlug = process.env.DEFAULT_INSTITUTION_SLUG || "baznas";
  return await getTenantBySlug(defaultSlug);
}
