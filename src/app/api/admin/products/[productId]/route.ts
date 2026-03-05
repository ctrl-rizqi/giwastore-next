import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { products, productVariants } from "@/lib/db/schema";
import { productInputSchema } from "@/lib/validations/product";

type RouteContext = {
  params: Promise<{ productId: string }>;
};

function unauthorizedResponse() {
  return NextResponse.json({ message: "Akses ditolak." }, { status: 403 });
}

function parseProductId(value: string): number | null {
  const id = Number(value);

  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }

  return id;
}

function dbErrorMessage(error: unknown): string {
  if (typeof error !== "object" || error === null) {
    return "Terjadi kesalahan saat menyimpan produk.";
  }

  const dbError = error as { code?: string };

  if (dbError.code === "23505") {
    return "Slug atau SKU sudah digunakan.";
  }

  return "Terjadi kesalahan saat menyimpan produk.";
}

export async function PATCH(request: Request, context: RouteContext) {
  const session = await getServerSession(authOptions);

  if (session?.user.role !== "admin") {
    return unauthorizedResponse();
  }

  const { productId: rawProductId } = await context.params;
  const productId = parseProductId(rawProductId);

  if (!productId) {
    return NextResponse.json({ message: "ID produk tidak valid." }, { status: 400 });
  }

  const payload = await request.json().catch(() => null);
  const parsed = productInputSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      {
        message: "Input produk tidak valid.",
        errors: parsed.error.flatten(),
      },
      { status: 400 },
    );
  }

  const { variants, ...productData } = parsed.data;

  try {
    const updated = await db.transaction(async (tx) => {
      const [existingProduct] = await tx
        .select({ id: products.id })
        .from(products)
        .where(eq(products.id, productId))
        .limit(1);

      if (!existingProduct) {
        return null;
      }

      const [updatedProduct] = await tx
        .update(products)
        .set({
          ...productData,
          description: productData.description?.trim() ? productData.description : null,
          isPublished: productData.isPublished ? 1 : 0,
          updatedAt: new Date(),
        })
        .where(eq(products.id, productId))
        .returning({ id: products.id, name: products.name });

      await tx.delete(productVariants).where(eq(productVariants.productId, productId));

      await tx.insert(productVariants).values(
        variants.map((variant) => ({
          productId,
          sku: variant.sku,
          model: variant.model,
          type: variant.type,
          priceInCents: variant.priceInCents,
          stock: variant.stock,
        })),
      );

      return updatedProduct;
    });

    if (!updated) {
      return NextResponse.json({ message: "Produk tidak ditemukan." }, { status: 404 });
    }

    return NextResponse.json({
      message: "Produk berhasil diperbarui.",
      product: updated,
    });
  } catch (error) {
    return NextResponse.json(
      {
        message: dbErrorMessage(error),
      },
      { status: 400 },
    );
  }
}

export async function DELETE(_: Request, context: RouteContext) {
  const session = await getServerSession(authOptions);

  if (session?.user.role !== "admin") {
    return unauthorizedResponse();
  }

  const { productId: rawProductId } = await context.params;
  const productId = parseProductId(rawProductId);

  if (!productId) {
    return NextResponse.json({ message: "ID produk tidak valid." }, { status: 400 });
  }

  const [deleted] = await db
    .delete(products)
    .where(eq(products.id, productId))
    .returning({ id: products.id });

  if (!deleted) {
    return NextResponse.json({ message: "Produk tidak ditemukan." }, { status: 404 });
  }

  return NextResponse.json({ message: "Produk berhasil dihapus." });
}
