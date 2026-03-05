import { z } from "zod";

export const productVariantInputSchema = z.object({
  sku: z.string().min(3).max(80),
  model: z.string().min(1).max(80),
  type: z.string().min(1).max(80),
  priceInCents: z.number().int().nonnegative(),
  stock: z.number().int().nonnegative(),
});

export const productInputSchema = z.object({
  name: z.string().min(3).max(200),
  slug: z.string().min(3).max(180),
  description: z.string().max(10000).optional(),
  productKind: z.enum(["digital", "physical"]),
  isPublished: z.boolean().default(false),
  variants: z.array(productVariantInputSchema).min(1),
});

export type ProductInput = z.infer<typeof productInputSchema>;
