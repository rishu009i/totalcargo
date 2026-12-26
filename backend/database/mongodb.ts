import { MongoClient } from "mongodb";
import type { Receipt } from "../../shared/types";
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
export async function saveReceipt(uri: string, { reference, kind, status, createdAt }: Receipt) {
  await receipts(uri).insertOne({ _id: reference, kind, status, createdAt });
}

export async function findReceipt(uri: string, reference: string): Promise<Receipt | null> {
  const row = await receipts(uri).findOne(
    { _id: reference },
    { projection: { kind: 1, status: 1, createdAt: 1 } },
  );
  if (row) return { reference, kind: row.kind, status: row.status, createdAt: row.createdAt };
  return null;
}
