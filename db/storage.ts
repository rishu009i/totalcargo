import { get, put } from "@vercel/blob";
import type { Receipt } from "../app/catalog";

const pathFor = (reference: string) => "receipts/" + reference + ".json";

// On Vercel the public demo keeps only a receipt. The original form contents
// are validated by the route and discarded. Vite replaces this file with D1.
export async function saveRequest(receipt: Receipt, _details: unknown): Promise<Receipt> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return { ...receipt, local: true };
  await put(pathFor(receipt.reference), JSON.stringify(receipt), {
    access: "private", addRandomSuffix: false, contentType: "application/json",
  });
  return receipt;
}

export async function findRequest(reference: string) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return null;
  const result = await get(pathFor(reference), { access: "private" });
  if (!result || result.statusCode !== 200) return null;
  const row: Receipt = await new Response(result.stream).json();
  return { reference, kind: row.kind, status: row.status, createdAt: row.createdAt };
}
