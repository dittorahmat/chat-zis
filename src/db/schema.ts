import { sql } from "drizzle-orm";
import { text, integer, sqliteTable } from "drizzle-orm/sqlite-core";

export const tenants = sqliteTable("tenants", {
  id: text("id").primaryKey(), // nanoid(12)
  slug: text("slug").unique().notNull(),
  name: text("name").notNull(),
  logoUrl: text("logo_url"),
  primaryColor: text("primary_color").default("#059669"),
  secondaryColor: text("secondary_color").default("#F5F5F4"),
  accentColor: text("accent_color").default("#D97706"),
  bankAccountInfo: text("bank_account_info"), // JSON string
  customGreeting: text("custom_greeting").default("Assalamu'alaikum, saya asisten digital Anda."),
  adabAgreementText: text("adab_agreement_text").default("Sebelum kita mulai, mohon setujui akad konsultasi ini agar percakapan kita berkah dan amanah."),
  institutionType: text("institution_type").default("official"),
  adminPassword: text("admin_password"),
  adminPhone: text("admin_phone").default("081234567890"), // Default placeholder
  isActive: integer("is_active", { mode: "boolean" }).default(true),
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").default(sql`CURRENT_TIMESTAMP`),
});

export const transactions = sqliteTable("transactions", {
  id: text("id").primaryKey(),
  tenantId: text("tenant_id").references(() => tenants.id).notNull(),
  amount: text("amount").notNull(),
  category: text("category").notNull(),
  status: text("status").default("pending").notNull(),
  metadata: text("metadata"),
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`),
});

export const tenantDocuments = sqliteTable("tenant_documents", {
  id: text("id").primaryKey(),
  tenantId: text("tenant_id").references(() => tenants.id).notNull(),
  googleFileUri: text("google_file_uri").notNull(),
  googleFileName: text("google_file_name").notNull(),
  name: text("name").notNull(),
  size: integer("size"),
  category: text("category").default("official"), 
  isActive: integer("is_active", { mode: "boolean" }).default(true),
    expirationTime: text("expiration_time"), // ISO string from Google
    createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`),
  });
  
  export const waSessions = sqliteTable("wa_sessions", {
    id: text("id").primaryKey(), // nanoid
    waNumber: text("wa_number").notNull(),
    tenantId: text("tenant_id").references(() => tenants.id).notNull(),
    lastMessage: text("last_message"),
    contextJson: text("context_json").default("{}"), // Stores temporary variables
    isAgreed: integer("is_agreed", { mode: "boolean" }).default(false),
    updatedAt: text("updated_at").default(sql`CURRENT_TIMESTAMP`),
  });
  