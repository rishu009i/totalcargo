# Totalcargo

<img src="public/assets/rail.webp" width="360" align="right" alt="An orange freight train passing through a rocky landscape">

Totalcargo is a responsive freight planning and truck booking demo for **Fast Logistics**. Explore eight transport services, compare estimated costs for four truck types and look up a saved enquiry.

The landing page features a moving freight train, a suspended cargo container and a scroll-driven service gallery. The gallery supports swiping on mobile. A pause button and reduced-motion support are built in.

<br clear="all">

## Run the Vercel version

The Vercel configuration uses Next.js. With Node.js 24 and npm, run

```sh
npm ci
npm run build:vercel
npm run start:vercel
```

Open [localhost:3000](http://localhost:3000). For development, use `npm run dev:vercel`.

Import this repository into Vercel with the Next.js preset. Connect a private Vercel Blob store to enable shared lookup of demo receipts. Keep the storage token in the project environment. The Vercel app saves only the reference, request type, time and status. Without a store, demo references are kept in the same browser. No form contact details are retained by the Vercel demo.

## Run the Cloudflare version locally

Use Node.js 24 and npm. In the project folder, run

```sh
npm ci
npm run db:setup
npm run dev
```

Open [localhost:5173](http://127.0.0.1:5173). The setup command applies the included SQL migration to a local D1 database. It can be run again on an existing local setup. Only sample details should be used.

## Try the demo

- **Calculate** a Delhi to Mumbai shipment. Change the distance, total load or truck type to update the price.
- Open **Freight check** to compare the truck options for the same route.
- Enter **TC123456** in **Track shipment** for a sample shipment timeline.
- Use the quote or enquiry form to generate your own reference and check its status.
- Select the phone, WhatsApp or email icon in the footer to choose a preferred contact channel.

## Project structure

| Location | Purpose |
| --- | --- |
| `app/page.tsx` and `app/globals.css` | Page layout, navigation, responsive styles and animations |
| `app/motion.tsx` | Train, animated counters and services gallery |
| `app/catalog.ts` | Services, articles, demo rates and 105 city coordinates |
| `app/tools.tsx` and `app/route-fields.tsx` | Forms, tracking, city suggestions and price comparison |
| `app/api/requests/route.ts` | Request validation, storage and status lookup |
| `db/` and `drizzle/` | Drizzle schema and SQL migrations for Cloudflare D1 |
| `public/` | Local images, SVG mark, fonts and font licenses |

## Build and check

The project uses React, TypeScript, Vinext, Vite and Cloudflare Workers. After setting up the local database, stop the development server and run

```sh
npm run typecheck
npm run build
npm start
```

The production build runs locally at [localhost:8787](http://127.0.0.1:8787).

## Demo limits

Rates and distances are illustrative. The Cloudflare version saves requests in its configured D1 database. The demo does not dispatch trucks, contact a carrier, send messages or provide live GPS data. The public source contains an empty database migration and a local placeholder for the D1 binding.

For a live service, configure your own database, access controls, rate card, contact channels and tracking provider before accepting customer information.
