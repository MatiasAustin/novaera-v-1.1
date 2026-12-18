-- ==============================================================================
-- NOVAERA CLIENT ONBOARDING SYSTEM - DATABASE MIGRATION
-- Compatible with Supabase / PostgreSQL 14+
-- ==============================================================================

-- 1. Onboarding Submissions Master Table
CREATE TABLE IF NOT EXISTS public.onboarding_submissions (
  id TEXT PRIMARY KEY,
  client_name TEXT NOT NULL,
  company TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  service TEXT NOT NULL DEFAULT 'Website Development',
  status TEXT NOT NULL DEFAULT 'New',
  assigned_project TEXT,
  resume_token TEXT UNIQUE NOT NULL,
  declaration_accuracy BOOLEAN NOT NULL DEFAULT false,
  declaration_scope BOOLEAN NOT NULL DEFAULT false,
  answers JSONB NOT NULL DEFAULT '{}'::jsonb,
  uploaded_files JSONB NOT NULL DEFAULT '[]'::jsonb,
  notes JSONB NOT NULL DEFAULT '[]'::jsonb,
  status_history JSONB NOT NULL DEFAULT '[]'::jsonb,
  clarification_requests JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Onboarding Answers (Normalized View or Relational Table)
CREATE TABLE IF NOT EXISTS public.onboarding_answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id TEXT NOT NULL REFERENCES public.onboarding_submissions(id) ON DELETE CASCADE,
  section TEXT NOT NULL,
  question_key TEXT NOT NULL,
  answer_value JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Onboarding Files
CREATE TABLE IF NOT EXISTS public.onboarding_files (
  id TEXT PRIMARY KEY,
  submission_id TEXT NOT NULL REFERENCES public.onboarding_submissions(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_size BIGINT NOT NULL,
  file_type TEXT NOT NULL,
  file_url TEXT NOT NULL,
  category TEXT,
  uploaded_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Onboarding Internal Notes
CREATE TABLE IF NOT EXISTS public.onboarding_notes (
  id TEXT PRIMARY KEY,
  submission_id TEXT NOT NULL REFERENCES public.onboarding_submissions(id) ON DELETE CASCADE,
  author TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'Admin',
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Onboarding Status History
CREATE TABLE IF NOT EXISTS public.onboarding_status_history (
  id TEXT PRIMARY KEY,
  submission_id TEXT NOT NULL REFERENCES public.onboarding_submissions(id) ON DELETE CASCADE,
  from_status TEXT NOT NULL,
  to_status TEXT NOT NULL,
  author TEXT NOT NULL,
  note TEXT,
  timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Clarification Requests
CREATE TABLE IF NOT EXISTS public.clarification_requests (
  id TEXT PRIMARY KEY,
  submission_id TEXT NOT NULL REFERENCES public.onboarding_submissions(id) ON DELETE CASCADE,
  requested_fields TEXT[] NOT NULL DEFAULT '{}',
  message TEXT NOT NULL,
  resolved BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  resolved_at TIMESTAMPTZ
);

-- 7. Onboarding Analytics Events
CREATE TABLE IF NOT EXISTS public.onboarding_analytics (
  id TEXT PRIMARY KEY,
  event_name TEXT NOT NULL,
  step INTEGER,
  session_id TEXT NOT NULL,
  metadata JSONB DEFAULT '{}'::jsonb,
  timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for high-performance querying
CREATE INDEX IF NOT EXISTS idx_onboarding_submissions_status ON public.onboarding_submissions(status);
CREATE INDEX IF NOT EXISTS idx_onboarding_submissions_resume_token ON public.onboarding_submissions(resume_token);
CREATE INDEX IF NOT EXISTS idx_onboarding_submissions_created_at ON public.onboarding_submissions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_onboarding_files_submission_id ON public.onboarding_files(submission_id);
CREATE INDEX IF NOT EXISTS idx_onboarding_notes_submission_id ON public.onboarding_notes(submission_id);
CREATE INDEX IF NOT EXISTS idx_onboarding_analytics_event_name ON public.onboarding_analytics(event_name);

-- Row Level Security (RLS)
ALTER TABLE public.onboarding_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.onboarding_files ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.onboarding_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.onboarding_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clarification_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.onboarding_analytics ENABLE ROW LEVEL SECURITY;

-- 1. Full access for onboarding submissions (SELECT, INSERT, UPDATE, DELETE)
DROP POLICY IF EXISTS "Public can submit onboarding briefs" ON public.onboarding_submissions;
DROP POLICY IF EXISTS "Public can read own onboarding submission via token" ON public.onboarding_submissions;
DROP POLICY IF EXISTS "Staff can manage all onboarding data" ON public.onboarding_submissions;
DROP POLICY IF EXISTS "Allow all operations for onboarding submissions" ON public.onboarding_submissions;

CREATE POLICY "Allow all operations for onboarding submissions" 
  ON public.onboarding_submissions 
  FOR ALL 
  TO anon, authenticated 
  USING (true)
  WITH CHECK (true);

-- 2. Full access for onboarding files
DROP POLICY IF EXISTS "Allow all operations for onboarding files" ON public.onboarding_files;
CREATE POLICY "Allow all operations for onboarding files" 
  ON public.onboarding_files 
  FOR ALL 
  TO anon, authenticated 
  USING (true)
  WITH CHECK (true);

-- 3. Full access for onboarding notes
DROP POLICY IF EXISTS "Allow all operations for onboarding notes" ON public.onboarding_notes;
CREATE POLICY "Allow all operations for onboarding notes" 
  ON public.onboarding_notes 
  FOR ALL 
  TO anon, authenticated 
  USING (true)
  WITH CHECK (true);

-- 4. Full access for onboarding status history
DROP POLICY IF EXISTS "Allow all operations for onboarding status history" ON public.onboarding_status_history;
CREATE POLICY "Allow all operations for onboarding status history" 
  ON public.onboarding_status_history 
  FOR ALL 
  TO anon, authenticated 
  USING (true)
  WITH CHECK (true);

-- 5. Full access for clarification requests
DROP POLICY IF EXISTS "Allow all operations for clarification requests" ON public.clarification_requests;
CREATE POLICY "Allow all operations for clarification requests" 
  ON public.clarification_requests 
  FOR ALL 
  TO anon, authenticated 
  USING (true)
  WITH CHECK (true);

-- 6. Full access for analytics telemetry
DROP POLICY IF EXISTS "Allow all operations for onboarding analytics" ON public.onboarding_analytics;
CREATE POLICY "Allow all operations for onboarding analytics" 
  ON public.onboarding_analytics 
  FOR ALL 
  TO anon, authenticated 
  USING (true)
  WITH CHECK (true);

