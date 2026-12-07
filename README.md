# Green Mountains – Next.js 14 + Tailwind
```
npm install && npm run dev      # http://localhost:3000
```
- 42 products in `lib/products.ts` (id, slug, name, category, scientificName, description, productForms, applications, image, packagingOptions, origin, availability, specifications, featured).
- **Photos:** none are included. Put a real, licensed `<slug>.webp` in `public/images/products/`, add the slug to `HAS_IMAGE`, and record source + license in `IMAGE_SOURCES.md`. Products without a photo show an honest "Photo coming soon" panel.
- `SHOW_SCIENTIFIC_NAMES` in `lib/site.ts` (default `false`) toggles Latin names.
- Contact form opens WhatsApp with the inquiry prefilled (no backend, no invented email).
