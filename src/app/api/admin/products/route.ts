import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { products, productVariants } from "@/lib/db/schema";
import { productInputSchema } from "@/lib/validations/product";
import type { ProductValidationIssue } from "@/types/product-form";

function unauthorizedResponse() {
  return NextResponse.json({ message: "Akses ditolak." }, { status: 403 });
}

function mapValidationIssues(
  issues: Array<{ path: Array<PropertyKey>; message: string }>,
): ProductValidationIssue[] {
  return issues.map((issue) => ({
    path: issue.path.length ? issue.path.map(String).join(".") : "_form",
    message: issue.message,
  }));
}

function dbErrorResponse(error: unknown): {
  message: string;
  issues?: ProductValidationIssue[];
} {
  if (typeof error !== "object" || error === null) {
    return { message: "Terjadi kesalahan saat menyimpan produk." };
  }

  const dbError = error as { code?: string; detail?: string };

  if (dbError.code === "23505") {
    if (dbError.detail?.includes("(slug)")) {
      return {
        message: "Slug sudah digunakan. Gunakan slug lain.",
        issues: [{ path: "slug", message: "Slug sudah digunakan." }],
      };
    }

    if (dbError.detail?.includes("(sku)")) {
      return {
        message: "SKU sudah digunakan. Ubah SKU varian.",
        issues: [{ path: "variants", message: "Ada SKU varian yang sudah digunakan." }],
      };
    }

    return { message: "Slug atau SKU sudah digunakan." };
  }

  return { message: "Terjadi kesalahan saat menyimpan produk." };
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (session?.user.role !== "admin") {
    return unauthorizedResponse();
  }

  const payload = await request.json().catch(() => null);
  const parsed = productInputSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      {
        message: "Input produk tidak valid.",
        issues: mapValidationIssues(parsed.error.issues),
      },
      { status: 400 },
    );
  }

  const { variants, ...productData } = parsed.data;

  try {
    const createdProduct = await db.transaction(async (tx) => {
      const [newProduct] = await tx
        .insert(products)
        .values({
          ...productData,
          description: productData.description?.trim() ? productData.description : null,
          isPublished: productData.isPublished ? 1 : 0,
        })
        .returning({ id: products.id, name: products.name });

      await tx.insert(productVariants).values(
        variants.map((variant) => ({
          productId: newProduct.id,
          sku: variant.sku,
          model: variant.model,
          type: variant.type,
          priceInCents: variant.priceInCents,
          stock: variant.stock,
        })),
      );

      return newProduct;
    });

    return NextResponse.json({
      message: "Produk berhasil dibuat.",
      product: createdProduct,
    });
  } catch (error) {
    const errorResponse = dbErrorResponse(error);

    return NextResponse.json(
      {
        ...errorResponse,
      },
      { status: 400 },
    );
  }
}
