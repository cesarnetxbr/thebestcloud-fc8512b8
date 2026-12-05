ALTER TABLE public.trial_clients ADD COLUMN IF NOT EXISTS quote_id uuid REFERENCES public.quotes(id) ON DELETE SET NULL;

CREATE OR REPLACE FUNCTION public.create_draft_quote_for_trial()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _qid uuid;
BEGIN
  BEGIN
    INSERT INTO public.quotes (customer_name, contact_name, contact_email, contact_phone, status, notes)
    VALUES (NEW.name, NEW.name, NEW.email, NEW.phone, 'rascunho',
            'Gerado automaticamente a partir do pedido de teste grátis (14 dias)' ||
            COALESCE(' — CPF/CNPJ: ' || NULLIF(NEW.cpf_cnpj, ''), '') || '.')
    RETURNING id INTO _qid;
    UPDATE public.trial_clients SET quote_id = _qid WHERE id = NEW.id;
  EXCEPTION WHEN OTHERS THEN
    RAISE WARNING 'create_draft_quote_for_trial failed: %', SQLERRM;
  END;
  RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.create_draft_quote_for_trial() FROM public, anon, authenticated;

CREATE TRIGGER trg_trial_clients_draft_quote AFTER INSERT ON public.trial_clients
FOR EACH ROW EXECUTE FUNCTION public.create_draft_quote_for_trial();