import { z } from "zod";

export const allIdentityDocumentApiSchema = z.object({
  id: z.number(),
  name: z.string(),
  abbreviation: z.string(),
  country: z.string(),
  length: z.number(),
  isNumeric: z.boolean(),
  isActive: z.boolean(),
});

export type AllIdentityDocumentApi = z.infer<typeof allIdentityDocumentApiSchema>;