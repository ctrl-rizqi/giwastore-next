import { eq } from "drizzle-orm";
import { Container, Stack, Text, Title } from "@mantine/core";
import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/product-form";
import { AdminLayout } from "@/components/layout/admin-layout";
import { db } from "@/lib/db";
import { products, productVariants } from "@/lib/db/schema";

type PageProps = {
  params: Promise<{ productId: string }>;
};

export default async function EditAdminProductPage({ params }: PageProps) {
  const { productId: rawProductId } = await params;
  const productId = Number(rawProductId);

  if (!Number.isInteger(productId) || productId <= 0) {
    notFound();
  }

  const [product] = await db
    .select()
    .from(products)
    .where(eq(products.id, productId))
    .limit(1);

  if (!product) {
    notFound();
  }

  const variants = await db
    .select({
      sku: productVariants.sku,
      model: productVariants.model,
      type: productVariants.type,
      priceInCents: productVariants.priceInCents,
      stock: productVariants.stock,
    })
    .from(productVariants)
    .where(eq(productVariants.productId, productId));

  const productKind = product.productKind === "physical" ? "physical" : "digital";

  return (
    <AdminLayout>
      <Container size="lg" px={0}>
        <Stack gap="lg">
          <div>
            <Title order={2}>Edit Produk</Title>
            <Text c="dimmed" size="sm" mt={4}>
              Perbarui detail produk dan variannya.
            </Text>
          </div>

          <ProductForm
            mode="edit"
            productId={productId}
            initialValue={{
              name: product.name,
              slug: product.slug,
              description: product.description,
              productKind,
              isPublished: product.isPublished,
              variants,
            }}
          />
        </Stack>
      </Container>
    </AdminLayout>
  );
}
