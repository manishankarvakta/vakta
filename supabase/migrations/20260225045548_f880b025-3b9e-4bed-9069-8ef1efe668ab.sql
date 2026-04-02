
-- Create storage bucket for plugin zip files
INSERT INTO storage.buckets (id, name, public) VALUES ('plugin-files', 'plugin-files', true);

-- Allow anyone to read plugin files
CREATE POLICY "Plugin files are publicly accessible"
ON storage.objects FOR SELECT
USING (bucket_id = 'plugin-files');

-- Allow authenticated users to upload plugin files
CREATE POLICY "Authenticated users can upload plugin files"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'plugin-files' AND auth.role() = 'authenticated');

-- Allow authenticated users to delete their uploads
CREATE POLICY "Authenticated users can delete plugin files"
ON storage.objects FOR DELETE
USING (bucket_id = 'plugin-files' AND auth.role() = 'authenticated');
