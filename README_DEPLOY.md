# SalonGrowth D1 Worker — Deployment Guide

> Cloudflare Workers + D1 + KV platform serving 2,212 Sri Lankan salon preview & proposal websites at `salon.geniuzlab.com`.

---

## Prerequisites

| Requirement | Minimum Version | Notes |
|---|---|---|
| Node.js | 18 LTS | `node --version` |
| npm | 9+ | bundled with Node |
| Python | 3.10+ | for data import script |
| Cloudflare account | — | Workers, D1, KV enabled |
| Wrangler CLI | 3.x | installed in Step 1 |

---

## Step 1: Install dependencies

```bash
# Inside SalonGrowth_D1_Worker/
npm install
```

This installs Wrangler and any Worker runtime dependencies defined in `package.json`.

> **Tip:** If `package.json` does not yet exist, bootstrap it first:
> ```bash
> npm init -y
> npm install wrangler --save-dev
> ```

---

## Step 2: Authenticate with Cloudflare

```bash
npx wrangler login
```

A browser window will open. Log in with your Cloudflare account. Your credentials are stored locally in `~/.wrangler/config`.

Verify authentication:

```bash
npx wrangler whoami
```

---

## Step 3: Create the D1 database

```bash
npx wrangler d1 create salon-production
```

**Expected output:**

```
Successfully created DB 'salon-production'!
Add the following to your wrangler.toml:

[[d1_databases]]
binding = "DB"
database_name = "salon-production"
database_id = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
```

Copy the `database_id` and update your `wrangler.toml`:

```toml
[[d1_databases]]
binding = "DB"
database_name = "salon-production"
database_id = "PASTE_YOUR_DATABASE_ID_HERE"
```

---

## Step 4: Apply D1 schema migrations

Run the initial schema migration to create all four tables:

```bash
npx wrangler d1 execute salon-production --file=migrations/0001_initial.sql
```

Verify tables were created:

```bash
npx wrangler d1 execute salon-production --command="SELECT name FROM sqlite_master WHERE type='table';"
```

Expected tables: `salons`, `salon_content`, `theme_assignments`, `outreach`

---

## Step 5: Import salon data

### 5a. Generate the SQL import file

From the workspace root (`d:\salone reserch`):

```bash
python SalonGrowth_D1_Worker/scripts/generate_import.py
```

**Output files created:**

| File | Description |
|---|---|
| `import/salons_full_import.sql` | All 2,212 salons — 4 tables, ~8,848 INSERT statements |
| `import/salons_sample_10.sql` | First 10 rows for smoke testing |
| `import/sample_slugs.json` | First 10 lead slugs + preview/proposal URLs |

### 5b. Test with the 10-row sample first (recommended)

```bash
npx wrangler d1 execute salon-production --file=import/salons_sample_10.sql
```

Verify:

```bash
npx wrangler d1 execute salon-production --command="SELECT lead_id, slug, business_name FROM salons LIMIT 10;"
```

### 5c. Import the full dataset

```bash
npx wrangler d1 execute salon-production --file=import/salons_full_import.sql
```

> **Note:** Large SQL files may take several minutes. D1 executes within a transaction — if an error occurs, the entire batch is rolled back safely.

### 5d. Verify row counts

```bash
npx wrangler d1 execute salon-production --command="SELECT COUNT(*) FROM salons;"
npx wrangler d1 execute salon-production --command="SELECT COUNT(*) FROM salon_content;"
npx wrangler d1 execute salon-production --command="SELECT COUNT(*) FROM theme_assignments;"
npx wrangler d1 execute salon-production --command="SELECT COUNT(*) FROM outreach;"
```

All four should return **2212**.

---

## Step 6: Create KV namespace

```bash
npx wrangler kv namespace create CACHE
```

**Expected output:**

```
Add the following to your wrangler.toml:

[[kv_namespaces]]
binding = "CACHE"
id = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
```

Update `wrangler.toml` with the generated `id`. For local development also add a preview namespace:

```bash
npx wrangler kv namespace create CACHE --preview
```

```toml
[[kv_namespaces]]
binding = "CACHE"
id = "PASTE_PRODUCTION_ID_HERE"
preview_id = "PASTE_PREVIEW_ID_HERE"
```

---

## Step 7: Run locally

```bash
npm run dev
```

The local dev server starts at `http://localhost:8787`.

**Test URLs (local):**

```
http://localhost:8787/preview/aruni-abeywickrama-salon-kandana
http://localhost:8787/proposal/aruni-abeywickrama-salon-kandana
http://localhost:8787/api/salon/aruni-abeywickrama-salon-kandana
```

> **Tip:** Local D1 uses a SQLite file in `.wrangler/state/d1/`. Changes here do NOT affect production.

---

## Step 8: Deploy to Cloudflare

```bash
npm run deploy
```

Or directly via Wrangler:

```bash
npx wrangler deploy
```

Confirm the Worker is live:

```bash
npx wrangler tail
```

---

## Step 9: Bind custom domain

1. In **Cloudflare Dashboard** → **Workers & Pages** → `salon-d1-worker`
2. Click **Settings** → **Domains & Routes**
3. Click **Add** → **Custom Domain**
4. Enter: `salon.geniuzlab.com`
5. Cloudflare auto-provisions SSL (Let's Encrypt) — no manual certificate needed.

> **Prerequisite:** `geniuzlab.com` DNS must be managed by Cloudflare (orange cloud enabled).

After binding, the Worker handles all traffic to `salon.geniuzlab.com/*`.

---

## Step 10: Verify routes

Run smoke tests against the live domain:

```bash
# Preview page
curl -I https://salon.geniuzlab.com/preview/aruni-abeywickrama-salon-kandana

# Proposal page
curl -I https://salon.geniuzlab.com/proposal/aruni-abeywickrama-salon-kandana

# API endpoint (if implemented)
curl https://salon.geniuzlab.com/api/salon/aruni-abeywickrama-salon-kandana
```

Expected: `HTTP/2 200`

---

## Sample Preview URLs

The following 10 salons are in the import. Use these for end-to-end testing after deployment.

| # | Lead ID | Business Name | Preview URL |
|---|---|---|---|
| 1 | SL-0001 | Aruni Abeywickrama Salon | https://salon.geniuzlab.com/preview/aruni-abeywickrama-salon-kandana |
| 2 | SL-0002 | Apsari Beauty Salon Of Academy | https://salon.geniuzlab.com/preview/apsari-beauty-salon-of-academy-ja-ela |
| 3 | SL-0003 | Aruna Salon | https://salon.geniuzlab.com/preview/aruna-salon-ganemulla |
| 4 | SL-0004 | Aruni Salon | https://salon.geniuzlab.com/preview/aruni-salon-matara |
| 5 | SL-0005 | Araliya Salon & Flora | https://salon.geniuzlab.com/preview/araliya-salon-flora-haldummulla |
| 6 | SL-0006 | Arunodhayam | https://salon.geniuzlab.com/preview/arunodhayam-colombo |
| 7 | SL-0007 | Apsara Salon (Ambalangoda) | https://salon.geniuzlab.com/preview/apsara-salon-ambalangoda |
| 8 | SL-0008 | Apsara Salon (Walallawita) | https://salon.geniuzlab.com/preview/apsara-salon-walallawita |
| 9 | SL-0009 | Artof Hair & Beauty | https://salon.geniuzlab.com/preview/artof-hair-beauty-wariyapola |
| 10 | SL-0010 | Arshana Beauty Salon | https://salon.geniuzlab.com/preview/arshana-beauty-salon-colombo |

### Sample Proposal URLs

| # | Business Name | Proposal URL |
|---|---|---|
| 1 | Aruni Abeywickrama Salon | https://salon.geniuzlab.com/proposal/aruni-abeywickrama-salon-kandana |
| 2 | Apsari Beauty Salon Of Academy | https://salon.geniuzlab.com/proposal/apsari-beauty-salon-of-academy-ja-ela |
| 3 | Aruna Salon | https://salon.geniuzlab.com/proposal/aruna-salon-ganemulla |
| 4 | Aruni Salon | https://salon.geniuzlab.com/proposal/aruni-salon-matara |
| 5 | Araliya Salon & Flora | https://salon.geniuzlab.com/proposal/araliya-salon-flora-haldummulla |

---

## Re-running the Import

If source CSV data changes, regenerate and re-import:

```bash
# 1. Regenerate SQL
python SalonGrowth_D1_Worker/scripts/generate_import.py

# 2. Re-import (INSERT OR REPLACE is idempotent — safe to re-run)
npx wrangler d1 execute salon-production --file=import/salons_full_import.sql
```

`INSERT OR REPLACE` ensures existing rows are updated, not duplicated.

---

## Troubleshooting

### Authentication error `[code: 10000]` or `Invalid access token [code: 9109]`

This is **not a project code bug** — Wrangler’s Cloudflare login expired or was revoked.

**Fix (recommended — OAuth in browser):**

```powershell
cd "D:\salone reserch\SalonGrowth_D1_Worker"
npm run auth:logout
npm run auth:login
```

1. A browser tab opens to Cloudflare — log in as the account that owns `salon.geniuzlab.com` (e.g. `Usa@geniuzlab.com`).
2. Click **Allow** to authorize Wrangler.
3. Confirm:

```powershell
npm run auth:whoami
```

You should see your email and account id `fad2b26d94e304f242f26eb86c0bb758`.

4. Deploy again:

```powershell
npm run deploy
```

**Alternative — API token (no browser, good for CI):**

1. Cloudflare Dashboard → **My Profile** → **API Tokens** → **Create Token**.
2. Use template **Edit Cloudflare Workers** (or custom token with Workers + D1 + Account read).
3. In PowerShell (same session as deploy):

```powershell
$env:CLOUDFLARE_API_TOKEN = "paste-your-token-here"
npm run auth:whoami
npm run deploy
```

Do **not** commit the token. Unset after use: `Remove-Item Env:CLOUDFLARE_API_TOKEN`.

**If login hangs:** ensure nothing blocks `localhost:8976` (firewall). Close other `wrangler login` windows and retry.

| Problem | Solution |
|---|---|
| `Error: No D1 databases configured` | Add `[[d1_databases]]` block to `wrangler.toml` |
| `Error: database_id not found` | Run `npx wrangler d1 list` and copy correct ID |
| SQL import times out | Split `salons_full_import.sql` into smaller batches of ~500 rows |
| `UnicodeEncodeError` on Windows | Script uses UTF-8 file output; console display is cosmetic only |
| KV cache stale | Use `npx wrangler kv key delete --namespace-id=<id> <key>` |
| Custom domain not routing | Ensure DNS A/CNAME points to Cloudflare and orange cloud is enabled |

---

## File Structure

```
SalonGrowth_D1_Worker/
├── scripts/
│   └── generate_import.py        # ETL: CSV -> SQL generator
├── import/
│   ├── salons_full_import.sql    # 2,212 salons, all 4 tables
│   ├── salons_sample_10.sql      # First 10 rows (smoke test)
│   └── sample_slugs.json         # First 10 slugs + URLs
├── migrations/
│   └── 0001_initial.sql          # D1 schema: CREATE TABLE statements
├── src/
│   └── index.js                  # Cloudflare Worker entry point
├── wrangler.toml                 # Wrangler config (DB + KV bindings)
├── package.json
└── README_DEPLOY.md              # This file
```

---

*Generated by SalonGrowth import pipeline — 2,212 Sri Lankan salon records ready for Cloudflare D1.*
