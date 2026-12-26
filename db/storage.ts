import { get, put } from "@vercel/blob";
import { MongoClient } from "mongodb";
import type { Receipt } from "../app/catalog";

type StoredReceipt = Pick<Receipt, "kind" | "status" | "createdAt"> & { _id: string };
let client: MongoClient | undefined;

function receipts(uri: string) {
  // Reuse a single client across warm Node.js invocations. The demo does one
  // short indexed operation per request and shares a small Atlas cluster.
  client ??= new MongoClient(uri, {
    appName: "totalcargo",
    maxPoolSize: 5, // Bound connections per instance during serverless scale-out.
    maxIdleTimeMS: 60000, // Release sockets between bursts of traffic.
    serverSelectionTimeoutMS: 5000, // Give the interactive form a prompt error on outage.
  });
  return client.db("totalcargo").collection<StoredReceipt>("receipts");
}

const pathFor = (reference: string) => "receipts/" + reference + ".json";

// Only the tracking receipt is retained. Never store demo contact details,
// addresses, free text or the original request body in Atlas or Blob.
export async function saveRequest(receipt: Receipt, _details: unknown): Promise<Receipt> {
  const { reference, kind, status, createdAt } = receipt;
  const uri = process.env.MONGODB_URI;
  if (uri) {
    await receipts(uri).insertOne({ _id: reference, kind, status, createdAt });
  } else if (process.env.BLOB_READ_WRITE_TOKEN) {
    await put(pathFor(reference), JSON.stringify({ reference, kind, status, createdAt }), {
      access: "private", addRandomSuffix: false, contentType: "application/json",
    });
  } else {
    return { ...receipt, local: true };
  }
  return receipt;
}

export async function findRequest(reference: string) {
  const uri = process.env.MONGODB_URI;
  if (uri) {
    const row = await receipts(uri).findOne(
      { _id: reference },
      { projection: { kind: 1, status: 1, createdAt: 1 } }
    );
    if (row) return { reference, kind: row.kind, status: row.status, createdAt: row.createdAt };
  }
  // References generated before enabling Atlas remain valid.
  if (!process.env.BLOB_READ_WRITE_TOKEN) return null;
  const result = await get(pathFor(reference), { access: "private" });
  if (!result || result.statusCode !== 200) return null;
  const row: Receipt = await new Response(result.stream).json();
  return { reference, kind: row.kind, status: row.status, createdAt: row.createdAt };
}
