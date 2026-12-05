
- Page titles: route titles live in src/components/RouteMeta.tsx (dynamic pages call usePageTitle); the brand comes only from SITE_NAME in src/config/site.ts — one place to rebrand.
- Routing: every page except Index is React.lazy inside one Suspense in App.tsx; vendor libs split via manualChunks in vite.config.ts — keeps the home bundle small.
