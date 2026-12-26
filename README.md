# Totalcargo

[Open the live site](https://totalcargo.vercel.app/)

Totalcargo is an Indian freight planning and truck booking demo for Fast Logistics. Choose a route, compare four truck types, request a quote or look up a request with its tracking reference.

![Totalcargo truck on a highway](public/assets/totalcargo.webp)

## Stack

- React and Next.js with semantic HTML, responsive CSS Flexbox, JavaScript and TypeScript
- Node.js route handlers for freight estimates, quotes, enquiries and tracking
- MongoDB through the official Node.js driver, with support for earlier Vercel Blob receipts
- An alternate Cloudflare build using Vinext, Workers and D1

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev:vercel
```

Open [localhost:3000](http://localhost:3000). To exercise the MongoDB path, start a local MongoDB server and set the following in an untracked `.env.local` before starting the app.

```dotenv
MONGODB_URI=mongodb://127.0.0.1:27017
```

To test the production build, stop the dev server and run

```sh
npm run typecheck
npm run build:vercel
npm run start:vercel
```

Run `npm test` in a second terminal while the local server is running. The tests create three sample receipts when a database is configured. Use a test database.

## Try the demo

- Enter Delhi and Mumbai on the homepage. Select **Get price estimate** to adjust distance, total load and truck type.
- Choose **Freight check** for a price comparison. Select an option to request a quote.
- Swipe or use the arrow buttons to browse all eight services. Open a card for details.
- Enter **TC123456** in **Track shipment** for a sample shipment timeline. An enquiry or quote creates its own reference.
- Choose the phone, WhatsApp or email icon in the footer to set a contact preference.

## API

All POST requests take JSON. The app uses INR, kilometres, tonnes and Indian local time.

| Method and route | Input | Result |
| --- | --- | --- |
| POST /api/freight | Two cities or a numeric distance, plus optional weight | Available trucks in price order, estimated quantities and fares |
| POST /api/requests | A valid Quote, Enquiry or Contact form | New anonymous receipt and tracking reference |
| GET /api/requests?ref=… | Reference from a saved request | Request type, creation time, reference and status |

```sh
curl -X POST http://localhost:3000/api/freight \\
  -H 'Content-Type: application/json' \\
  -d '{"from":"Delhi","to":"Mumbai","weight":8}'
```

## Vercel deployment

The Next.js preset and build command are in `vercel.json`. To enable Atlas, use an Atlas database user scoped to read and write the `totalcargo` database. Configure network access for the deployment. Set `MONGODB_URI` as a sensitive production environment variable in Vercel and redeploy. Never place the connection string in browser code or source control.

When configured, MongoDB is the primary store. The `totalcargo.receipts` collection uses the reference as its unique document ID. It stores only the request type, status and timestamp. Form contact details and shipment addresses are discarded after validation. Older references remain accessible through the connected private Blob store.

With no MongoDB URI, the app saves receipts in private Vercel Blob if connected. Without either provider, receipts stay in the same browser. A configured MongoDB outage produces an error rather than claiming to save a receipt.

## Alternate Cloudflare build

```sh
npm run db:setup
npm run dev
```

Open [localhost:5173](http://127.0.0.1:5173). To test the worker build, stop the dev server, run `npm run build` and then `npm start`. The Cloudflare version uses its own D1 storage and retains demo form details. Use only sample data.

## Demo limits

Prices and distances are illustrative. No form dispatches trucks, contacts a carrier or sends messages. Shipment progress for the sample ID is simulated. Connect a rate card, dispatch service, contact channels and tracking provider before accepting real bookings.
