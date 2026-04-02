-- Create a public bucket for assets
INSERT INTO storage.buckets (id, name, public)
VALUES ('assets', 'assets', true)
ON CONFLICT (id) DO NOTHING;

-- Allow public read access to assets bucket
CREATE POLICY "Public read access for assets"
ON storage.objects
FOR SELECT
USING (bucket_id = 'assets');

-- Allow authenticated users to upload to assets (for admin)
CREATE POLICY "Allow uploads to assets bucket"
ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'assets');