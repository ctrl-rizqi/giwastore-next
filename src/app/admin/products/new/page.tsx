import { Container, Stack, Text, Title } from "@mantine/core";
import { ProductForm } from "@/components/admin/product-form";
import { AdminLayout } from "@/components/layout/admin-layout";

export default function NewAdminProductPage() {
  return (
    <AdminLayout>
      <Container size="lg" px={0}>
        <Stack gap="lg">
          <div>
            <Title order={2}>Tambah Produk</Title>
            <Text c="dimmed" size="sm" mt={4}>
              Buat produk baru beserta minimal satu varian.
            </Text>
          </div>

          <ProductForm mode="create" />
        </Stack>
      </Container>
    </AdminLayout>
  );
}
