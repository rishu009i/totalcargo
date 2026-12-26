import { getDb } from "@/db";
import { requests } from "@/db/schema";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { indiaDate, services, vehicles } from "../../catalog";

export const dynamic = 'force-dynamic';
const text = (max=100) => z.string().trim().min(1).max(max);
const contact = z.object({
  name:text(), email:z.string().trim().email().max(200),
  phone:z.string().trim().max(20).refine(s=>/^(?:\+?91)?[6-9][0-9]{9}$/.test(s.replace(/[\s()-]/g,'')))
});
const message=contact.extend({
  kind:z.enum(["Contact","Enquiry"]),
  subject:text(120), message:text(1800),
  preferred:z.enum(["Phone","WhatsApp","Email"])
});
const quote=contact.extend({
  kind:z.literal("Quote"),
  company:z.string().max(150),
  service:text().refine(s=>services.some(v=>v.title===s)),
  from:text(), to:text(),
  date:z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(s=>s>=indiaDate() && !isNaN(Date.parse(s))),
  time:z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
  vehicle:text().refine(s=>vehicles.some(v=>v.name===s)),
  weight:z.coerce.number().min(0.01).max(3000),
  count:z.coerce.number().int().min(1).max(100),
  goods:text(300), distance:z.coerce.number().min(0).max(10000).optional()
}).refine(q=>q.weight <= q.count*(vehicles.find(v=>v.name===q.vehicle)?.capacity ?? 0))
  .refine(q=>Date.parse(q.date+"T"+q.time+":00+05:30")>Date.now());
const bodySchema=z.union([message,quote]);
function json(data:object,status=200){
  return Response.json(data,{status,headers:{"Cache-Control":"no-store"}});
}
export async function POST(request: Request) {
  if(!request.headers.get("content-type")?.startsWith("application/json") || Number(request.headers.get("content-length"))>20000)
    return json({error:"Invalid request."},400);
  const body = bodySchema.safeParse(await request.json().catch(()=>null));
  if(!body.success) return json({error:"Please check the contact and shipment details and try again."},400);
  const reference="TC"+crypto.randomUUID().replaceAll("-","").slice(0,12).toUpperCase();
  const kind=body.data.kind;
  const result={reference, kind, createdAt:Date.now(), status:kind==="Quote"?"Quote requested":"Message received"};
  try {
    await getDb().insert(requests).values({...result,details:JSON.stringify(body.data)});
    return json(result,201);
  } catch {
    return json({error:"We could not save your request. Please try again."},503);
  }
}

export async function GET(request:Request) {
  const reference=(new URL(request.url).searchParams.get("ref")||"").toUpperCase();
  if(!/^TC[A-F0-9]{12}$/.test(reference))return json({error:"Reference not found."},404);
  try{
    // The reference permits a status check only. Never return personal or address data.
    const row=await getDb().select({reference:requests.reference,kind:requests.kind,createdAt:requests.createdAt,status:requests.status})
      .from(requests).where(eq(requests.reference,reference)).get();
    return row ? json(row) : json({error:"Reference not found."},404);
  }catch{return json({error:"Tracking is temporarily unavailable. Please retry."},503);}
}

