# NOVAERA - Production Deployment Guide

This document outlines the requirements and procedures for deploying the **NOVAERA** business platform and CRM suite on **Vercel** with full integration to **Supabase**, **Clerk**, and **Resend**.

---

## 1. Environment Variables Checklist

Ensure the following environment variables are configured in the Vercel Dashboard Settings under **Environment Variables**:

| Variable Name | Description | Example Value |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_APP_URL` | Self-referential absolute base URL | `https://novaera.sg` |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Cloud Database project URL | `https://xxxx.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Anon/Public Client Key | `eyJhbGciOiJIUzI1Ni...` |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk Auth Publishable Client Key | `pk_live_xxxx...` |
| `CLERK_SECRET_KEY` | Clerk Authentication Secret Backend Key | `sk_live_xxxx...` |
| `RESEND_API_KEY` | Resend SMTP/Email API Dispatcher Key | `re_xxxx...` |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 tracking identifier | `G-XXXXXX` |
| `NEXT_PUBLIC_CLARITY_ID` | Microsoft Clarity tracking identifier | `xxxxxxxxxx` |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta (Facebook) conversion pixel ID | `xxxxxxxxxxxxx` |

> [!NOTE]
> If any of the optional key parameters (like Supabase, Clerk, or Resend) are omitted, the platform will **automatically activate the Local-First fallback layer** using `localStorage` and a Simulated authentication suite. This guarantees that local previews and staging branches compile and run instantly without crashing!

---

## 2. Supabase SQL Schema Setup

Execute the following queries in the Supabase **SQL Editor** to initialize all the database tables for the platform and CRM dashboard:

```sql
-- 1. Leads Table (Client Acquisition)
CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT DEFAULT '',
  company TEXT DEFAULT '',
  industry TEXT DEFAULT 'Other',
  revenue TEXT DEFAULT 'Not Provided',
  budget TEXT DEFAULT 'Not Provided',
  services_interested TEXT[] DEFAULT '{}',
  message TEXT DEFAULT '',
  lead_source TEXT DEFAULT 'Web Form',
  utm_source TEXT DEFAULT '',
  utm_medium TEXT DEFAULT '',
  utm_campaign TEXT DEFAULT '',
  referral_source TEXT DEFAULT '',
  status TEXT DEFAULT 'New Lead',
  notes TEXT DEFAULT '',
  assigned_to TEXT DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Audits Table (Free Audit Booking System)
CREATE TABLE audits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID REFERENCES leads(id) ON DELETE SET NULL,
  client_name TEXT NOT NULL,
  business_name TEXT DEFAULT '',
  email TEXT NOT NULL,
  phone TEXT DEFAULT '',
  industry TEXT DEFAULT 'Other',
  revenue TEXT DEFAULT 'Not Provided',
  bottleneck TEXT DEFAULT '',
  visibility_score INT DEFAULT 50,
  acquisition_score INT DEFAULT 50,
  infrastructure_score INT DEFAULT 50,
  overall_score INT DEFAULT 50,
  primary_opportunity TEXT DEFAULT '',
  recommendations TEXT DEFAULT '',
  status TEXT DEFAULT 'Pending Review',
  date_label TEXT NOT NULL,
  time_slot TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Clients Table (CRM profiles)
CREATE TABLE clients (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  contact_name TEXT,
  email TEXT NOT NULL,
  phone TEXT,
  status TEXT DEFAULT 'Active',
  package_type TEXT,
  billing_frequency TEXT,
  retainer_amount NUMERIC DEFAULT 0,
  start_date TEXT,
  active_projects_count INT DEFAULT 0,
  contract_url TEXT,
  notes TEXT,
  current_phase TEXT DEFAULT 'Month 1: Foundation',
  contract_end_date TEXT,
  renewal_date TEXT,
  mrr NUMERIC DEFAULT 0,
  health_score INT DEFAULT 100,
  kpi_progress TEXT DEFAULT '0%'
);

-- 4. Projects Table (Milestone Checklists)
CREATE TABLE projects (
  id TEXT PRIMARY KEY,
  client_id TEXT,
  client_name TEXT,
  title TEXT NOT NULL,
  status TEXT DEFAULT 'In Progress',
  deadline TEXT,
  team_assigned TEXT[] DEFAULT '{}',
  progress INT DEFAULT 0,
  tasks JSONB DEFAULT '[]',
  assets TEXT[] DEFAULT '{}'
);

-- 5. Invoices Table (Finance Ledger)
CREATE TABLE invoices (
  id TEXT PRIMARY KEY,
  client TEXT NOT NULL,
  amount NUMERIC NOT NULL,
  date TEXT NOT NULL,
  status TEXT DEFAULT 'Sent',
  type TEXT
);

-- 6. Expenses Table (Operating Costs)
CREATE TABLE expenses (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL,
  amount NUMERIC NOT NULL,
  merchant TEXT NOT NULL,
  date TEXT NOT NULL
);

-- 7. CMS Blogs (Dynamic Article Engine)
CREATE TABLE cms_blogs (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  category TEXT,
  readTime TEXT,
  date TEXT,
  author TEXT,
  summary TEXT,
  content TEXT
);

-- 8. CMS Cases (Cinematic Success Stories)
CREATE TABLE cms_cases (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  client TEXT NOT NULL,
  category TEXT,
  metric TEXT,
  metricLabel TEXT,
  tags TEXT[] DEFAULT '{}',
  imageUrl TEXT,
  summary TEXT,
  challenge TEXT,
  systemBuilt JSONB DEFAULT '{}',
  results TEXT[] DEFAULT '{}'
);

-- 9. CMS FAQs (Client Support Catalog)
CREATE TABLE cms_faqs (
  id TEXT PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL
);

-- 10. CMS Portfolio (Creative Execution Gallery)
CREATE TABLE cms_portfolio (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  industry TEXT NOT NULL,
  description TEXT,
  imageUrl TEXT,
  objectives TEXT,
  deliverables TEXT[] DEFAULT '{}',
  results TEXT[] DEFAULT '{}',
  mediaUrls TEXT[] DEFAULT '{}',
  featured BOOLEAN DEFAULT FALSE,
  status TEXT DEFAULT 'Published'
);

-- 11. CMS Testimonials (Client Reviews catalog)
CREATE TABLE cms_testimonials (
  id TEXT PRIMARY KEY,
  founder_name TEXT NOT NULL,
  business_name TEXT NOT NULL,
  industry TEXT NOT NULL,
  rating INT DEFAULT 5,
  review TEXT NOT NULL,
  video_url TEXT DEFAULT '',
  thumbnail_url TEXT DEFAULT '',
  approved BOOLEAN DEFAULT TRUE,
  featured BOOLEAN DEFAULT TRUE,
  status TEXT DEFAULT 'Published'
);

-- 12. CMS Homepage (Homepage Copy configuration)
CREATE TABLE cms_homepage (
  id TEXT PRIMARY KEY DEFAULT 'homepage-config',
  hero_headline TEXT NOT NULL,
  hero_copy TEXT NOT NULL,
  cta_text_1 TEXT NOT NULL,
  cta_text_2 TEXT NOT NULL,
  featured_metrics JSONB DEFAULT '[]',
  partner_logos TEXT[] DEFAULT '{}',
  final_cta_headline TEXT NOT NULL,
  final_cta_copy TEXT NOT NULL
);

-- 13. CMS Services (Growth Pillars)
CREATE TABLE cms_services (
  id TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  headline TEXT NOT NULL,
  description TEXT NOT NULL,
  services TEXT[] DEFAULT '{}',
  deliverables TEXT[] DEFAULT '{}',
  core_capabilities TEXT[] DEFAULT '{}',
  status TEXT DEFAULT 'Published'
);

-- 14. CMS Packages (Retainer Packages)
CREATE TABLE cms_packages (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  tagline TEXT NOT NULL,
  price_range TEXT NOT NULL,
  best_for TEXT NOT NULL,
  included_systems TEXT[] DEFAULT '{}',
  execution_scope TEXT[] DEFAULT '{}',
  cta TEXT DEFAULT 'Book Discovery Call',
  featured BOOLEAN DEFAULT FALSE,
  status TEXT DEFAULT 'Published'
);

-- 15. CMS Infra Projects (Custom Projects)
CREATE TABLE cms_infra_projects (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  price TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT DEFAULT 'Published'
);

-- 16. CMS Addons (Strategic Add-ons)
CREATE TABLE cms_addons (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  status TEXT DEFAULT 'Published'
);
```

### 2.1 Database Migrations (For Existing Deployments)

If you already have a live instance running with the standard `clients` table, run the following SQL queries to update the schema for client tracking:

```sql
ALTER TABLE clients ADD COLUMN IF NOT EXISTS current_phase TEXT DEFAULT 'Month 1: Foundation';
ALTER TABLE clients ADD COLUMN IF NOT EXISTS contract_end_date TEXT;
ALTER TABLE clients ADD COLUMN IF NOT EXISTS renewal_date TEXT;
ALTER TABLE clients ADD COLUMN IF NOT EXISTS mrr NUMERIC DEFAULT 0;
ALTER TABLE clients ADD COLUMN IF NOT EXISTS health_score INT DEFAULT 100;
ALTER TABLE clients ADD COLUMN IF NOT EXISTS kpi_progress TEXT DEFAULT '0%';
```

---

## 3. Production Security, Rate Limiting & Headers

To protect the admin dashboard and public forms against malicious spam, configure a `vercel.json` file at the root of the project with the following security headers:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Content-Security-Policy",
          "value": "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.googletagmanager.com https://www.clarity.ms https://connect.facebook.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: https://images.unsplash.com https://connect.facebook.net; font-src 'self' https://fonts.gstatic.com; connect-src 'self' https://*.supabase.co https://*.clerk.accounts.dev https://*.clarity.ms;"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "Referrer-Policy",
          "value": "strict-origin-when-cross-origin"
        },
        {
          "key": "Permissions-Policy",
          "value": "geolocation=(), microphone=(), camera=()"
        }
      ]
    }
  ]
}
```

### Rate Limiting (Serverless API Protection)
To implement basic API endpoint throttling on serverless paths, we route form captures through `/api/leads` and `/api/audits`. In production environments, it is recommended to pair these routes with **Upstash Redis** rate limit middleware or integrate Vercel's native web application firewall (WAF) rule sets to limit submissions to 10 entries per IP per minute.

---

## 4. Backups and Recovery

### Supabase Automated Backups
Supabase projects include daily automated backups by default on Pro tiers. Daily snapshots are persisted for 7 days (longer on custom enterprise tiers).

pg_dump -U postgres -h db.xxxx.supabase.co -d postgres > backup_novaera.sql
```

---

## 5. Supabase Anti-Pause Keepalive System (7-Day Inactivity Prevention)

Supabase automatically pauses free-tier projects if no API or database activity is recorded for **7 consecutive days**.

NOVAERA implements a multi-layer keepalive system that pings the database **every 3 days** (well within your 6-day tolerance window) to ensure the project never pauses:

### Layer 1: Vercel Cron (`vercel.json`)
The platform includes native Vercel Cron configuration:
```json
{
  "crons": [
    {
      "path": "/api/cron/keepalive",
      "schedule": "0 4 */3 * *"
    }
  ]
}
```
* **Schedule:** Executes at `04:00 UTC` every 3 days.
* **Target:** `/api/cron/keepalive` (or `/api/supabase/ping`).
* **Operation:** Runs a lightweight query against `leads` / `onboarding_submissions` to register activity in PostgreSQL.

### Layer 2: Automated GitHub Actions (`.github/workflows/supabase-keepalive.yml`)
* Runs independently in GitHub Actions every 3 days at `04:00 UTC`.
* Directly pings the Supabase REST API and/or the deployed Next.js endpoint.
* Can also be triggered manually anytime via `workflow_dispatch`.

### Layer 3: Admin Console Diagnostic Ping
* In `/admin/settings`, administrators can view the keepalive schedule status and click **"PING SUPABASE NOW"** for real-time latency verification.

### Layer 4: Local / CLI Script
Run manually or via OS task scheduler anytime:
```bash
npm run ping:supabase
```

