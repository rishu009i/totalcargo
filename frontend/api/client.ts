import type { Receipt } from "../../shared/types";
import type { quoteTrucks } from "../../shared/freight";

// Only this module knows the HTTP endpoints. Keep storage credentials on the server.
const freightUrl = "/api/freight";
const requestsUrl = "/api/requests";

function post(url: string, body: object, signal?: AbortSignal) {
  return fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });
}

export async function fetchRates(distance: number, weight: number, signal: AbortSignal) {
  const response = await post(freightUrl, { distance, weight }, signal);
  if (!response.ok) return;
  const result = (await response.json()) as { options: ReturnType<typeof quoteTrucks> };
  return Array.isArray(result.options) ? result.options : undefined;
}

export async function createRequest(values: object) {
  const response = await post(requestsUrl, values);
  if (!response.ok) {
    const data = (await response.json()) as { error?: string };
    return { ok: false as const, error: data.error || "Check your details and try again." };
  }
  const receipt = (await response.json()) as Receipt;
  if (receipt.local) rememberReceipt(receipt);
  return { ok: true as const, receipt };
}

export async function fetchReceipt(reference: string, signal: AbortSignal) {
  const saved = loadReceipt(reference);
  if (saved) return saved;
  const response = await fetch(requestsUrl + "?ref=" + encodeURIComponent(reference), {
    signal,
    cache: "no-store",
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Could not retrieve tracking status.");
  return (await response.json()) as Receipt;
}

// The server flags local-only receipts when neither data provider is configured.
const localKey = (ref: string) => "totalcargo.receipt." + ref;
const temporary = new Map<string, Receipt>();

function loadReceipt(ref: string) {
  const inMemory = temporary.get(ref);
  if (inMemory) return inMemory;
  if (!/^TC[A-F0-9]{12}$/.test(ref)) return;
  try {
    const receipt = JSON.parse(localStorage.getItem(localKey(ref)) || "null");
    if (
      receipt?.reference === ref &&
      receipt.local === true &&
      typeof receipt.status === "string" &&
      ["Quote", "Enquiry", "Contact"].includes(receipt.kind) &&
      Number.isFinite(receipt.createdAt)
    )
      return receipt as Receipt;
  } catch {
    /* Browser storage is optional. */
  }
}
function rememberReceipt(receipt: Receipt) {
  temporary.set(receipt.reference, receipt);
  try {
    localStorage.setItem(localKey(receipt.reference), JSON.stringify(receipt));
  } catch {
    /* Keep this reference in memory when the browser blocks storage. */
  }
}
