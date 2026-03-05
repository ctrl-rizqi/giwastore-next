import type { ProductKind, ProductVariantInput } from "@/lib/validations/product";

export type ProductFormMode = "create" | "edit";

export type ProductFormVariantValue = {
  key: string;
  sku: string;
  model: string;
  type: string;
  priceInCents: string;
  stock: string;
};

export type ProductFormValue = {
  name: string;
  slug: string;
  description: string;
  productKind: ProductKind;
  isPublished: boolean;
  variants: ProductFormVariantValue[];
};

export type ProductFormInitialValue = {
  name: string;
  slug: string;
  description: string | null;
  productKind: ProductKind;
  isPublished: number;
  variants: ProductVariantInput[];
};

export type ProductFormInitialVariant = ProductFormInitialValue["variants"][number];

export type ProductFormProps = {
  mode: ProductFormMode;
  productId?: number;
  initialValue?: ProductFormInitialValue;
};

export type ProductValidationIssue = {
  path: string;
  message: string;
};

export type ProductApiErrorResponse = {
  message: string;
  issues?: ProductValidationIssue[];
};
