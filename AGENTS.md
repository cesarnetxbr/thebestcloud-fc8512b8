
- Page titles: route titles live in src/components/RouteMeta.tsx (dynamic pages call usePageTitle); the brand comes only from SITE_NAME in src/config/site.ts — one place to rebrand.
- Routing: every page except Index is React.lazy inside one Suspense in App.tsx; vendor libs split via manualChunks in vite.config.ts — keeps the home bundle small.
- Brand: name, logo, colors and fonts come from the single-row brand_settings table via BrandContext (CSS vars + BrandLogo); SITE_NAME/DEFAULT_BRAND are only fallbacks. Logo stored inline as data URL (public buckets are blocked). Never hardcode the logo or brand colors in components.
