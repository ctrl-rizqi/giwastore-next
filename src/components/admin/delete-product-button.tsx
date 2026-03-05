"use client";

import { useState } from "react";
import { Alert, Button, Stack } from "@mantine/core";
import { IconAlertCircle, IconTrash } from "@tabler/icons-react";
import { useRouter } from "next/navigation";

type DeleteProductButtonProps = {
  productId: number;
  productName: string;
};

export function DeleteProductButton({ productId, productName }: DeleteProductButtonProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const onDelete = async () => {
    const confirmed = window.confirm(`Hapus produk "${productName}"? Tindakan ini tidak bisa dibatalkan.`);

    if (!confirmed) {
      return;
    }

    setErrorMessage(null);
    setIsDeleting(true);

    const response = await fetch(`/api/admin/products/${productId}`, {
      method: "DELETE",
    });

    const result = await response.json().catch(() => ({ message: "Terjadi kesalahan." }));

    setIsDeleting(false);

    if (!response.ok) {
      setErrorMessage(result.message ?? "Gagal menghapus produk.");
      return;
    }

    router.refresh();
  };

  return (
    <Stack gap={6}>
      <Button
        size="xs"
        color="red"
        variant="light"
        leftSection={<IconTrash size={14} />}
        onClick={onDelete}
        loading={isDeleting}
      >
        Hapus
      </Button>

      {errorMessage ? (
        <Alert color="red" icon={<IconAlertCircle size={14} />} p={8}>
          {errorMessage}
        </Alert>
      ) : null}
    </Stack>
  );
}
