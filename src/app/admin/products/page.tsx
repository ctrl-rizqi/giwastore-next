import { desc, inArray } from "drizzle-orm";
import {
  Badge,
  Button,
  Card,
  Group,
  Stack,
  Table,
  TableTbody,
  TableTd,
  TableTh,
  TableThead,
  TableTr,
  Text,
  Title,
} from "@mantine/core";
import Link from "next/link";
import { AdminLayout } from "@/components/layout/admin-layout";
import { DeleteProductButton } from "@/components/admin/delete-product-button";
import { db } from "@/lib/db";
import { products, productVariants } from "@/lib/db/schema";

export default async function AdminProductsPage() {
  const productRows = await db
    .select()
    .from(products)
    .orderBy(desc(products.updatedAt));

  const productIds = productRows.map((product) => product.id);
  const variantRows = productIds.length
    ? await db
        .select({
          productId: productVariants.productId,
          priceInCents: productVariants.priceInCents,
        })
        .from(productVariants)
        .where(inArray(productVariants.productId, productIds))
    : [];

  const variantMap = new Map<
    number,
    { count: number; minPriceInCents: number }
  >();

  for (const variant of variantRows) {
    const current = variantMap.get(variant.productId);

    if (!current) {
      variantMap.set(variant.productId, {
        count: 1,
        minPriceInCents: variant.priceInCents,
      });
      continue;
    }

    variantMap.set(variant.productId, {
      count: current.count + 1,
      minPriceInCents: Math.min(current.minPriceInCents, variant.priceInCents),
    });
  }

  return (
    <AdminLayout>
      <Stack gap="xl">
        <Group justify="space-between">
          <div>
            <Title order={2}>Products</Title>
            <Text c="dimmed" size="sm" mt={4}>
              Kelola daftar produk dan variannya.
            </Text>
          </div>

          <Link href="/admin/products/new" style={{ textDecoration: "none" }}>
            <Button component="span">Tambah Produk</Button>
          </Link>
        </Group>

        <Card withBorder radius="lg" p={0} style={{ overflow: "hidden" }}>
          <Table verticalSpacing="md" horizontalSpacing="lg">
            <TableThead bg="#F9FAFB">
              <TableTr>
                <TableTh>Nama</TableTh>
                <TableTh>Slug</TableTh>
                <TableTh>Kind</TableTh>
                <TableTh>Status</TableTh>
                <TableTh>Varian</TableTh>
                <TableTh>Harga Mulai</TableTh>
                <TableTh>Aksi</TableTh>
              </TableTr>
            </TableThead>

            <TableTbody>
              {productRows.length ? (
                productRows.map((product) => {
                  const variantInfo = variantMap.get(product.id);

                  return (
                    <TableTr key={product.id}>
                      <TableTd>
                        <Text fw={600}>{product.name}</Text>
                      </TableTd>
                      <TableTd>
                        <Text size="sm" c="dimmed">
                          {product.slug}
                        </Text>
                      </TableTd>
                      <TableTd>
                        <Badge variant="light">{product.productKind}</Badge>
                      </TableTd>
                      <TableTd>
                        <Badge
                          color={product.isPublished ? "green" : "gray"}
                          variant="light">
                          {product.isPublished ? "published" : "draft"}
                        </Badge>
                      </TableTd>
                      <TableTd>{variantInfo?.count ?? 0}</TableTd>
                      <TableTd>
                        {typeof variantInfo?.minPriceInCents === "number"
                          ? `Rp ${(variantInfo.minPriceInCents / 100).toLocaleString("id-ID")}`
                          : "-"}
                      </TableTd>
                      <TableTd>
                        <Group gap="xs" align="start">
                          <Link
                            href={`/admin/products/${product.id}/edit`}
                            style={{ textDecoration: "none" }}>
                            <Button component="span" size="xs" variant="light">
                              Edit
                            </Button>
                          </Link>
                          <DeleteProductButton
                            productId={product.id}
                            productName={product.name}
                          />
                        </Group>
                      </TableTd>
                    </TableTr>
                  );
                })
              ) : (
                <TableTr>
                  <TableTd colSpan={7}>
                    <Text c="dimmed" ta="center" py="md">
                      Belum ada produk. Klik Tambah Produk untuk memulai.
                    </Text>
                  </TableTd>
                </TableTr>
              )}
            </TableTbody>
          </Table>
        </Card>
      </Stack>
    </AdminLayout>
  );
}
