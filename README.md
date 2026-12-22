# Ink by Sajan — complete public mobile-first UI

## Install into your existing Next.js project
1. Back up your existing app/globals.css and app/layout.tsx (the included files replace these).
2. Copy the contents of the archive's app/ and public/ folders into the corresponding folders in your project. Merge directories; replace the matching source files. Do not delete your components/ui/ or lib/ directories.
3. Keep your existing package.json, components.json, Next config, and Tailwind v4 PostCSS setup. Make sure lucide-react is installed: npm install lucide-react
4. Run npm run dev, open http://localhost:3000. Test /portfolio and /booking.
5. Use the browser's responsive device mode to check mobile. The fixed mobile bottom navigation changes to a desktop top navigation at 768px.

All 11 supplied image files are included without modifying tattoo artwork, and both supplied portrait H.264 videos are included. The original logo is included as a PNG. Public client images should only be deployed if Sajan has appropriate permission to display them. The floral stencil is labelled as a design-process image.

The public UI uses Tailwind utility classes, Next Image, Lucide icons and native accessible controls. It does not import the generated shadcn components; these remain available in root components/ui for later use. The replacement globals.css includes brand and basic shadcn-compatible tokens but not every preset-specific token or optional animation import from your exact Nova configuration, which was not supplied. Keep a backup. When adding more shadcn components later, merge any missing preset tokens/imports from the backed-up CSS.

The booking form validates details, previews them and copies them to the clipboard. It sends nothing and saves nothing to storage. No Supabase project, authentication, availability or admin dashboard is included at this UI-only stage. No artist portrait, studio address, opening hours or social handles were provided, so none have been invented. Confirm service descriptions and FAQ with Sajan before publishing. A web app manifest and mobile standalone metadata are included; offline caching and guaranteed installability are not implemented.

## Code map
- app/layout.tsx: shared navbar, bottom navigation, footer, metadata
- app/globals.css: Tailwind v4 brand tokens and base CSS
- app/manifest.ts: web app metadata
- app/page.tsx: public homepage
- app/portfolio/page.tsx: all photos
- app/booking/page.tsx: booking enquiry UI
- app/data/tattoos.ts: gallery metadata, category and image paths
- app/components/: custom home, portfolio, booking and shared components
- public/: supplied assets
