import { z } from "zod";
import { quoteTrucks } from "../../freight";
import { roadDistance } from "../../catalog";

export const runtime = "nodejs";

const city = z.string().trim().min(1).max(100);
const requestSchema = z.object({
  from: city.optional(), to: city.optional(),
  distance: z.number().min(1).max(10000).optional(),
  weight: z.number().min(0.01).max(3000).default(1),
}).strict();

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return Response.json({ error: "Use JSON for a freight estimate." }, { status: 415 });
  }
  const raw = await request.text();
  if (raw.length > 2048) return Response.json({ error: "Request too large." }, { status: 413 });
  let input: unknown;
  try { input = JSON.parse(raw); } catch { input = null; }
  const parsed = requestSchema.safeParse(input);
  if (!parsed.success) return Response.json({ error: "Check the distance and load." }, { status: 400 });
  const { from, to, distance, weight } = parsed.data;
  const km = distance ?? roadDistance(from ?? "", to ?? "");
  if (!km) return Response.json({ error: "Choose cities from the list or provide the road distance." }, { status: 422 });
  return Response.json({ currency: "INR", demo: true, km, weight, options: quoteTrucks(km, weight) });
}
