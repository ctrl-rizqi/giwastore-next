import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { products, productVariants } from "@/lib/db/schema";
import { productInputSchema } from "@/lib/validations/product";

function unauthorizedResponse() {
  return NextResponse.json({ message: "Akses ditolak." }, { status: 403 });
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
        errors: parsed.error.flatten(),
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
    return NextResponse.json(
      {
        message: dbErrorMessage(error),
      },
      { status: 400 },
    );
  }
}
