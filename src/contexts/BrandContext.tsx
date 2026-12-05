import { createContext, useContext, useEffect, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { applyBrand, DEFAULT_BRAND, type Brand } from "@/lib/brand";
import defaultLogo from "@/assets/logo.png";

type BrandValue = Brand & { logoSrc: string; isLoading: boolean };
const BrandContext = createContext<BrandValue>({ ...DEFAULT_BRAND, logoSrc: defaultLogo, isLoading: false });

export const BRAND_QUERY_KEY = ["brand-settings"];

export function BrandProvider({ children }: { children: ReactNode }) {
  const { data, isLoading } = useQuery({
    queryKey: BRAND_QUERY_KEY,
    staleTime: 5 * 60_000,
    queryFn: async (): Promise<Brand> => {
      const { data, error } = await supabase
        .from("brand_settings")
        .select("site_name, logo_url, primary_color, accent_color, heading_font, body_font")
        .eq("id", 1)
        .maybeSingle();
      if (error || !data) return DEFAULT_BRAND;
      return { ...DEFAULT_BRAND, ...data };
    },
  });
  const brand = data ?? DEFAULT_BRAND;

  useEffect(() => {
    if (data) applyBrand(data);
  }, [data]);

  return (
    <BrandContext.Provider value={{ ...brand, logoSrc: brand.logo_url || defaultLogo, isLoading }}>
      {children}
    </BrandContext.Provider>
  );
}

export const useBrand = () => useContext(BrandContext);
