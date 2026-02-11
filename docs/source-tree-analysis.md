# Source Tree Analysis: Chat-ZIS

```
project-root/
├── src/
│   ├── app/                 # Next.js App Router (Entry Points)
│   │   ├── [tenantSlug]/    # Dynamic routing for multi-tenancy
│   │   │   ├── admin/       # Management dashboard for institutions
│   │   │   └── page.tsx     # Main chat interface entry
│   │   ├── api/             # Backend API Routes
│   │   │   ├── chat/        # Core AI streaming endpoint
│   │   │   ├── transaction/ # Transaction recording and ID generation
│   │   │   └── webhooks/    # WhatsApp Webhook Handlers
│   │   │       └── whatsapp/# Async processing for Evolution API
│   │   ├── layout.tsx       # Root document structure
│   │   └── proxy.ts         # Middleware replacement for Next.js v16+
│   ├── components/
│   │   ├── chat/            # Chat bubbles, header, and opening bubbles
│   │   ├── providers/       # Global state (Tenant, Adab, Accessibility)
│   │   ├── ui/              # Shadcn/Radix base components
│   │   └── zis/             # Business-specific components (Cards, Receipts)
│   ├── db/                  # Database layer
│   │   ├── schema.ts        # Table definitions (Drizzle) including wa_sessions
│   │   └── index.ts         # Client initialization
│   ├── hooks/               # Custom React hooks (useAdab, useAccessibility)
│   ├── lib/                 # Core logic and utilities
│   │   ├── ai/              # AI configs, prompts, and WA server actions
│   │   ├── security/        # PII Masking, Secure Logging, and Session Mapping
│   │   └── zis/             # Calculator logic, Normalizer, and Terbilang
├── docker-compose.yml       # Infrastructure for Next.js and Evolution API
└── public/                  # Static assets (images, icons)
```

## Critical Directories
- **`src/app/api/webhooks/whatsapp`**: Pintu masuk utama integrasi WhatsApp. Mengelola routing multi-tenant asinkron.
- **`src/app/api/chat`**: Integrasi AI untuk platform Web (Streaming).
- **`src/lib/zis`**: Logika bisnis perhitungan zakat yang digunakan bersama oleh Web dan WA.
- **`src/lib/security`**: Layer perlindungan privasi universal.

## Entry Points
- **Muzakki Web Chat**: `src/app/[tenantSlug]/page.tsx`
- **Muzakki WA Chat**: Evolution API Instance linked to Institution WA Number.
- **Institution Admin**: `src/app/[tenantSlug]/admin/page.tsx` (Dashboard Rujukan & WA Center)