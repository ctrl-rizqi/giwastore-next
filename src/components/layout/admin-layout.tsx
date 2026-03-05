"use client";

import {
  AppShell,
  Burger,
  Group,
  NavLink,
  Stack,
  Text,
  TextInput,
  Avatar,
  Indicator,
  Box,
  rem,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  IconDashboard,
  IconShoppingBag,
  IconBriefcase,
  IconUsers,
  IconChartBar,
  IconSettings,
  IconLogout,
  IconSearch,
  IconBell,
} from "@tabler/icons-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navData = [
  { icon: IconDashboard, label: "Dashboard", href: "/admin/dashboard" },
  { icon: IconShoppingBag, label: "Products", href: "/admin/products" },
  { icon: IconBriefcase, label: "Services", href: "/admin/services" },
  { icon: IconUsers, label: "Customers", href: "/admin/customers" },
  { icon: IconChartBar, label: "Analytics", href: "/admin/analytics" },
  { icon: IconSettings, label: "Settings", href: "/admin/settings" },
];

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [opened, { toggle }] = useDisclosure();
  const pathname = usePathname();

  return (
    <AppShell
      header={{ height: 80 }}
      navbar={{
        width: 280,
        breakpoint: "sm",
        collapsed: { mobile: !opened },
      }}
      padding="xl"
      styles={{
        main: {
          backgroundColor: "#F9FAFB",
        },
      }}
    >
      <AppShell.Header withBorder={false} px="xl">
        <Group h="100%" justify="space-between">
          <Text size="xl" fw={700}>
            Admin Panel
          </Text>

          <Group gap="xl">
            <TextInput
              placeholder="Search orders, services..."
              leftSection={<IconSearch size={16} stroke={1.5} />}
              radius="xl"
              size="md"
              w={400}
              styles={{
                input: {
                  backgroundColor: "#F9FAFB",
                  border: "none",
                },
              }}
            />
            <Indicator color="red" size={8} offset={2}>
              <IconBell size={24} stroke={1.5} color="#4B5563" />
            </Indicator>
            <Group gap="xs">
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
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="xl" withBorder={false}>
        <AppShell.Section mb="xl">
          <Group px="md" mb="xl">
            <Box style={{ color: "#E11D48" }}>
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
              </svg>
            </Box>
            <Text fw={700} size="xl" style={{ color: "#E11D48" }}>
              digimarket
            </Text>
          </Group>
        </AppShell.Section>

        <AppShell.Section grow>
          <Stack gap="xs">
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
                    color: pathname === item.href ? "#E11D48" : "#6B7280",
                    backgroundColor: "transparent",
                  },
                  label: {
                    fontSize: rem(16),
                  },
                }}
                variant="subtle"
                color="red"
              />
            ))}
          </Stack>
        </AppShell.Section>

        <AppShell.Section>
          <NavLink
            label="Log Out"
            leftSection={<IconLogout size={22} stroke={1.5} />}
            styles={{
              root: {
                borderRadius: rem(8),
                padding: "12px 16px",
                fontWeight: 500,
                marginTop: rem(40),
              },
              label: {
                fontSize: rem(16),
              },
            }}
          />
        </AppShell.Section>
      </AppShell.Navbar>

      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  );
}
