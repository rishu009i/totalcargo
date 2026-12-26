import { z } from "zod";
import { indiaDate } from "../../shared/dates";
import { services } from "../../shared/services";
import { vehicles } from "../../shared/freight";
const text = (max = 100) => z.string().trim().min(1).max(max);
const contact = z.object({
  name: text(),
  email: z.string().trim().email().max(200),
  phone: z
    .string()
    .trim()
    .max(20)
    .refine((s) => /^(?:\+?91)?[6-9][0-9]{9}$/.test(s.replace(/[\s()-]/g, ""))),
});
const message = contact.extend({
  kind: z.enum(["Contact", "Enquiry"]),
  subject: text(120),
  message: text(1800),
  preferred: z.enum(["Phone", "WhatsApp", "Email"]),
});
const quote = contact
  .extend({
    kind: z.literal("Quote"),
    company: z.string().max(150),
    service: text().refine((s) => services.some((v) => v.title === s)),
    from: text(),
    to: text(),
    date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .refine((s) => s >= indiaDate() && !isNaN(Date.parse(s))),
    time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
    vehicle: text().refine((s) => vehicles.some((v) => v.name === s)),
    weight: z.coerce.number().min(0.01).max(3000),
    count: z.coerce.number().int().min(1).max(100),
    goods: text(300),
    distance: z.coerce.number().min(0).max(10000).optional(),
  })
  .refine((q) => q.weight <= q.count * (vehicles.find((v) => v.name === q.vehicle)?.capacity ?? 0))
  .refine((q) => Date.parse(q.date + "T" + q.time + ":00+05:30") > Date.now());
export const requestSchema = z.union([message, quote]);
