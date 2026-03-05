import { Badge, Card, Container, Group, Stack, Text, Title } from "@mantine/core";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { authOptions } from "@/lib/auth";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <Container size={560} py={72}>
      <Card withBorder shadow="sm" radius="md" p="xl">
        <Stack>
          <Group justify="space-between" align="start">
            <div>
              <Title order={2}>Profil Login</Title>
              <Text c="dimmed" size="sm" mt={4}>
                Session aktif dari NextAuth (JWT strategy).
              </Text>
            </div>
            <Badge color={session.user.role === "admin" ? "red" : "blue"}>
              {session.user.role}
            </Badge>
          </Group>

          <Stack gap={4}>
            <Text size="sm">
              <strong>ID:</strong> {session.user.id}
            </Text>
            <Text size="sm">
              <strong>Nama:</strong> {session.user.name ?? "-"}
            </Text>
            <Text size="sm">
              <strong>Email:</strong> {session.user.email}
            </Text>
          </Stack>

          <Group justify="space-between">
            <Link href="/">Kembali ke Beranda</Link>
            <SignOutButton />
          </Group>
        </Stack>
      </Card>
    </Container>
  );
}
