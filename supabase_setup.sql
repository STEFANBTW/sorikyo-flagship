-- Supabase Schema Setup for SoriKyo Phase 2 Dashboards
-- Run this in your Supabase SQL Editor

-- 1. Projects Table
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  lead_id UUID, -- References leads.id if applicable
  client_id UUID REFERENCES auth.users(id),
  name TEXT NOT NULL,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'completed', 'paused')),
  timeline_json JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for projects
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

-- Project Policies
CREATE POLICY "Clients can view their own projects" 
  ON public.projects FOR SELECT 
  USING (auth.uid() = client_id);

CREATE POLICY "Admins have full access to projects" 
  ON public.projects FOR ALL 
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
  );

-- 2. Invoices Table
CREATE TABLE IF NOT EXISTS public.invoices (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  client_id UUID REFERENCES auth.users(id),
  project_id UUID REFERENCES public.projects(id),
  amount_due INTEGER NOT NULL, -- Stored in cents (e.g., 150000 for $1500.00)
  currency TEXT DEFAULT 'USD',
  status TEXT DEFAULT 'open' CHECK (status IN ('open', 'paid', 'void', 'draft')),
  stripe_invoice_id TEXT,
  hosted_invoice_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for invoices
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;

-- Invoice Policies
CREATE POLICY "Clients can view their own invoices" 
  ON public.invoices FOR SELECT 
  USING (auth.uid() = client_id);

CREATE POLICY "Admins have full access to invoices" 
  ON public.invoices FOR ALL 
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
  );

-- 3. Messages Table (Realtime Chat)
CREATE TABLE IF NOT EXISTS public.messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
  sender_id UUID REFERENCES auth.users(id),
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for messages
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

-- Messages Policies
CREATE POLICY "Clients can view and send messages for their projects" 
  ON public.messages FOR ALL 
  USING (
    EXISTS (
      SELECT 1 FROM public.projects 
      WHERE projects.id = messages.project_id AND projects.client_id = auth.uid()
    )
  );

CREATE POLICY "Admins have full access to messages" 
  ON public.messages FOR ALL 
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
  );

-- Enable Realtime for messages table
alter publication supabase_realtime add table public.messages;

-- 4. Pricing Tiers Table
CREATE TABLE IF NOT EXISTS public.pricing_tiers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  price INTEGER NOT NULL,
  currency TEXT DEFAULT 'USD',
  features JSONB DEFAULT '[]'::jsonb,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for pricing tiers
ALTER TABLE public.pricing_tiers ENABLE ROW LEVEL SECURITY;

-- Pricing Policies
CREATE POLICY "Anyone can view active pricing tiers" 
  ON public.pricing_tiers FOR SELECT 
  USING (is_active = true);

CREATE POLICY "Admins have full access to pricing tiers" 
  ON public.pricing_tiers FOR ALL 
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
  );

-- Storage Bucket for Assets (If not already created)
INSERT INTO storage.buckets (id, name, public) VALUES ('project-assets', 'project-assets', false)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Clients can manage their own assets"
ON storage.objects FOR ALL
USING (
  bucket_id = 'project-assets' AND 
  (storage.foldername(name))[1] = auth.uid()::text
);

CREATE POLICY "Admins can manage all assets"
ON storage.objects FOR ALL
USING (
  bucket_id = 'project-assets' AND 
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
  )
);

-- 5. Project Phases / Milestones Table
CREATE TABLE IF NOT EXISTS public.project_phases (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'blocked')),
  due_date TIMESTAMP WITH TIME ZONE,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.project_phases ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Clients can view their project phases" 
  ON public.project_phases FOR SELECT 
  USING (
    EXISTS (
      SELECT 1 FROM public.projects 
      WHERE projects.id = project_phases.project_id AND projects.client_id = auth.uid()
    )
  );

CREATE POLICY "Admins have full access to project phases" 
  ON public.project_phases FOR ALL 
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
  );

-- 6. Design Submissions Table
CREATE TABLE IF NOT EXISTS public.design_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  figma_url TEXT,
  status TEXT DEFAULT 'pending_review' CHECK (status IN ('pending_review', 'approved', 'rejected', 'changes_requested')),
  feedback TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.design_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Clients can view and update their design submissions" 
  ON public.design_submissions FOR SELECT 
  USING (
    EXISTS (
      SELECT 1 FROM public.projects 
      WHERE projects.id = design_submissions.project_id AND projects.client_id = auth.uid()
    )
  );

CREATE POLICY "Clients can update status of their design submissions" 
  ON public.design_submissions FOR UPDATE 
  USING (
    EXISTS (
      SELECT 1 FROM public.projects 
      WHERE projects.id = design_submissions.project_id AND projects.client_id = auth.uid()
    )
  );

CREATE POLICY "Admins have full access to design submissions" 
  ON public.design_submissions FOR ALL 
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
  );

-- 7. Files Metadata Table
CREATE TABLE IF NOT EXISTS public.files (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
  uploaded_by UUID REFERENCES auth.users(id),
  file_name TEXT NOT NULL,
  file_size INTEGER,
  file_type TEXT,
  storage_path TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.files ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Clients can view and manage their files" 
  ON public.files FOR ALL 
  USING (
    EXISTS (
      SELECT 1 FROM public.projects 
      WHERE projects.id = files.project_id AND projects.client_id = auth.uid()
    )
  );

CREATE POLICY "Admins have full access to files" 
  ON public.files FOR ALL 
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
  );

-- 8. Enquiries Table
CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  company_name TEXT,
  service_interest TEXT,
  budget_range TEXT,
  message TEXT,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'qualified', 'rejected')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

-- Note: Enquiries are created anonymously by public users.
CREATE POLICY "Anyone can insert enquiries" 
  ON public.enquiries FOR INSERT 
  WITH CHECK (true);

CREATE POLICY "Admins can view and manage enquiries" 
  ON public.enquiries FOR ALL 
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
  );
