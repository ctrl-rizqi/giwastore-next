import { z } from "zod";

export const productVariantInputSchema = z.object({
  sku: z
    .string()
    .trim()
    .min(3, "SKU minimal 3 karakter.")
    .max(80, "SKU maksimal 80 karakter."),
  model: z
    .string()
    .trim()
    .min(1, "Model wajib diisi.")
    .max(80, "Model maksimal 80 karakter."),
  type: z
    .string()
    .trim()
    .min(1, "Tipe varian wajib diisi.")
    .max(80, "Tipe varian maksimal 80 karakter."),
  priceInCents: z
    .number()
    .int("Harga harus berupa angka bulat.")
    .nonnegative("Harga tidak boleh minus."),
  stock: z
    .number()
    .int("Stok harus berupa angka bulat.")
    .nonnegative("Stok tidak boleh minus."),
});

export const productInputSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Nama produk minimal 3 karakter.")
    .max(200, "Nama produk maksimal 200 karakter."),
  slug: z
    .string()
    .trim()
    .min(3, "Slug minimal 3 karakter.")
    .max(180, "Slug maksimal 180 karakter."),
  description: z
    .string()
    .trim()
    .max(10000, "Deskripsi maksimal 10000 karakter.")
    .optional(),
  productKind: z.enum(["digital", "physical"]),
  isPublished: z.boolean().default(false),
  variants: z
    .array(productVariantInputSchema)
    .min(1, "Minimal satu varian produk wajib diisi."),
});

export type ProductInput = z.infer<typeof productInputSchema>;
export type ProductVariantInput = z.infer<typeof productVariantInputSchema>;
export type ProductKind = ProductInput["productKind"];
