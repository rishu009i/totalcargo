import { z } from "zod";
const city = z.string().trim().min(1).max(100);
export const freightSchema = z
  .object({
    from: city.optional(),
    to: city.optional(),
    distance: z.number().min(1).max(10000).optional(),
    weight: z.number().min(0.01).max(3000).default(1),
  })
  .strict();
