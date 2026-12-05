DROP POLICY IF EXISTS "Authenticated users can view ticket_categories" ON public.ticket_categories;
CREATE POLICY "Staff view all, others view active ticket_categories" ON public.ticket_categories
FOR SELECT TO authenticated
USING (is_active = true OR public.is_staff(auth.uid()));