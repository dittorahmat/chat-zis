---
stepsCompleted: [1, 2, 3, 4]
inputDocuments:
  - '_bmad-output/planning-artifacts/prd.md'
  - '_bmad-output/planning-artifacts/architecture.md'
  - '_bmad-output/planning-artifacts/ux-design-specification.md'
workflowType: 'create-epics-and-stories'
lastStep: 4
status: 'complete'
---

# chat-zis - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for chat-zis, decomposing the requirements from the PRD, UX Design if it exists, and Architecture requirements into implementable stories.

## Requirements Inventory

### Functional Requirements

FR1: Natural chat interaction with "Ustadz Hangat" persona.
FR2: Streaming responses with <2s latency.
FR3: Session persistence for chat history.
FR4: Text-to-Speech (TTS) with natural voice options.
FR5: Font scaling for accessibility.
FR6: Adaptive Greeting based on user history or time.
FR7: Slang numeral handling (jt, rb, k).
FR8: Separator ambiguity handling (dot vs comma).
FR9: ZIS (Zakat, Infaq, Shodaqoh) & Fidyah calculation.
FR10: Citation Guardian: display Quran/Hadith citations correctly.
FR11: Confirmation card for numeral input verification.
FR12: Direct Grounding via Gemini File API (PDF/Docx).
FR13: Intent detection (ZIS vs Islam vs Off-topic).
FR14: Adab Agreement/Disclaimer at chat start.
FR15: Display donation account numbers/links.
FR16: Copy-to-clipboard for account numbers.
FR17: Share summary/dalil to WhatsApp.
FR18: Multi-tenancy toggle (SaaS vs Standalone).
FR19: SaaS slug routing for institutions.
FR20: Manual PDF injection via backend.
FR21: Identity configuration (Name, Logo, Colors).
FR22: Domain whitelisting for widget security.
FR23: Auto-delete history after 24 hours.
FR24: PII Masking before AI processing.
FR25: Rate limiting per IP/Tenant.
FR26: AI Fallback mechanism (OpenRouter).
FR27: Re-play TTS functionality.
FR28: Closing Du'a after session.
FR29: Embedded Widget (iFrame) support.
FR30: Standalone Web Page support.

### NonFunctional Requirements

NFR1: Initial response < 2 seconds.
NFR2: Safe-Math computation < 500ms.
NFR3: TLS 1.3 encryption for security.
NFR4: Zero-knowledge state for financial data post-session.
NFR5: 99.9% uptime during Ramadan peak.
NFR6: WCAG 2.1 Level AA compliance.
NFR7: Touch target size min 44x44 pixel.
NFR8: Automatic fallback < 5s via OpenRouter.
NFR9: Vertical scaling readiness on VPS.
NFR10: UU PDP compliance for data privacy.

### Additional Requirements

**From Architecture:**
- Starter Template: Next.js 15 + Shadcn UI + Drizzle ORM (Essential for Epic 1 Story 1).
- Database: SQLite (MVP) -> PostgreSQL (Production).
- Integration Pattern: AI-to-Tool Function Calling.
- Security Middleware: PII Masking and Domain Whitelisting.
- Rate Limiting: Upstash Redis integration.
- Logic Isolation: `src/lib/zis` for core math logic.

**From UX Specification:**
- Responsive Design: Mobile-First Widget (minimum width 320px).
- Accessibility: Text-to-Speech, Font Scaling, High Contrast mode.
- Interaction Patterns: Confirmation Loop, Success Toasts, Typing Indicator.
- Custom Components: `SpiritualCard`, `TransactionReceipt`, `ConfirmationCard`.

### FR Coverage Map

FR1: Epic 2 - Conversational Interaction
FR2: Epic 2 - Conversational Interaction
FR3: Epic 2 - Conversational Interaction
FR4: Epic 2 - Conversational Interaction
FR5: Epic 2 - Conversational Interaction
FR6: Epic 4 - Institutional Knowledge & Growth
FR7: Epic 2 - Conversational Interaction
FR8: Epic 2 - Conversational Interaction
FR9: Epic 3 - Precise Calculation & Transaction
FR10: Epic 3 - Precise Calculation & Transaction
FR11: Epic 2 - Conversational Interaction
FR12: Epic 4 - Institutional Knowledge & Growth
FR13: Epic 3 - Precise Calculation & Transaction
FR14: Epic 1 - Identity & Secure Foundation
FR15: Epic 3 - Precise Calculation & Transaction
FR16: Epic 3 - Precise Calculation & Transaction
FR17: Epic 3 - Precise Calculation & Transaction
FR18: Epic 1 - Identity & Secure Foundation
FR19: Epic 1 - Identity & Secure Foundation
FR20: Epic 4 - Institutional Knowledge & Growth
FR21: Epic 1 - Identity & Secure Foundation
FR22: Epic 1 - Identity & Secure Foundation
FR23: Epic 3 - Precise Calculation & Transaction
FR24: Epic 1 - Identity & Secure Foundation
FR25: Epic 2 - Conversational Interaction
FR26: Epic 3 - Precise Calculation & Transaction
FR27: Epic 4 - Institutional Knowledge & Growth
FR28: Epic 3 - Precise Calculation & Transaction
FR29: Epic 1 - Identity & Secure Foundation
FR30: Epic 1 - Identity & Secure Foundation

## Epic List

1. Epic 1: Identity & Secure Foundation
2. Epic 2: Natural Interaction & Slang Logic
3. Epic 3: Precise Calculation & Transaction
4. Epic 4: Institutional Knowledge & Growth

---

## Epic 1: Identity & Secure Foundation

Outcome: Institutions have a branded, secure (PII Masking), and SaaS-ready digital home.

### Story 1.1: Project Initialization & Starter Setup

As a Developer,
I want to initialize the project using the approved starter template (Next.js 15 + Shadcn UI + Drizzle),
So that I have a solid and consistent technical foundation for all future features.

**Acceptance Criteria:**

**Given** a clean development environment
**When** I run the initialization commands for Next.js, Shadcn, and Drizzle
**Then** the project structure is created according to the Architecture document
**And** the development server starts successfully with TypeScript strict mode enabled

### Story 1.2: Multi-tenancy & Institution Routing

As an Institution Admin,
I want to access the application via slugs or standalone mode based on a toggle,
So that the application can serve multiple institutions or a single private entity flexibly.

**Acceptance Criteria:**

**Given** the environment variable `MULTITENANCY_ENABLED`
**When** set to true, the system routes requests based on URL slugs (e.g., /baznas)
**And** when set to false, it defaults to a standalone configuration from .env
**Then** the UI displays the correct institution name, logo, and colors based on the tenant config
**And** database seeding provides at least one demo institution for testing

### Story 1.3: Secure Data Middleware (PII Masking)

As a Muzakki,
I want my personal information to be masked before being sent to the AI,
So that my privacy is protected according to UU PDP standards.

**Acceptance Criteria:**

**Given** a user message containing phone numbers or full names
**When** the message passes through the edge middleware before reaching the Gemini API
**Then** sensitive patterns are replaced with placeholders (e.g., `[PHONE_NUMBER]`)
**And** Gemini only receives the masked version of the message

### Story 1.4: Adab Agreement & Initial Disclaimer

As a Muzakki,
I want to see a warm disclaimer and adab agreement at the start of the chat,
So that I understand the bot's limitations and we have a clear spiritual contract (akad).

**Acceptance Criteria:**

**Given** a new chat session initialization
**When** the chat interface first loads
**Then** a Shadcn Dialog component displays a warm greeting and the "Adab Agreement"
**And** the user must click "Mulai Konsultasi" (or similar) before the input field becomes active

---

## Epic 2: Natural Interaction & Slang Logic

Outcome: Muzakki can discuss financial matters naturally, and the bot responds with voice (TTS) and handles slang intelligently.

### Story 2.1: Streaming Chat Interface (Gemini SDK)

As a Muzakki,
I want to see responses stream in real-time (less than 2s latency),
So that the conversation feels alive, natural, and highly responsive.

**Acceptance Criteria:**

**Given** a message input by the user
**When** submitted, the UI shows a typing indicator immediately
**Then** the Gemini 2.5 Flash response starts streaming into the chat bubble within 2 seconds
**And** session history is persisted during the active browser session

### Story 2.2: Intelligent Numeral Normalization Logic

As a Developer,
I want to implement a robust regex-based normalizer for Indonesian slang numbers (jt, rb, k),
So that the backend can extract precise mathematical values from casual user input.

**Acceptance Criteria:**

**Given** inputs like "1.5jt", "500rb", or "Rp 1.000.000,00"
**When** processed by the `normalizer.ts` utility
**Then** they are converted to clean numerical strings (e.g., 1500000)
**And** comprehensive unit tests in `normalizer.test.ts` cover various Indonesian slang formats
**And** dot thousand separators and comma decimal separators are handled correctly

### Story 2.3: Confirmation Loop & Card UI

As a Muzakki,
I want the bot to confirm its understanding of my numbers (e.g., "Rp 1.000.000, benar?") before calculating,
So that I can catch typos early and ensure my zakat calculation is accurate.

**Acceptance Criteria:**

**Given** a normalized number extracted from user chat
**When** the bot detects a financial parameter
**Then** it displays a `ConfirmationCard` showing the Rupiah format and its text equivalent (terbilang)
**And** the card provides clear [Ya, Benar] and [Ubah Angka] action buttons

### Story 2.4: Accessibility & TTS Suite

As Ibu Aminah (Senior Muzakki),
I want to listen to the bot's response and adjust the font size easily,
So that I can comfortably consult without straining my eyes or reading long texts.

**Acceptance Criteria:**

**Given** a response message from the bot
**When** I click the speaker icon on that message
**Then** the system plays the text using a natural-sounding Text-to-Speech voice
**And** a font-size toggle in the UI header allows scaling chat text from 16px to 24px

### Story 2.5: Rate Limiting Guard (Redis)

As an Institution Admin,
I want to limit the number of messages per user (IP-based),
So that my Gemini API quota isn't exhausted by spam.

**Acceptance Criteria:**

**Given** a high volume of requests from a single IP
**When** the limit (e.g., 10 RPM) is reached via Upstash Redis middleware
**Then** the system returns a polite "Ustadz sedang melayani muzakki lain, mohon tunggu sejenak" message
**And** blocks further processing until the window resets

---

## Epic 3: Precise Calculation & Transaction

Outcome: Muzakki receive accurate calculations, sahih dalils, donation receipts, and spiritual closure through du'a.

### Story 3.1: Safe-Math Zakat Engine (Function Calling)

As a Muzakki,
I want the bot to calculate my zakat mal/profesi using precise mathematical formulas,
So that I can be 100% sure the nominal amount is correct and religiously valid.

**Acceptance Criteria:**

**Given** a set of confirmed financial parameters (e.g., income, debts)
**When** Gemini triggers the `calculateZakat` tool via Function Calling
**Then** the backend calculates the amount using the `big.js` library based on latest `nishab-config.ts`
**And** the result is returned with a clear breakdown logic (Nishab, rate, and threshold)

### Story 3.2: Spiritual Citation Guardian (Dalil Cards)

As a Devout Muzakki,
I want to see the Quranic or Hadith citations supporting the calculation,
So that I have spiritual peace of mind and trust in the bot's authority.

**Acceptance Criteria:**

**Given** a zakat calculation result
**When** rendered in the UI
**Then** a `SpiritualCard` displays the relevant Arabic text (Amiri font), translation, and source
**And** includes a "Bagikan ke WhatsApp" button for that specific card

### Story 3.3: Dynamic Transaction Receipt & CTAs

As a Fahmi (Tech-Savvy Muzakki),
I want a clear summary receipt with a "Copy Account Number" and "Download Image" button,
So that I can finish the transaction in seconds and save the proof of calculation.

**Acceptance Criteria:**

**Given** a finished calculation
**When** the bot presents the final result
**Then** a `TransactionReceipt` component displays the total zakat, bank account, and CTAs
**And** the "Salin Rekening" button copies the bank account to clipboard
**And** the "Simpan Gambar" button generates and downloads a PNG version of the receipt using `html-to-image`

### Story 3.4: Automated Privacy Cleanup (Auto-delete)

As a Privacy-Conscious Muzakki,
I want my detailed financial data to be automatically deleted after the session,
So that my sensitive wealth information is not stored permanently.

**Acceptance Criteria:**

**Given** a completed chat session
**When** 24 hours have passed since the last interaction
**Then** a scheduled cleanup task purges the muzakki's temporary financial parameters from the server-side cache/session
**And** permanent logs only contain non-sensitive audit data (Transaction ID, final amount)

### Story 3.5: Spiritual Closure & Du'a

As a Muzakki,
I want the bot to offer a du'a after I finish my consultation,
So that the interaction ends with a meaningful spiritual connection.

**Acceptance Criteria:**

**Given** the acknowledgement of the final zakat result
**When** the flow reaches the completion phase
**Then** the bot displays a closing prayer (Du'a) related to zakat acceptance
**And** provides an icon to hear the du'a via TTS

---

## Epic 4: Institutional Knowledge & Growth

Outcome: The bot can "read" institution-specific policy PDFs and scale seamlessly to more institution clients.

### Story 4.1: Direct File Grounding (Gemini File API)

As a Developer,
I want to integrate the Gemini File API to inject institution-specific PDFs into the AI context,
So that the bot provides answers based on local institutional policies without a complex RAG setup.

**Acceptance Criteria:**

**Given** institutional policy documents (PDF/Docx)
**When** a chat session is initialized
**Then** the system references these files via the Gemini File API
**And** the AI uses the document content as its primary source for procedural and policy-related queries

### Story 4.2: Manual Backend Policy Injection

As an Institution Admin,
I want to upload institutional policy documents via a designated backend folder or simple API,
So that I can update the bot's knowledge base without developer intervention.

**Acceptance Criteria:**

**Given** a new policy document from the institution
**When** uploaded to the designated system directory
**Then** the system automatically detects and prepares the file for the next Gemini session injection
**And** provides a simple "Preview as Bot" log to verify the update

### Story 4.3: Multi-tenant Configuration Scaling

As a SaaS Provider,
I want to manage multiple institution configurations (logo, bank accounts, colors) via the database,
So that onboarding a new institution takes minutes by adding a single database row.

**Acceptance Criteria:**

**Given** a new entry in the `tenants` table
**When** accessed via its specific URL slug
**Then** the application dynamically renders the correct branding, payment info, and knowledge base
**And** ensures strict data isolation between institutions

### Story 4.4: Adaptive Institutional & Time-Aware Greeting

As an Institution Admin,
I want the bot to greet users based on the institution's context and the current time (e.g., Sahur vs. Iftar),
So that the bot feels like a living, empathetic part of the institution's team during Ramadhan.

**Acceptance Criteria:**

**Given** an institution-specific greeting configuration and the current server time
**When** a user starts a session
**Then** the bot delivers a customized greeting (e.g., "Selamat bersantap sahur dari BAZNAS...")
**And** adjusts its persona tone based on the stored `persona_config`