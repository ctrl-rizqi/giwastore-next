"use client";

import {
  Grid,
  Card,
  Text,
  Group,
  Stack,
  Table,
  Badge,
  Button,
  Anchor,
  Box,
  ThemeIcon,
  rem,
} from "@mantine/core";
import {
  IconCalendar,
  IconCode,
  IconPalette,
} from "@tabler/icons-react";
import { AdminLayout } from "@/components/layout/admin-layout";

const stats = [
  {
    title: "TOTAL SALES",
    value: "Rp 84.2M",
    change: "+12%",
    color: "green",
  },
  {
    title: "ACTIVE PROJECTS",
    value: "24",
    badge: "On track",
    badgeColor: "red",
  },
  {
    title: "NEW ORDERS",
    value: "156",
    change: "+5%",
    color: "green",
  },
  {
    title: "REVENUE",
    value: "Rp 12.4M",
    badge: "Monthly",
    badgeColor: "gray",
  },
];

const orders = [
  {
    id: 1,
    name: "E-Commerce Custom Laravel",
    buyer: "Alex Graham",
    status: "Completed",
    price: "Rp 2.500.000",
    icon: IconCode,
    iconColor: "teal",
  },
  {
    id: 2,
    name: "Mobile App Design Pro",
    buyer: "Sophie Martin",
    status: "In Progress",
    price: "Rp 1.200.000",
    icon: IconPalette,
    iconColor: "cyan",
  },
  {
    id: 3,
    name: "Minimalist Branding Pack",
    buyer: "Tom Cruise",
    status: "Pending",
    price: "Rp 450.000",
    icon: IconPalette,
    iconColor: "orange",
  },
  {
    id: 4,
    name: "Abstract 3D Icon Pack",
    buyer: "Sarah Connor",
    status: "Completed",
    price: "Rp 125.000",
    icon: IconCode,
    iconColor: "teal",
  },
];

const deadlines = [
  {
    title: "UI Kit Delivery",
    due: "Due in 5 hours",
    priority: "URGENT",
    icon: IconCalendar,
    iconColor: "red",
  },
  {
    title: "API Integration Phase 2",
    due: "Tomorrow, 10:00 AM",
    icon: IconCode,
    iconColor: "blue",
  },
  {
    title: "Brand Guidelines v1",
    due: "Oct 24, 2024",
    icon: IconPalette,
    iconColor: "violet",
  },
];

export default function DashboardPage() {
  return (
    <AdminLayout>
      <Stack gap="xl">
        {/* Overview Section */}
        <Box>
          <Text fw={700} size="xl" mb="lg">
            Overview
          </Text>
          <Grid gutter="md">
            {stats.map((stat, index) => (
              <Grid.Col key={index} span={{ base: 12, sm: 6, md: 3 }}>
                <Card padding="xl" radius="lg" withBorder={false}>
                  <Stack gap="xs">
                    <Text size="xs" fw={700} color="dimmed">
                      {stat.title}
                    </Text>
                    <Group align="flex-end" gap="xs">
                      <Text size="xl" fw={700} style={{ fontSize: rem(28) }}>
                        {stat.value}
                      </Text>
                      {stat.change && (
                        <Text size="xs" fw={700} c={stat.color} mb={4}>
                          {stat.change}
                        </Text>
                      )}
                      {stat.badge && (
                        <Badge
                          color={stat.badgeColor}
                          variant="light"
                          radius="sm"
                          size="sm"
                          mb={6}
                        >
                          {stat.badge}
                        </Badge>
                      )}
                    </Group>
                  </Stack>
                </Card>
              </Grid.Col>
            ))}
          </Grid>
        </Box>

        <Grid gutter="xl">
          {/* Recent Orders Table */}
          <Grid.Col span={{ base: 12, lg: 8 }}>
            <Group justify="space-between" mb="lg">
              <Text fw={700} size="xl">
                Recent Orders
              </Text>
              <Anchor component="button" size="sm" color="red" fw={500}>
                View all
              </Anchor>
            </Group>
            <Card padding={0} radius="lg" withBorder={false} style={{ overflow: "hidden" }}>
              <Table verticalSpacing="md" horizontalSpacing="xl">
                <Table.Thead bg="#F9FAFB">
                  <Table.Tr>
                    <Table.Th style={{ border: "none" }}>
                      <Text size="xs" fw={700} c="dimmed">
                        SERVICE NAME
                      </Text>
                    </Table.Th>
                    <Table.Th style={{ border: "none" }}>
                      <Text size="xs" fw={700} c="dimmed">
                        BUYER
                      </Text>
                    </Table.Th>
                    <Table.Th style={{ border: "none" }}>
                      <Text size="xs" fw={700} c="dimmed">
                        STATUS
                      </Text>
                    </Table.Th>
                    <Table.Th style={{ border: "none" }}>
                      <Text size="xs" fw={700} c="dimmed">
                        PRICE
                      </Text>
                    </Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {orders.map((order) => (
                    <Table.Tr key={order.id}>
                      <Table.Td>
                        <Group gap="sm">
                          <ThemeIcon
                            size={40}
                            radius="md"
                            variant="light"
                            color={order.iconColor}
                          >
                            <order.icon size={20} stroke={1.5} />
                          </ThemeIcon>
                          <Text fw={500} size="sm">
                            {order.name}
                          </Text>
                        </Group>
                      </Table.Td>
                      <Table.Td>
                        <Text size="sm">{order.buyer}</Text>
                      </Table.Td>
                      <Table.Td>
                        <Badge
                          variant="light"
                          color={
                            order.status === "Completed"
                              ? "green"
                              : order.status === "In Progress"
                              ? "blue"
                              : "orange"
                          }
                          radius="xl"
                        >
                          {order.status}
                        </Badge>
                      </Table.Td>
                      <Table.Td>
                        <Text fw={700} size="sm">
                          {order.price}
                        </Text>
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Card>
          </Grid.Col>

          {/* Right Column: Deadlines and Pro Card */}
          <Grid.Col span={{ base: 12, lg: 4 }}>
            <Stack gap="xl">
              <Box>
                <Text fw={700} size="xl" mb="lg">
                  Upcoming Deadlines
                </Text>
                <Stack gap="md">
                  {deadlines.map((deadline, index) => (
                    <Card key={index} padding="md" radius="lg" withBorder={false}>
                      <Group gap="md">
                        <ThemeIcon
                          size={40}
                          radius="xl"
                          variant="light"
                          color={deadline.iconColor}
                        >
                          <deadline.icon size={20} stroke={1.5} />
                        </ThemeIcon>
                        <Stack gap={0} style={{ flex: 1 }}>
                          <Group justify="space-between" align="center">
                            <Text fw={600} size="sm">
                              {deadline.title}
                            </Text>
                            {deadline.priority && (
                              <Text size="10px" fw={700} color="red">
                                {deadline.priority}
                              </Text>
                            )}
                          </Group>
                          <Text size="xs" color="dimmed">
                            {deadline.due}
                          </Text>
                        </Stack>
                      </Group>
                    </Card>
                  ))}
                </Stack>
              </Box>

              {/* Go Pro Card */}
              <Card
                padding="xl"
                radius="lg"
                withBorder={false}
                bg="#111827"
                style={{ color: "white" }}
              >
                <Stack gap="md">
                  <Text fw={700} size="lg">
                    Need more space?
                  </Text>
                  <Text size="sm" color="gray.5">
                    Upgrade to DigiMarket Pro for unlimited projects and
                    advanced insights.
                  </Text>
                  <Button
                    fullWidth
                    radius="md"
                    size="md"
                    bg="#E11D48"
                    styles={{
                      root: {
                        transition: "transform 0.2s",
                        "&:active": {
                          transform: "scale(0.98)",
                        },
                      },
                    }}
                  >
                    Go Pro
                  </Button>
                </Stack>
              </Card>
            </Stack>
          </Grid.Col>
        </Grid>
      </Stack>
    </AdminLayout>
  );
}
