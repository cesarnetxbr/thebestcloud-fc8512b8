import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useUserRole } from "@/hooks/useUserRole";
import { BRAND_QUERY_KEY, useBrand } from "@/contexts/BrandContext";
import { applyBrand, BRAND_FONTS, DEFAULT_BRAND, fontStack, type Brand } from "@/lib/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Loader2, RotateCcw, Upload } from "lucide-react";
import defaultLogo from "@/assets/logo.png";

const MAX_LOGO_BYTES = 500 * 1024;
const HEX = /^#[0-9A-Fa-f]{6}$/;

const BrandSettings = () => {
  const brand = useBrand();
  const { user } = useAuth();
  const { role } = useUserRole();
  const isAdmin = role === "admin";
  const qc = useQueryClient();
  const [form, setForm] = useState<Brand>(DEFAULT_BRAND);

  useEffect(() => {
    if (!brand.isLoading) {
      const { site_name, logo_url, primary_color, accent_color, heading_font, body_font } = brand;
      setForm({ site_name, logo_url, primary_color, accent_color, heading_font, body_font });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [brand.isLoading]);

  // Pré-visualização ao vivo; ao sair sem salvar, volta ao que está salvo.
  useEffect(() => {
    if (HEX.test(form.primary_color) && HEX.test(form.accent_color)) applyBrand(form);
  }, [form]);
  useEffect(() => () => { applyBrand(qc.getQueryData<Brand>(BRAND_QUERY_KEY) ?? DEFAULT_BRAND); }, [qc]);

  const save = useMutation({
    mutationFn: async (values: Brand) => {
      const { error } = await supabase
        .from("brand_settings")
        .upsert({ id: 1, ...values, site_name: values.site_name.trim(), updated_by: user?.id ?? null });
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: BRAND_QUERY_KEY });
      toast.success("Marca atualizada em todo o site.");
    },
    onError: () => toast.error("Não foi possível salvar. Verifique se você é administrador."),
  });

  const onLogo = (file?: File) => {
    if (!file) return;
    if (!/^image\/(png|svg\+xml|webp|jpeg)$/.test(file.type)) return toast.error("Use PNG, SVG, WEBP ou JPG.");
    if (file.size > MAX_LOGO_BYTES) return toast.error("O logo deve ter até 500 KB.");
    const reader = new FileReader();
    reader.onload = () => setForm((f) => ({ ...f, logo_url: String(reader.result) }));
    reader.readAsDataURL(file);
  };

  const valid = form.site_name.trim().length > 0 && HEX.test(form.primary_color) && HEX.test(form.accent_color);
  const set = (k: keyof Brand) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  const ColorField = ({ id, label, k }: { id: string; label: string; k: "primary_color" | "accent_color" }) => (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex gap-2">
        <input
          type="color" aria-label={`${label} (seletor)`} value={HEX.test(form[k]) ? form[k] : "#000000"}
          onChange={(e) => set(k)(e.target.value.toUpperCase())}
          className="h-10 w-14 cursor-pointer rounded-md border border-input bg-background p-1"
        />
        <Input id={id} value={form[k]} onChange={(e) => set(k)(e.target.value)} maxLength={7} className="font-mono" />
      </div>
    </div>
  );

  const FontField = ({ id, label, k }: { id: string; label: string; k: "heading_font" | "body_font" }) => (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Select value={form[k]} onValueChange={set(k)}>
        <SelectTrigger id={id}><SelectValue /></SelectTrigger>
        <SelectContent>
          {BRAND_FONTS.map((f) => (
            <SelectItem key={f} value={f}>{f === "Sistema" ? "Padrão do sistema" : f}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Marca</h1>
        <p className="text-muted-foreground">
          Nome, logo, cores e fontes usados em todo o site e no painel. As mudanças aparecem na pré-visualização ao lado e valem para todos ao salvar.
        </p>
        {!isAdmin && role && (
          <p className="mt-2 text-sm text-destructive">Apenas administradores podem salvar alterações da marca.</p>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Identidade</CardTitle>
            <CardDescription>Preencha e clique em Salvar.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="brand-name">Nome da marca</Label>
              <Input id="brand-name" value={form.site_name} maxLength={80} onChange={(e) => set("site_name")(e.target.value)} />
              <p className="text-xs text-muted-foreground">Aparece nos títulos das abas, como "Teste Grátis | {form.site_name || "…"}".</p>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="brand-logo">Logo</Label>
              <div className="flex items-center gap-4">
                <div className="flex h-20 w-32 items-center justify-center rounded-md border bg-muted p-2">
                  <img src={form.logo_url || defaultLogo} alt="Logo atual" className="max-h-full max-w-full object-contain" />
                </div>
                <div className="flex flex-col gap-2">
                  <Button asChild variant="outline" size="sm">
                    <label htmlFor="brand-logo" className="cursor-pointer"><Upload className="mr-2 h-4 w-4" />Enviar logo</label>
                  </Button>
                  <input id="brand-logo" type="file" accept="image/png,image/svg+xml,image/webp,image/jpeg" className="sr-only" onChange={(e) => onLogo(e.target.files?.[0])} />
                  {form.logo_url && (
                    <Button variant="ghost" size="sm" onClick={() => setForm((f) => ({ ...f, logo_url: null }))}>Usar logo padrão</Button>
                  )}
                </div>
              </div>
              <p className="text-xs text-muted-foreground">PNG, SVG, WEBP ou JPG, até 500 KB. Prefira fundo transparente.</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {ColorField({ id: "brand-primary", label: "Cor principal", k: "primary_color" })}
              {ColorField({ id: "brand-accent", label: "Cor de destaque (botões)", k: "accent_color" })}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {FontField({ id: "brand-heading-font", label: "Fonte dos títulos", k: "heading_font" })}
              {FontField({ id: "brand-body-font", label: "Fonte dos textos", k: "body_font" })}
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <Button onClick={() => save.mutate(form)} disabled={!valid || !isAdmin || save.isPending}>
                {save.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Salvar
              </Button>
              <Button variant="outline" onClick={() => setForm(DEFAULT_BRAND)}>
                <RotateCcw className="mr-2 h-4 w-4" />Restaurar padrão
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pré-visualização</CardTitle>
            <CardDescription>Como a marca aparece no site.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-hidden rounded-lg border">
              <div className="flex items-center justify-between border-b bg-background px-4 py-3">
                <img src={form.logo_url || defaultLogo} alt="" className="h-10 w-auto" />
                <span className="rounded-md bg-accent px-3 py-1.5 text-sm font-semibold text-accent-foreground">Teste 14 Dias Grátis</span>
              </div>
              <div className="bg-primary px-6 py-8 text-primary-foreground">
                <h2 className="text-2xl font-bold" style={{ fontFamily: fontStack(form.heading_font) }}>
                  {form.site_name || "Nome da marca"}
                </h2>
                <p className="mt-2 opacity-90" style={{ fontFamily: fontStack(form.body_font) }}>
                  Backup em nuvem e disaster recovery para empresas.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BrandSettings;
