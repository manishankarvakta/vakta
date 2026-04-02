-- Create plugins table
CREATE TABLE IF NOT EXISTS public.plugins (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    taglines TEXT[], -- Array of strings for multiple taglines
    description TEXT,
    price TEXT,
    original_price TEXT,
    badge TEXT,
    badge_color TEXT,
    icon TEXT,
    image_url TEXT, -- URL for plugin photo
    stars INTEGER DEFAULT 5,
    sales TEXT DEFAULT '0+',
    version TEXT,
    features TEXT[],
    tech_specs TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security
ALTER TABLE public.plugins ENABLE ROW LEVEL SECURITY;

-- Allow public read access to plugins
CREATE POLICY "Allow public read access" ON public.plugins
    FOR SELECT USING (true);

-- Allow authenticated users (admin) full access
CREATE POLICY "Allow all for authenticated users" ON public.plugins
    FOR ALL USING (auth.role() = 'authenticated');
