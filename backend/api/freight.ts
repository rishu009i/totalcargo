import { freightSchema } from "../validation/freight";
import { quoteTrucks } from "../../shared/freight";
import { roadDistance } from "../../shared/cities";
export async function estimateFreight(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return Response.json({ error: "Use JSON for a freight estimate." }, { status: 415 });
  }
  const raw = await request.text();
  if (raw.length > 2048) return Response.json({ error: "Request too large." }, { status: 413 });
  let input: unknown;
  try {
    input = JSON.parse(raw);
  } catch {
    input = null;
  }
  const parsed = freightSchema.safeParse(input);
  if (!parsed.success)
    return Response.json({ error: "Check the distance and load." }, { status: 400 });
  const { from, to, distance, weight } = parsed.data;
  const km = distance ?? roadDistance(from ?? "", to ?? "");
  if (!km)
    return Response.json(
      { error: "Choose cities from the list or provide the road distance." },
      { status: 422 },
    );
  return Response.json({
    currency: "INR",
    demo: true,
    km,
    weight,
    options: quoteTrucks(km, weight),
  });
}
