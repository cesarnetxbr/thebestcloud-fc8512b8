CREATE TABLE public.brand_settings (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  site_name text NOT NULL DEFAULT 'The Best Cloud' CHECK (char_length(site_name) BETWEEN 1 AND 80),
  logo_url text,
  primary_color text NOT NULL DEFAULT '#133A6D' CHECK (primary_color ~ '^#[0-9A-Fa-f]{6}$'),
  accent_color text NOT NULL DEFAULT '#F97A1F' CHECK (accent_color ~ '^#[0-9A-Fa-f]{6}$'),
  heading_font text NOT NULL DEFAULT 'Sistema' CHECK (char_length(heading_font) <= 60),
  body_font text NOT NULL DEFAULT 'Sistema' CHECK (char_length(body_font) <= 60),
  updated_by uuid,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.brand_settings TO anon, authenticated;
GRANT INSERT, UPDATE ON public.brand_settings TO authenticated;
GRANT ALL ON public.brand_settings TO service_role;
ALTER TABLE public.brand_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read brand" ON public.brand_settings FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins insert brand" ON public.brand_settings FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update brand" ON public.brand_settings FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER trg_brand_settings_updated BEFORE UPDATE ON public.brand_settings FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.brand_settings (id) VALUES (1) ON CONFLICT DO NOTHING;

CREATE POLICY "Public read brand files" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'brand');
CREATE POLICY "Admins upload brand files" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'brand' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update brand files" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'brand' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete brand files" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'brand' AND public.has_role(auth.uid(), 'admin'));