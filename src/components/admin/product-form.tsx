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
import { productInputSchema } from "@/lib/validations/product";
import type {
  ProductApiErrorResponse,
  ProductFormInitialVariant,
  ProductFormProps,
  ProductFormValue,
  ProductFormVariantValue,
  ProductValidationIssue,
} from "@/types/product-form";

type FormFieldErrorMap = Record<string, string>;

function buildVariant(variant?: ProductFormInitialVariant): ProductFormVariantValue {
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

function mapIssuesToFieldErrors(issues: ProductValidationIssue[]): FormFieldErrorMap {
  const nextErrors: FormFieldErrorMap = {};

  for (const issue of issues) {
    if (!issue.path || nextErrors[issue.path]) {
      continue;
    }

    nextErrors[issue.path] = issue.message;
  }

  return nextErrors;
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
  const [fieldErrors, setFieldErrors] = useState<FormFieldErrorMap>({});

  const title = mode === "create" ? "Tambah Produk Baru" : "Edit Produk";
  const submitLabel = mode === "create" ? "Simpan Produk" : "Simpan Perubahan";

  const setFormError = (message: string, issues?: ProductValidationIssue[]) => {
    setErrorMessage(message);
    setFieldErrors(issues ? mapIssuesToFieldErrors(issues) : {});
  };

  const clearFieldError = (path: string) => {
    setFieldErrors((current) => {
      if (!current[path]) {
        return current;
      }

      const next = { ...current };
      delete next[path];
      return next;
    });
  };

  const clearVariantErrors = () => {
    setFieldErrors((current) => {
      const next: FormFieldErrorMap = {};

      for (const [path, message] of Object.entries(current)) {
        if (path.startsWith("variants.")) {
          continue;
        }

        next[path] = message;
      }

      return next;
    });
  };

  const updateVariant = (
    key: string,
    field: keyof Omit<ProductFormVariantValue, "key">,
    value: string,
  ) => {
    clearFieldError("variants");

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
    clearFieldError("variants");
    clearVariantErrors();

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

  const onSubmit: React.FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});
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

    const validationResult = productInputSchema.safeParse(payload);

    if (!validationResult.success) {
      const issues = validationResult.error.issues.map((issue) => ({
        path: issue.path.length ? issue.path.join(".") : "_form",
        message: issue.message,
      }));

      setFormError("Mohon periksa kembali input yang ditandai.", issues);
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch(endpoint, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(validationResult.data),
      });

      const result: ProductApiErrorResponse = await response
        .json()
        .catch(() => ({ message: "Terjadi kesalahan." }));

      if (!response.ok) {
        setFormError(result.message ?? "Gagal menyimpan produk.", result.issues);
        return;
      }

      router.push("/admin/products");
      router.refresh();
    } finally {
      setIsSubmitting(false);
    }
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
                clearFieldError("name");
                clearFieldError("_form");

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
              error={fieldErrors["name"]}
              disabled={isSubmitting}
              required
            />

            <TextInput
              label="Slug"
              placeholder="paket-ui-kit-pro"
              value={form.slug}
              onChange={(event) => {
                const nextSlug = event.currentTarget.value;
                clearFieldError("slug");
                clearFieldError("_form");

                setForm((current) => ({
                  ...current,
                  slug: nextSlug,
                }));
              }}
              error={fieldErrors["slug"]}
              disabled={isSubmitting}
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
                clearFieldError("description");
                clearFieldError("_form");

                setForm((current) => ({
                  ...current,
                  description: nextDescription,
                }));
              }}
              error={fieldErrors["description"]}
              disabled={isSubmitting}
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

                  clearFieldError("productKind");
                  clearFieldError("_form");

                  setForm((current) => ({
                    ...current,
                    productKind: value as ProductFormValue["productKind"],
                  }));
                }}
                error={fieldErrors["productKind"]}
                disabled={isSubmitting}
                required
              />

              <Checkbox
                label="Publish produk"
                checked={form.isPublished}
                onChange={(event) => {
                  const isPublished = event.currentTarget.checked;
                  clearFieldError("isPublished");

                  setForm((current) => ({
                    ...current,
                    isPublished,
                  }));
                }}
                disabled={isSubmitting}
                mt={30}
              />
            </Group>

            <Divider label="Varian Produk" labelPosition="left" />
            {fieldErrors["variants"] ? (
              <Text c="red" size="sm">
                {fieldErrors["variants"]}
              </Text>
            ) : null}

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
                      disabled={isSubmitting || form.variants.length <= 1}>
                      Hapus
                    </Button>
                  </Group>

                  <Group grow>
                    <TextInput
                      label="SKU"
                      value={variant.sku}
                      onChange={(event) => {
                        clearFieldError(`variants.${index}.sku`);
                        clearFieldError("_form");
                        updateVariant(variant.key, "sku", event.currentTarget.value);
                      }}
                      error={fieldErrors[`variants.${index}.sku`]}
                      disabled={isSubmitting}
                      required
                    />
                    <TextInput
                      label="Model"
                      value={variant.model}
                      onChange={(event) => {
                        clearFieldError(`variants.${index}.model`);
                        clearFieldError("_form");
                        updateVariant(variant.key, "model", event.currentTarget.value);
                      }}
                      error={fieldErrors[`variants.${index}.model`]}
                      disabled={isSubmitting}
                      required
                    />
                    <TextInput
                      label="Type"
                      value={variant.type}
                      onChange={(event) => {
                        clearFieldError(`variants.${index}.type`);
                        clearFieldError("_form");
                        updateVariant(variant.key, "type", event.currentTarget.value);
                      }}
                      error={fieldErrors[`variants.${index}.type`]}
                      disabled={isSubmitting}
                      required
                    />
                  </Group>

                  <Group grow>
                    <TextInput
                      label="Price (in cents)"
                      type="number"
                      min={0}
                      value={variant.priceInCents}
                      onChange={(event) => {
                        clearFieldError(`variants.${index}.priceInCents`);
                        clearFieldError("_form");
                        updateVariant(variant.key, "priceInCents", event.currentTarget.value);
                      }}
                      error={fieldErrors[`variants.${index}.priceInCents`]}
                      disabled={isSubmitting}
                      required
                    />
                    <TextInput
                      label="Stock"
                      type="number"
                      min={0}
                      value={variant.stock}
                      onChange={(event) => {
                        clearFieldError(`variants.${index}.stock`);
                        clearFieldError("_form");
                        updateVariant(variant.key, "stock", event.currentTarget.value);
                      }}
                      error={fieldErrors[`variants.${index}.stock`]}
                      disabled={isSubmitting}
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
              onClick={() => {
                clearFieldError("variants");
                clearVariantErrors();
                setForm((current) => ({
                  ...current,
                  variants: [...current.variants, buildVariant()],
                }));
              }}
              disabled={isSubmitting}>
              Tambah Varian
            </Button>

            <Group justify="space-between">
              <Button
                type="button"
                variant="default"
                onClick={() => router.push("/admin/products")}
                disabled={isSubmitting}>
                Batal
              </Button>
              <Button type="submit" loading={isSubmitting} disabled={isSubmitting}>
                {submitLabel}
              </Button>
            </Group>
          </Stack>
        </form>
      </Stack>
    </Card>
  );
}
