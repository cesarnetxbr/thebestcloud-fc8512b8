export const BRAND_FONTS = [
  "Sistema", "Inter", "Poppins", "Montserrat", "Roboto", "Open Sans",
  "Lato", "Nunito", "Raleway", "Playfair Display", "Merriweather",
] as const;

export const DEFAULT_BRAND = {
  site_name: "The Best Cloud",
  logo_url: null as string | null,
  primary_color: "#133A6D",
  accent_color: "#F97A1F",
  heading_font: "Sistema",
  body_font: "Sistema",
};
export type Brand = typeof DEFAULT_BRAND;

/** "#RRGGBB" -> [h, s, l] (graus, %, %) */
export function hexToHsl(hex: string): [number, number, number] {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return [0, 0, 0];
  const n = parseInt(m[1], 16);
  const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0, s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60;
  }
  return [Math.round(h), Math.round(s * 100), Math.round(l * 100)];
}

const SYSTEM_STACK = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
export const fontStack = (f: string) => (!f || f === "Sistema" ? SYSTEM_STACK : `"${f}", ${SYSTEM_STACK}`);

/** Aplica cores e fontes da marca nas variáveis de tema da página. */
export function applyBrand(b: Brand) {
  const root = document.documentElement.style;
  const [ph, ps, pl] = hexToHsl(b.primary_color);
  const [ah, as, al] = hexToHsl(b.accent_color);
  root.setProperty("--primary", `${ph} ${ps}% ${pl}%`);
  root.setProperty("--ring", `${ph} ${ps}% ${pl}%`);
  root.setProperty("--primary-light", `${ph} ${Math.min(ps, 60)}% 92%`);
  root.setProperty("--accent", `${ah} ${as}% ${al}%`);
  root.setProperty("--accent-hover", `${ah} ${as}% ${Math.max(al - 7, 0)}%`);
  root.setProperty("--font-heading", fontStack(b.heading_font));
  root.setProperty("--font-body", fontStack(b.body_font));

  const families = [b.heading_font, b.body_font].filter((f) => f && f !== "Sistema");
  const id = "brand-fonts";
  document.getElementById(id)?.remove();
  if (families.length) {
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href = `https://fonts.googleapis.com/css2?${[...new Set(families)]
      .map((f) => `family=${encodeURIComponent(f).replace(/%20/g, "+")}:wght@400;500;600;700`)
      .join("&")}&display=swap`;
    document.head.appendChild(link);
  }
}
