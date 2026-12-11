import { z } from "zod";

const Time = z.string().regex(/^([01][0-9]|2[0-3]):[0-5][0-9]$/);

export const VendorSchema = z
  .strictObject({
    id: z.uuid(),
    name: z.string().min(1),
    kind: z.string().min(1),
    market_id: z.uuid(),
    phone: z.string().regex(/^6[0-9]{8}$/),
    opensAt: Time,
    closesAt: Time,
  })
  .refine((v) => v.opensAt < v.closesAt, {
    message: "vendor must open before closing",
    path: ["closesAt"],
  });

export type VendorRecord = z.infer<typeof VendorSchema>;
