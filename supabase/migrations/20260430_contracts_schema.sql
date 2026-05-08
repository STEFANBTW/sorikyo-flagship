-- Contracts table
CREATE TABLE IF NOT EXISTS public.contracts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
  client_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'signed', 'cancelled')),
  content TEXT, -- Markdown or HTML content of the contract
  pdf_url TEXT,
  signature_data JSONB, -- E.g. {"signed_by": "John Doe", "ip": "1.2.3.4", "timestamp": "2026-05-01..."}
  signed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS Setup
ALTER TABLE public.contracts ENABLE ROW LEVEL SECURITY;

-- Contracts: Clients can view their own. Admins all.
CREATE POLICY "Clients can view own contracts" ON public.contracts FOR SELECT USING (auth.uid() = client_id);
CREATE POLICY "Clients can sign own contracts" ON public.contracts FOR UPDATE USING (auth.uid() = client_id);
CREATE POLICY "Admins can manage all contracts" ON public.contracts FOR ALL USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);
