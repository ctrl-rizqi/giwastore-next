"use client";

import { useState } from "react";
import {
  Alert,
  Button,
  Card,
  Container,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const onSubmit: React.FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);
    const callbackUrl = new URLSearchParams(window.location.search).get("callbackUrl") ?? "/profile";

    const result = await signIn("credentials", {
      email,
      password,
      callbackUrl,
      redirect: false,
    });

    setIsSubmitting(false);

    if (result?.error) {
      setErrorMessage("Email atau password tidak valid.");
      return;
    }

    router.push(result?.url ?? callbackUrl);
    router.refresh();
  };

  return (
    <Container size={420} py={72}>
      <Card withBorder shadow="sm" radius="md" p="xl">
        <Stack>
          <div>
            <Title order={2}>Masuk ke Giwastore</Title>
            <Text c="dimmed" size="sm" mt={4}>
              Gunakan akun hasil seeder admin/customer.
            </Text>
          </div>

          {errorMessage ? <Alert color="red">{errorMessage}</Alert> : null}

          <form onSubmit={onSubmit}>
            <Stack>
              <TextInput
                label="Email"
                placeholder="admin@giwastore.local"
                value={email}
                onChange={(event) => setEmail(event.currentTarget.value)}
                required
                type="email"
              />

              <PasswordInput
                label="Password"
                placeholder="Masukkan password"
                value={password}
                onChange={(event) => setPassword(event.currentTarget.value)}
                required
              />

              <Button type="submit" loading={isSubmitting} fullWidth>
                Masuk
              </Button>
            </Stack>
          </form>
        </Stack>
      </Card>
    </Container>
  );
}
