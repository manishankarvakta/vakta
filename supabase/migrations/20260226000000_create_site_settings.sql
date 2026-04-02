
-- Create site_settings table
CREATE TABLE IF NOT EXISTS public.site_settings (
  id SERIAL PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  value TEXT NOT NULL,
  description TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- Everyone can read settings (e.g. for checking if google login is enabled)
CREATE POLICY "Anyone can view site_settings"
ON public.site_settings FOR SELECT
USING (true);

-- Only authenticated users can insert/update/delete (admin)
CREATE POLICY "Authenticated users can manage site_settings"
ON public.site_settings FOR ALL TO authenticated
USING (true)
WITH CHECK (true);

-- Seed default settings
INSERT INTO public.site_settings (key, value, description) VALUES
('google_client_id', '', 'Google OAuth Client ID'),
('google_client_secret', '', 'Google OAuth Client Secret')
ON CONFLICT (key) DO NOTHING;
