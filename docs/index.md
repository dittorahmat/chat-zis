# Project Documentation Index

### Project Overview
Chat-ZIS adalah asisten digital cerdas, inklusif, dan amanah untuk lembaga ZIS, kini mendukung interaksi melalui **Web** dan **WhatsApp**.

- **Type:** Hybrid Web/Mobile Message Application
- **Architecture:** Multi-tenant SaaS with Sidecar WhatsApp Engine
- **Primary Tech:** Next.js 15, Evolution API (WA), Gemini, Drizzle, Big.js

### Quick Reference
- **WA Gateway**: `src/app/api/webhooks/whatsapp/route.ts`
- **Admin Dashboard**: `src/app/[tenantSlug]/admin/admin-dashboard.tsx`
- **WhatsApp Logic**: `src/lib/ai/whatsapp-actions.ts`

### Documentation Parts
- [**Project Overview**](./project-overview.md) - Visi dan integrasi kanal ganda.
- [**Architecture Documentation**](./architecture.md) - Penjelasan teknis alur asinkron WhatsApp.
- [**Source Tree Analysis**](./source-tree-analysis.md) - Peta struktur folder terbaru.
- [**Data Models**](./data-models.md) - Skema `wa_sessions` dan metadata TTL.
- [**API Contracts**](./api-contracts.md) - Dokumentasi Webhook WhatsApp.
- [**Development Guide**](./development-guide.md) - Panduan setup infrastruktur Docker.

### Features Status
- ✅ **Epic 1: Identity & Secure Foundation** (Completed)
- ✅ **Epic 2: Natural Interaction** (Completed)
- ✅ **Epic 3: Smart Calculation** (Completed)
- ✅ **Epic 4: Citation Guardian** (Completed)
- ✅ **Epic 5: WhatsApp Integration** (Completed)

---
*Updated by BMad Master on February 10, 2026.*