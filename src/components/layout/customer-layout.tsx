"use client";

import {
  AppShell,
  Burger,
  Group,
  NavLink,
  Stack,
  Text,
  Avatar,
  Indicator,
  Box,
  rem,
  Container,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  IconUser,
  IconReceipt,
  IconCreditCard,
  IconShield,
  IconMapPin,
  IconLogout,
  IconBell,
} from "@tabler/icons-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navData = [
  { icon: IconUser, label: "Profil Saya", href: "/profile" },
  { icon: IconReceipt, label: "Pesanan Saya", href: "/profile/orders" },
  { icon: IconCreditCard, label: "Metode Pembayaran", href: "/profile/payment" },
  { icon: IconShield, label: "Keamanan", href: "/profile/security" },
  { icon: IconMapPin, label: "Alamat", href: "/profile/address" },
];

export function CustomerLayout({ children }: { children: React.ReactNode }) {
  const [opened, { toggle }] = useDisclosure();
  const pathname = usePathname();

  return (
    <AppShell
      header={{ height: 80 }}
      navbar={{
        width: 300,
        breakpoint: "sm",
        collapsed: { mobile: !opened },
      }}
      padding="xl"
      styles={{
        main: {
          backgroundColor: "#FFFFFF",
        },
      }}
    >
      <AppShell.Header withBorder={false}>
        <Container size="xl" h="100%">
          <Group h="100%" justify="space-between">
            <Group gap={8}>
              <Box
                bg="#E11D48"
                w={24}
                h={24}
                style={{
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyItems: "center",
                }}
              >
                <Box
                  w={12}
                  h={12}
                  bg="white"
                  m="auto"
                  style={{ borderRadius: "2px" }}
                />
              </Box>
              <Text
                fw={700}
                fz="xl"
                c="#E11D48"
                style={{ letterSpacing: "-0.5px" }}
              >
                digimarket
              </Text>
            </Group>

            <Group gap="xl">
              <Indicator color="red" size={8} offset={2}>
                <IconBell size={24} stroke={1.5} color="#4B5563" />
              </Indicator>
              <Avatar
                radius="xl"
                size="md"
                src={null}
                color="teal"
              />
              <Burger
                opened={opened}
                onClick={toggle}
                hiddenFrom="sm"
                size="sm"
              />
            </Group>
          </Group>
        </Container>
      </AppShell.Header>

      <AppShell.Navbar p="xl" withBorder={false} bg="transparent">
        <Stack gap="xs" style={{ flex: 1 }}>
          {navData.map((item) => (
            <NavLink
              key={item.label}
              component={Link}
              href={item.href}
              label={item.label}
              leftSection={<item.icon size={22} stroke={1.5} />}
              active={pathname === item.href}
              styles={{
                root: {
                  borderRadius: rem(8),
                  padding: "12px 16px",
                  fontWeight: 500,
                  color: pathname === item.href ? "#111827" : "#6B7280",
                  backgroundColor: pathname === item.href ? "#F3F4F6" : "transparent",
                  borderLeft: pathname === item.href ? "3px solid #111827" : "none",
                },
                label: {
                  fontSize: rem(16),
                },
              }}
              variant="filled"
            />
          ))}
        </Stack>

        <Box pt="xl" style={{ borderTop: "1px solid #F3F4F6" }}>
          <NavLink
            label="Keluar"
            leftSection={<IconLogout size={22} stroke={1.5} />}
            styles={{
              root: {
                borderRadius: rem(8),
                padding: "12px 16px",
                fontWeight: 500,
                color: "#6B7280",
              },
              label: {
                fontSize: rem(16),
              },
            }}
          />
        </Box>
      </AppShell.Navbar>

      <AppShell.Main>
        <Container size="lg">
          {children}
        </Container>
      </AppShell.Main>
    </AppShell>
  );
}
