"use client";

import { useState } from "react";
import {
  Alert,
  Button,
  Card,
  Checkbox,
  Divider,
  Group,
  Select,
  Stack,
  Text,
  TextInput,
  Textarea,
  Title,
} from "@mantine/core";
import { IconAlertCircle, IconPlus, IconTrash } from "@tabler/icons-react";
import { useRouter } from "next/navigation";

type ProductKind = "digital" | "physical";

type VariantFormValue = {
  key: string;
  sku: string;
  model: string;
  type: string;
  priceInCents: string;
  stock: string;
};

type ProductFormValue = {
  name: string;
  slug: string;
  description: string;
  productKind: ProductKind;
  isPublished: boolean;
  variants: VariantFormValue[];
};

type InitialVariant = {
  sku: string;
  model: string;
  type: string;
  priceInCents: number;
  stock: number;
};

type ProductFormProps = {
  mode: "create" | "edit";
  productId?: number;
  initialValue?: {
    name: string;
    slug: string;
    description: string | null;
    productKind: ProductKind;
    isPublished: number;
    variants: InitialVariant[];
  };
};

function buildVariant(variant?: InitialVariant): VariantFormValue {
  return {
    key: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    sku: variant?.sku ?? "",
    model: variant?.model ?? "",
    type: variant?.type ?? "",
    priceInCents: String(variant?.priceInCents ?? 0),
    stock: String(variant?.stock ?? 0),
  };
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function ProductForm({
  mode,
  productId,
  initialValue,
}: ProductFormProps) {
  const router = useRouter();

  const [form, setForm] = useState<ProductFormValue>({
    name: initialValue?.name ?? "",
    slug: initialValue?.slug ?? "",
    description: initialValue?.description ?? "",
    productKind: initialValue?.productKind ?? "digital",
    isPublished: initialValue ? initialValue.isPublished === 1 : false,
    variants: initialValue?.variants.length
      ? initialValue.variants.map((variant) => buildVariant(variant))
      : [buildVariant()],
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const title = mode === "create" ? "Tambah Produk Baru" : "Edit Produk";
  const submitLabel = mode === "create" ? "Simpan Produk" : "Simpan Perubahan";

  const updateVariant = (
    key: string,
    field: keyof Omit<VariantFormValue, "key">,
    value: string,
  ) => {
    setForm((current) => ({
      ...current,
      variants: current.variants.map((variant) =>
        variant.key === key
          ? {
              ...variant,
              [field]: value,
            }
          : variant,
      ),
    }));
  };

  const removeVariant = (key: string) => {
    setForm((current) => {
      if (current.variants.length <= 1) {
        return current;
      }

      return {
        ...current,
        variants: current.variants.filter((variant) => variant.key !== key),
      };
    });
  };

  const onSubmit: React.SubmitEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    const endpoint =
      mode === "create"
        ? "/api/admin/products"
        : `/api/admin/products/${productId}`;
    const method = mode === "create" ? "POST" : "PATCH";

    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim(),
      description: form.description.trim() || undefined,
      productKind: form.productKind,
      isPublished: form.isPublished,
      variants: form.variants.map((variant) => ({
        sku: variant.sku.trim(),
        model: variant.model.trim(),
        type: variant.type.trim(),
        priceInCents: Number(variant.priceInCents),
        stock: Number(variant.stock),
      })),
    };

    const response = await fetch(endpoint, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = await response
      .json()
      .catch(() => ({ message: "Terjadi kesalahan." }));

    setIsSubmitting(false);

    if (!response.ok) {
      setErrorMessage(result.message ?? "Gagal menyimpan produk.");
      return;
    }

    router.push("/admin/products");
    router.refresh();
  };

  return (
    <Card radius="lg" withBorder>
      <Stack>
        <div>
          <Title order={3}>{title}</Title>
          <Text c="dimmed" size="sm" mt={4}>
            Lengkapi data produk dan minimal satu varian.
          </Text>
        </div>

        {errorMessage ? (
          <Alert color="red" icon={<IconAlertCircle size={16} />}>
            {errorMessage}
          </Alert>
        ) : null}

        <form onSubmit={onSubmit}>
          <Stack>
            <TextInput
              label="Nama Produk"
              placeholder="Contoh: Paket UI Kit Pro"
              value={form.name}
              onChange={(event) => {
                const nextName = event.currentTarget.value;

                setForm((current) => ({
                  ...current,
                  name: nextName,
                }));
              }}
              onBlur={() => {
                if (!form.slug.trim() && form.name.trim()) {
                  setForm((current) => ({
                    ...current,
                    slug: slugify(current.name),
                  }));
                }
              }}
              required
            />

            <TextInput
              label="Slug"
              placeholder="paket-ui-kit-pro"
              value={form.slug}
              onChange={(event) => {
                const nextSlug = event.currentTarget.value;

                setForm((current) => ({
                  ...current,
                  slug: nextSlug,
                }));
              }}
              required
            />

            <Textarea
              label="Deskripsi"
              placeholder="Deskripsi produk"
              autosize
              minRows={4}
              value={form.description}
              onChange={(event) => {
                const nextDescription = event.currentTarget.value;

                setForm((current) => ({
                  ...current,
                  description: nextDescription,
                }));
              }}
            />

            <Group grow align="start">
              <Select
                label="Jenis Produk"
                data={[
                  { label: "Digital", value: "digital" },
                  { label: "Physical", value: "physical" },
                ]}
                value={form.productKind}
                onChange={(value) => {
                  if (!value) {
                    return;
                  }

                  setForm((current) => ({
                    ...current,
                    productKind: value as ProductKind,
                  }));
                }}
                required
              />

              <Checkbox
                label="Publish produk"
                checked={form.isPublished}
                onChange={(event) => {
                  const isPublished = event.currentTarget.checked;

                  setForm((current) => ({
                    ...current,
                    isPublished,
                  }));
                }}
                mt={30}
              />
            </Group>

            <Divider label="Varian Produk" labelPosition="left" />

            {form.variants.map((variant, index) => (
              <Card key={variant.key} withBorder radius="md" p="md">
                <Stack>
                  <Group justify="space-between">
                    <Text fw={600}>Varian #{index + 1}</Text>
                    <Button
                      type="button"
                      size="xs"
                      color="red"
                      variant="light"
                      leftSection={<IconTrash size={14} />}
                      onClick={() => removeVariant(variant.key)}
                      disabled={form.variants.length <= 1}>
                      Hapus
                    </Button>
                  </Group>

                  <Group grow>
                    <TextInput
                      label="SKU"
                      value={variant.sku}
                      onChange={(event) =>
                        updateVariant(
                          variant.key,
                          "sku",
                          event.currentTarget.value,
                        )
                      }
                      required
                    />
                    <TextInput
                      label="Model"
                      value={variant.model}
                      onChange={(event) =>
                        updateVariant(
                          variant.key,
                          "model",
                          event.currentTarget.value,
                        )
                      }
                      required
                    />
                    <TextInput
                      label="Type"
                      value={variant.type}
                      onChange={(event) =>
                        updateVariant(
                          variant.key,
                          "type",
                          event.currentTarget.value,
                        )
                      }
                      required
                    />
                  </Group>

                  <Group grow>
                    <TextInput
                      label="Price (in cents)"
                      type="number"
                      min={0}
                      value={variant.priceInCents}
                      onChange={(event) =>
                        updateVariant(
                          variant.key,
                          "priceInCents",
                          event.currentTarget.value,
                        )
                      }
                      required
                    />
                    <TextInput
                      label="Stock"
                      type="number"
                      min={0}
                      value={variant.stock}
                      onChange={(event) =>
                        updateVariant(
                          variant.key,
                          "stock",
                          event.currentTarget.value,
                        )
                      }
                      required
                    />
                  </Group>
                </Stack>
              </Card>
            ))}

            <Button
              type="button"
              variant="light"
              leftSection={<IconPlus size={16} />}
              onClick={() =>
                setForm((current) => ({
                  ...current,
                  variants: [...current.variants, buildVariant()],
                }))
              }>
              Tambah Varian
            </Button>

            <Group justify="space-between">
              <Button
                type="button"
                variant="default"
                onClick={() => router.push("/admin/products")}>
                Batal
              </Button>
              <Button type="submit" loading={isSubmitting}>
                {submitLabel}
              </Button>
            </Group>
          </Stack>
        </form>
      </Stack>
    </Card>
  );
}
