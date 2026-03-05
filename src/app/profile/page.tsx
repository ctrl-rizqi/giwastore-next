"use client";

import {
  Text,
  Group,
  Stack,
  Table,
  Badge,
  Button,
  Anchor,
  Box,
  Avatar,
  ActionIcon,
  Checkbox,
  Title,
  Divider,
} from "@mantine/core";
import { IconPencil } from "@tabler/icons-react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { CustomerLayout } from "@/components/layout/customer-layout";

const lastTransactions = [
  {
    id: "#DM-92831",
    date: "12 Okt 2023",
    status: "Selesai",
    price: "Rp 450.000",
    statusColor: "green",
  },
  {
    id: "#DM-91022",
    date: "05 Okt 2023",
    status: "Dibatalkan",
    price: "Rp 1.250.000",
    statusColor: "gray",
  },
  {
    id: "#DM-88912",
    date: "28 Sep 2023",
    status: "Selesai",
    price: "Rp 850.000",
    statusColor: "green",
  },
];

export default function ProfilePage() {
  const { data: session } = useSession();
  const userName = session?.user?.name ?? "User";
  const userEmail = session?.user?.email ?? "-";
  const userRole = session?.user?.role ?? "customer";

  return (
    <CustomerLayout>
      <Stack gap={40}>
        {/* Profile Header */}
        <Group justify="space-between" align="center">
          <Group gap="xl">
            <Box pos="relative">
              <Avatar
                size={120}
                radius={120}
                src={null}
                color="teal"
                styles={{
                  root: {
                    border: "4px solid white",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                  },
                }}
              />
              <ActionIcon
                size="md"
                radius="xl"
                variant="white"
                pos="absolute"
                bottom={5}
                right={5}
                style={{
                  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                  border: "1px solid #E5E7EB",
                }}
              >
                <IconPencil size={14} color="#111827" />
              </ActionIcon>
            </Box>
            <Stack gap={0}>
              <Title order={2} fw={700} style={{ color: "#111827" }}>
                {userName}
              </Title>
              <Text c="dimmed" size="lg">
                {userEmail}
              </Text>
            </Stack>
          </Group>
          <Button
            variant="outline"
            color="dark"
            radius="md"
            px="xl"
            styles={{
              root: {
                border: "1px solid #E5E7EB",
                fontWeight: 600,
              },
            }}
          >
            Edit Profil
          </Button>
        </Group>

        <Group gap="sm">
          <Badge color={userRole === "admin" ? "red" : "blue"}>{userRole}</Badge>
          {userRole === "admin" ? (
            <Anchor component={Link} href="/admin/dashboard" fw={600}>
              Buka Dashboard Admin
            </Anchor>
          ) : null}
        </Group>

        <Divider color="#F3F4F6" />

        {/* Histori Transaksi Section */}
        <Box>
          <Group justify="space-between" mb="xl">
            <Title order={3} size="h4" fw={700}>
              Histori Transaksi Terakhir
            </Title>
            <Anchor component="button" size="sm" underline="always" fw={600} color="dark">
              Lihat Semua
            </Anchor>
          </Group>

          <Table verticalSpacing="lg">
            <Table.Thead>
              <Table.Tr>
                <Table.Th c="dimmed" fw={600} fz="xs" style={{ border: "none" }}>
                  ORDER ID
                </Table.Th>
                <Table.Th c="dimmed" fw={600} fz="xs" style={{ border: "none" }}>
                  TANGGAL
                </Table.Th>
                <Table.Th c="dimmed" fw={600} fz="xs" style={{ border: "none" }}>
                  STATUS
                </Table.Th>
                <Table.Th
                  c="dimmed"
                  fw={600}
                  fz="xs"
                  style={{ border: "none", textAlign: "right" }}
                >
                  TOTAL HARGA
                </Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {lastTransactions.map((tx) => (
                <Table.Tr key={tx.id}>
                  <Table.Td fw={600}>{tx.id}</Table.Td>
                  <Table.Td c="dimmed">{tx.date}</Table.Td>
                  <Table.Td>
                    <Badge
                      variant="light"
                      color={tx.statusColor}
                      radius="xl"
                      size="sm"
                    >
                      {tx.status}
                    </Badge>
                  </Table.Td>
                  <Table.Td fw={700} style={{ textAlign: "right" }}>
                    {tx.price}
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Box>

        {/* Pengaturan Akun Section */}
        <Stack gap="xl" mt="xl">
          <Title order={3} size="h4" fw={700}>
            Pengaturan Akun
          </Title>

          {/* Kata Sandi */}
          <Box>
            <Group justify="space-between" mb={4}>
              <Text fw={600} size="md">
                Kata Sandi
              </Text>
              <Anchor component="button" size="sm" underline="always" fw={600} color="dark">
                Ubah Kata Sandi
              </Anchor>
            </Group>
            <Text c="dimmed" size="sm">
              Terakhir diubah 3 bulan yang lalu
            </Text>
          </Box>

          {/* Notifikasi */}
          <Stack gap="md">
            <Box mb="xs">
              <Text fw={600} size="md" mb={4}>
                Notifikasi
              </Text>
              <Text c="dimmed" size="sm">
                Atur bagaimana kami menghubungi Anda terkait pesanan dan promo
              </Text>
            </Box>
            <Checkbox
              defaultChecked
              label={<Text fw={500}>Email Marketing & Promo</Text>}
              color="red"
            />
            <Checkbox
              defaultChecked
              label={<Text fw={500}>Update Status Pesanan via WhatsApp</Text>}
              color="red"
            />
          </Stack>

          {/* Data Pribadi */}
          <Box>
            <Group justify="space-between" mb={4}>
              <Text fw={600} size="md">
                Data Pribadi
              </Text>
              <Anchor component="button" size="sm" underline="always" fw={600} color="dark">
                Kelola
              </Anchor>
            </Group>
            <Text c="dimmed" size="sm">
              Kelola informasi data pribadi dan visibilitas profil
            </Text>
          </Box>
        </Stack>
      </Stack>
    </CustomerLayout>
  );
}
