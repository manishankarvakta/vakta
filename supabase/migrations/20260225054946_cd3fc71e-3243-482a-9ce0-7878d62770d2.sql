
-- Fix upload policy to use auth.uid() instead of auth.role()
DROP POLICY "Authenticated users can upload plugin files" ON storage.objects;
CREATE POLICY "Authenticated users can upload plugin files"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'plugin-files' AND auth.uid() IS NOT NULL);

DROP POLICY "Authenticated users can delete plugin files" ON storage.objects;
CREATE POLICY "Authenticated users can delete plugin files"
ON storage.objects FOR DELETE
USING (bucket_id = 'plugin-files' AND auth.uid() IS NOT NULL);

-- Also add UPDATE policy for completeness
CREATE POLICY "Authenticated users can update plugin files"
ON storage.objects FOR UPDATE
USING (bucket_id = 'plugin-files' AND auth.uid() IS NOT NULL);
