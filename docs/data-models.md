# Data Models: Chat-ZIS

## Database Schema (SQLite)

### 1. Table: `tenants`
| Column | Description |
| --- | --- |
| `id` | PK (nanoid) |
| `slug` | URL identifier (e.g. 'baznas') |
| `name` | Nama Lembaga |
| `adminPhone` | Nomor WA tujuan konfirmasi kuitansi |

### 2. Table: `wa_sessions`
Melacak state obrolan di WhatsApp (Krusial untuk asinkron).

| Column | Type | Description |
| --- | --- | --- |
| `id` | text | PK (nanoid) |
| `waNumber` | text | Nomor WA muzakki |
| `tenantId` | text | FK ke lembaga terkait |
| `lastMessage` | text | Cuplikan pesan terakhir |
| `contextJson` | text | Variabel sementara (slot filling) |
| `isAgreed` | boolean | Status persetujuan akad di WA |
| `updatedAt` | timestamp| Waktu aktivitas terakhir |

### 3. Table: `tenant_documents`
| Column | Description |
| --- | --- |
| `expirationTime`| Masa berlaku file di Google (48 jam) |
| `category` | 'official' atau 'scripture' (Glow logic) |

### 4. Table: `transactions`
| Column | Description |
| --- | --- |
| `id` | SLUG-YYYYMMDD-8CHAR_ID |
| `status` | 'pending' |