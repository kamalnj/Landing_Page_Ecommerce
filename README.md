# BeautyHouse

## Run (Node.js 22+)
    npm install
    npm run dev        # local development
    npm run build      # production files in dist/
    npm run preview    # test the build

## Customize
- Products, numbers, prices, badges: `src/data/products.js` (keep each `code` unique).
- Images: put files in `public/images/`, then use `image: '/images/serum.webp'`. About 800px wide, WebP.
- WhatsApp number, Instagram link, announcement: `src/data/config.js`.
- Free orders to Google Sheets: follow `google-apps-script/SETUP.md`, then paste the Web App URL in `ORDER_SHEET_ENDPOINT` in `src/data/config.js`.
- Colors and fonts: `@theme` in `src/index.css`.

## Deploy free
**Netlify:** run `npm run build`, then drag `dist/` onto https://app.netlify.com/drop.
Or push to GitHub and import the repo (`netlify.toml` sets everything).

**Cloudflare Pages:** push to GitHub, create a Pages project from the repo,
choose the Vite preset, build command `npm run build`, output directory `dist`.

## Before launch
- Send a test order to confirm the WhatsApp number receives it.
- Replace demo products, prices and Unsplash photos with your own.
- Confirm the free delivery offer, delivery coverage and seasonal offer are true.
