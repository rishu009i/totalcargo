import type { Receipt } from "../../shared/types";
import * as mongo from "./mongodb";
import * as blob from "./blob";
// Only the tracking receipt is retained. Never store demo contact details,
// addresses, free text or the original request body in Atlas or Blob.
export async function saveRequest(receipt: Receipt, _details: unknown): Promise<Receipt> {
  const uri = process.env.MONGODB_URI;
  if (uri) {
    await mongo.saveReceipt(uri, receipt);
  } else if (process.env.BLOB_READ_WRITE_TOKEN) {
    await blob.saveReceipt(receipt);
  } else {
    return { ...receipt, local: true };
  }
  return receipt;
}

export async function findRequest(reference: string) {
  const uri = process.env.MONGODB_URI;
  if (uri) {
    const row = await mongo.findReceipt(uri, reference);
    if (row) return row;
  }
  // References generated before enabling Atlas remain valid.
  if (!process.env.BLOB_READ_WRITE_TOKEN) return null;
  return blob.findReceipt(reference);
}
