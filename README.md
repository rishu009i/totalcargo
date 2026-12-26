# Totalcargo

[Live website](https://totalcargo.vercel.app/) · [Frontend](frontend) · [Backend](backend) · [Shared code](shared) · [Download ZIP](https://github.com/rishu009i/totalcargo/archive/refs/heads/main.zip)

Totalcargo is a truck booking demo for Fast Logistics. Compare freight prices, request a quote and look up a tracking reference.

## Run it on your computer

Use Node.js 24 with npm. If you downloaded the ZIP, extract it first. Open the folder containing [package.json](package.json) in your editor and run these commands in its terminal.

```sh
npm ci
npm run dev:vercel
```

Open [localhost:3000](http://localhost:3000). This starts the React frontend and Node.js API together. Run `npm ci` once after downloading the project and again when the lockfile changes. You can edit the site and try the forms without a database account.

## Where to edit

| What you want to change | Open this file or folder |
| --- | --- |
| Brand name, company, menu labels, page title and demo tracking ID | [frontend/content/site.ts](frontend/content/site.ts) |
| Homepage section order and which dialog opens | [frontend/Home.tsx](frontend/Home.tsx) |
| Heading, truck banner and price button | [Hero.tsx](frontend/sections/Hero.tsx) and [hero.css](frontend/styles/hero.css) |
| Service names, descriptions and default truck | [shared/services.ts](shared/services.ts) |
| Service card images, icons and hover effects | [Services.tsx](frontend/sections/Services.tsx) and [services.css](frontend/styles/services.css) |
| About, Heavy Cargo and How It Works | [frontend/sections](frontend/sections) |
| Logo, header and footer contact icons | [Logo.tsx](frontend/components/Logo.tsx), [Header.tsx](frontend/components/Header.tsx) and [Footer.tsx](frontend/components/Footer.tsx) |
| Colours, fonts and spacing | [theme.css](frontend/styles/theme.css) and [section styles](frontend/styles) |
| Mobile layout and animations | [responsive.css](frontend/styles/responsive.css) and [useMotion.ts](frontend/hooks/useMotion.ts) |
| Images and font files | [public/assets](public/assets) and [public/fonts](public/fonts) |
| Blog articles | [frontend/content/articles.ts](frontend/content/articles.ts) |
| Calculator, freight check, booking, tracking and enquiry forms | [frontend/features](frontend/features) and [forms.css](frontend/styles/forms.css) |
| Cities, distances, capacities and prices | [shared/cities.ts](shared/cities.ts) and [shared/freight.js](shared/freight.js) |
| Browser requests to the API | [frontend/api/client.ts](frontend/api/client.ts) |
| Node.js API handlers and input checks | [backend/api](backend/api) and [backend/validation](backend/validation) |
| MongoDB, private Vercel Blob and storage selection | [backend/database](backend/database) |
| Tests | [frontend/tests](frontend/tests) and [backend/tests](backend/tests) |

**Try a small edit.** Open [Hero.tsx](frontend/sections/Hero.tsx), change “Book a truck” and save. Check your local browser. To change the site's main blue, edit `--blue` in the `:root` block of [theme.css](frontend/styles/theme.css).

**Editing service cards.** Change the title or move the whole service object in [shared/services.ts](shared/services.ts). Keep its `id` the same so its icon and image stay attached. Each `defaultTruck` matches a truck ID in [shared/freight.js](shared/freight.js).

## How the folders work together

- [frontend](frontend) holds React components, HTML markup in TSX, CSS, animations and the browser API client.
- [backend](backend) validates requests, calculates quotes and handles receipt storage. Keep database credentials on the server.
- [shared](shared) contains public data, types and functions used by both sides. Editing a rate here updates both the server estimate and the offline calculator.
- [app](app) connects the homepage and API URLs to Next.js. You only need to edit these small files to change routing or the root layout.
- [public](public) serves files at the same URLs on both platforms. For example, `public/assets/totalcargo.webp` loads at `/assets/totalcargo.webp`.

Both folders share the root npm package and deploy together. The Vercel project uses [vercel.json](vercel.json) in this directory. Keep the repository root as the Vercel root directory. Pushing to `main` updates the live site.

## Try the demo

1. Enter Delhi and Mumbai, then choose **Get price estimate**. Adjust the distance, load or truck type.
2. Choose **Freight check** to compare costs. Select a truck to request a quote.
3. Browse the service cards and open one to see its suggested truck.
4. Enter **TC123456** in **Track shipment** to see sample progress. A submitted quote or enquiry gets its own receipt reference.
5. Choose the phone, WhatsApp or email icon in the footer to set a contact preference.

Prices, distances and sample shipment progress are illustrative. The forms do not dispatch trucks or send messages. Use sample data only.

![Totalcargo truck on a highway](public/assets/totalcargo.webp)

## API

POST requests take JSON. Prices are in INR, distances in kilometres and loads in tonnes. Pickup times use Indian local time.

| Method and route | Input | Result |
| --- | --- | --- |
| `POST /api/freight` | Two cities or a distance, plus optional weight | Trucks in price order, quantities and fares |
| `POST /api/requests` | A valid Quote, Enquiry or Contact form | Receipt with a reference and status |
| `GET /api/requests?ref=…` | A saved reference | Request type, creation time, reference and status |

```sh
curl -X POST http://localhost:3000/api/freight -H 'Content-Type: application/json' -d '{"from":"Delhi","to":"Mumbai","weight":8}'
```

## Optional database setup

For a local MongoDB test, start MongoDB and create a file named `.env.local` beside `package.json`. Add the line below and restart the server.

```dotenv
MONGODB_URI=mongodb://127.0.0.1:27017
```

For Atlas, give a database user read and write access to the `totalcargo` database, configure network access for the deployment and set `MONGODB_URI` as a sensitive Vercel environment variable. Redeploy after changing it. Never commit credentials or place them in `frontend`, `public` or `shared`.

The Next.js API stores only the reference, kind, status and timestamp in `totalcargo.receipts`. It discards contact details and addresses after validation. With no MongoDB URI, the API uses private Vercel Blob if connected. Without either provider, receipts stay in the same browser. If configured MongoDB is unavailable, the API reports an error. Previously saved Blob references remain readable when Blob is connected.

## Check your changes

Stop the dev server first. From the project root run the following commands.

```sh
npm run typecheck
npm run build:vercel
npm run start:vercel
```

Leave that server running and run `npm test` in a second terminal in the same folder. The tests check the homepage, CSS, artwork, freight calculations, input validation and tracking receipts. They submit three sample forms, so use a test database if you enable storage.

## Alternate Cloudflare build

The worker, D1 database code and migrations live in [backend/cloudflare](backend/cloudflare). For this version run `npm run db:setup` followed by `npm run dev`, then open [localhost:5173](http://127.0.0.1:5173). Stop that server and run `npm run build` followed by `npm start` to test the built worker. The D1 version retains form details. Only use sample data.
