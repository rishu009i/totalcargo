import { findRequest, saveRequest } from "#request-store";
import { requestSchema } from "../validation/requests";
function json(data: object, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}
export async function createRequest(request: Request) {
  if (
    !request.headers.get("content-type")?.startsWith("application/json") ||
    Number(request.headers.get("content-length")) > 20000
  )
    return json({ error: "Invalid request." }, 400);
  const body = requestSchema.safeParse(await request.json().catch(() => null));
  if (!body.success)
    return json({ error: "Please check the contact and shipment details and try again." }, 400);
  const reference = "TC" + crypto.randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase();
  const kind = body.data.kind;
  const result = {
    reference,
    kind,
    createdAt: Date.now(),
    status: kind === "Quote" ? "Quote requested" : "Message received",
  };
  try {
    return json(await saveRequest(result, body.data), 201);
  } catch {
    return json({ error: "We could not save your request. Please try again." }, 503);
  }
}

export async function getRequest(request: Request) {
  const reference = (new URL(request.url).searchParams.get("ref") || "").toUpperCase();
  if (!/^TC[A-F0-9]{12}$/.test(reference)) return json({ error: "Reference not found." }, 404);
  try {
    // The reference permits a status check only. Never return personal or address data.
    const row = await findRequest(reference);
    return row ? json(row) : json({ error: "Reference not found." }, 404);
  } catch {
    return json({ error: "Tracking is temporarily unavailable. Please retry." }, 503);
  }
}
