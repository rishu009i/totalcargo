import { eq } from "drizzle-orm";
import { getDb } from "./connection";
import { requests } from "./schema";
import type { Receipt } from "../../shared/types";

export async function saveRequest(receipt: Receipt, details: unknown) {
  await getDb()
    .insert(requests)
    .values({ ...receipt, details: JSON.stringify(details) });
  return receipt;
}

export async function findRequest(reference: string) {
  return getDb()
    .select({
      reference: requests.reference,
      kind: requests.kind,
      createdAt: requests.createdAt,
      status: requests.status,
    })
    .from(requests)
    .where(eq(requests.reference, reference))
    .get();
}
