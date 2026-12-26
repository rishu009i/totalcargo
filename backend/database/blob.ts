import { get, put } from "@vercel/blob";
import type { Receipt } from "../../shared/types";
const pathFor = (reference: string) => "receipts/" + reference + ".json";
export async function saveReceipt({ reference, kind, status, createdAt }: Receipt) {
  await put(pathFor(reference), JSON.stringify({ reference, kind, status, createdAt }), {
    access: "private",
    addRandomSuffix: false,
    contentType: "application/json",
  });
}

export async function findReceipt(reference: string): Promise<Receipt | null> {
  const result = await get(pathFor(reference), { access: "private" });
  if (!result || result.statusCode !== 200) return null;
  const row: Receipt = await new Response(result.stream).json();
  return { reference, kind: row.kind, status: row.status, createdAt: row.createdAt };
}
