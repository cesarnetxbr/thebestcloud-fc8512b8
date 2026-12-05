DROP POLICY IF EXISTS "Public read brand files" ON storage.objects;
DROP POLICY IF EXISTS "Admins upload brand files" ON storage.objects;
DROP POLICY IF EXISTS "Admins update brand files" ON storage.objects;
DROP POLICY IF EXISTS "Admins delete brand files" ON storage.objects;
ALTER TABLE public.brand_settings ADD CONSTRAINT brand_logo_size CHECK (logo_url IS NULL OR char_length(logo_url) <= 700000);