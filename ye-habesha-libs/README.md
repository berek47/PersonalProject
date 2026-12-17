# Ye Habesha Libs website

Luxury storefront for Ethiopian traditional clothing, built with **Next.js 16**, **Tailwind CSS 4**, **Motion** and **Three.js** (React Three Fiber).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

## What's inside

| Page | Path |
| --- | --- |
| Home (hero, new arrivals, 3D runway, collections, story, community) | `/` |
| Interactive 3D lookbook | `/lookbook` |
| Shop all / collections | `/shop`, `/collections/women · men · wedding · new-arrivals` |
| Product page (gallery + zoom, sizes, complete the look) | `/product/[slug]` |
| Our story, contact, wishlist | `/our-story`, `/contact`, `/wishlist` |
| Policies & help (shipping, returns, size guide, FAQ, legal) | `/info/[slug]` |

- **Dark / light theme** toggle (sun icon), remembered per visitor.
- **3D runway** (`src/components/runway`): each look is a cut-out placed in 3D depth with a custom depth-blur shader. Scroll, arrow keys, the arrows or a click on a model brings the next look forward; the side panel shows every piece of the look.
- **Cart & wishlist** are saved in the visitor's browser. Checkout sends the order to you via **WhatsApp**, **Telegram** (order copied to clipboard) or **email**. No payment provider needed yet.

## Things to edit

- **Contact details & social links** → `src/lib/site.ts` (Telegram/Instagram/Facebook/TikTok links are placeholders, replace them).
- **Products, prices, descriptions** → `src/lib/products.ts`.
- **Policy text** (shipping, returns, size chart…) → `src/lib/info.ts`. Placeholder copy, please review.
- **Site URL for social previews** → set `NEXT_PUBLIC_SITE_URL` when deploying.

## Images

All images in `public/images` were AI-generated for this site (via Codex) and optimised to WebP. Replace any of them with real product photography by keeping the same file name:

- `looks/look-0X.webp`: full-body model on a **transparent** background (used by the runway + product cards)
- `pieces/look-0X-{a,b,c}.webp`: individual pieces, transparent background
- `hero-dark.webp`, `hero-light.webp`, `collections/*.webp`, `story.webp`, `community/*.webp`

To regenerate or add AI images: edit `scripts/image-jobs.json`, run `node scripts/gen-images.mjs scripts/image-jobs.json`, then `node scripts/optimize-images.mjs` (originals are kept in `assets-src/`, which is not deployed).

The runway models were regenerated as photorealistic people with `scripts/image-jobs-real.json` (the reference image is used only for the outfit). Looks 04 and 05 keep the earlier faces from `scripts/image-jobs-hq.json`, by choice. After changing a look image, rebuild its 3D depth map with `node scripts/gen-depth.mjs`.

**Resolution:** Codex's built-in image tool (ChatGPT login) outputs at most about 1024x1536 for a portrait and 1672x941 for a landscape. True 4K (2160x3840) needs the paid OpenAI image API (`gpt-image-2`) with an `OPENAI_API_KEY`. Upscaling smaller images with AI was tested and made skin look waxy, so it is not used. The best option for real 4K is real product photography of the clothes.
