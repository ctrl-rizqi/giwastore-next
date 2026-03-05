"use client";

import {
  ActionIcon,
  Box,
  Button,
  Card,
  Container,
  Divider,
  Flex,
  Grid,
  Group,
  Image,
  ScrollArea,
  SimpleGrid,
  Text,
  Title,
  UnstyledButton,
  rem,
} from "@mantine/core";
import {
  IconAdjustmentsHorizontal,
  IconBrandInstagram,
  IconBrandTwitter,
  IconBrandYoutube,
  IconCode,
  IconDeviceMobile,
  IconFileText,
  IconGridDots,
  IconHeart,
  IconLayout,
  IconMenu2,
  IconMovie,
  IconPalette,
  IconSearch,
  IconSpeakerphone,
  IconStarFilled,
  IconUserCircle,
  IconWorld,
} from "@tabler/icons-react";

const categories = [
  { label: "Semua", icon: IconGridDots, active: true },
  { label: "Web Dev", icon: IconCode },
  { label: "UI/UX", icon: IconPalette },
  { label: "Logo", icon: IconPalette },
  { label: "Mobile", icon: IconDeviceMobile },
  { label: "Templates", icon: IconLayout },
  { label: "Marketing", icon: IconSpeakerphone },
  { label: "Video", icon: IconMovie },
  { label: "Content", icon: IconFileText },
  { label: "Software", icon: IconCode },
];

const products = [
  {
    title: "E-Commerce Custom Laravel & Vue",
    rating: "4.9",
    category: "Fullstack Development",
    estimation: "Estimasi 14 hari",
    price: "Rp 2.500.000",
    unit: "/proyek",
    image:
      "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1632&auto=format&fit=crop",
  },
  {
    title: "Mobile App Design Professional",
    rating: "5.0",
    category: "Design • 10 Screens",
    estimation: "Estimasi 7 hari",
    price: "Rp 1.200.000",
    unit: "/paket",
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=1574&auto=format&fit=crop",
  },
  {
    title: "Minimalist Branding Pack",
    rating: "4.8",
    category: "Logo Design • Identity",
    estimation: "Estimasi 3 hari",
    price: "Rp 450.000",
    unit: "/logo",
    image:
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1471&auto=format&fit=crop",
  },
  {
    title: "Abstract 3D Icon Pack",
    rating: "5.0",
    category: "Digital Assets • 50 Icons",
    estimation: "Instant Download",
    price: "Rp 125.000",
    unit: "/lisensi",
    image:
      "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=1470&auto=format&fit=crop",
  },
  {
    title: "Foodie App UI Kit (Figma)",
    rating: "5.0",
    category: "UI Template • Mobile",
    estimation: "Instant Download",
    price: "Rp 250.000",
    unit: "/file",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1681&auto=format&fit=crop",
  },
  {
    title: "Social Media Manager Bulanan",
    rating: "4.9",
    category: "Digital Marketing",
    estimation: "Durasi 30 hari",
    price: "Rp 1.500.000",
    unit: "/bulan",
    image:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1548&auto=format&fit=crop",
  },
  {
    title: "Admin Dashboard Template",
    rating: "4.8",
    category: "HTML/React • Templates",
    estimation: "Instant Download",
    price: "Rp 150.000",
    unit: "/lisensi",
    image:
      "https://images.unsplash.com/photo-1551288049-bbbda536339a?q=80&w=1470&auto=format&fit=crop",
  },
  {
    title: "Ilustrasi Karakter Custom",
    rating: "5.0",
    category: "Design • Illustration",
    estimation: "Estimasi 5 hari",
    price: "Rp 300.000",
    unit: "/karakter",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1528&auto=format&fit=crop",
  },
  {
    title: "SEO Audit Website Lengkap",
    rating: "4.7",
    category: "SEO Services",
    estimation: "Estimasi 4 hari",
    price: "Rp 500.000",
    unit: "/audit",
    image:
      "https://images.unsplash.com/photo-1571721795195-a2ca2d3370a9?q=80&w=1529&auto=format&fit=crop",
  },
  {
    title: "Setup Google Cloud Platform",
    rating: "5.0",
    category: "IT Infrastructure",
    estimation: "Estimasi 2 hari",
    price: "Rp 1.200.000",
    unit: "/setup",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1472&auto=format&fit=crop",
  },
];

export default function Home() {
  return (
    <Box bg="white" className="min-h-screen">
      {/* Navbar */}
      <Box
        component="nav"
        py="md"
        style={{ borderBottom: `${rem(1)} solid #eee` }}>
        <Container size="xl">
          <Group justify="space-between">
            {/* Logo */}
            <Group gap={8}>
              <Box
                bg="red"
                w={24}
                h={24}
                style={{
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyItems: "center",
                }}>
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
                c="red.7"
                style={{ letterSpacing: "-0.5px" }}>
                digimarket
              </Text>
            </Group>

            {/* Search Bar */}
            <Group
              gap={0}
              style={{
                border: `${rem(1)} solid #ddd`,
                borderRadius: rem(30),
                padding: "4px 4px 4px 20px",
                flex: 1,
                maxWidth: rem(600),
              }}
              visibleFrom="md">
              <Box style={{ flex: 1 }}>
                <Text size="xs" fw={700} c="dark">
                  Cari Layanan
                </Text>
              </Box>
              <Divider orientation="vertical" mx="md" h={20} />
              <Box style={{ flex: 1 }}>
                <Text size="xs" fw={700} c="dark">
                  Semua Kategori
                </Text>
              </Box>
              <Divider orientation="vertical" mx="md" h={20} />
              <Box style={{ flex: 1 }}>
                <Text size="xs" fw={700} c="dimmed">
                  Tambahkan Budget
                </Text>
              </Box>
              <ActionIcon color="red" radius="xl" size="lg">
                <IconSearch size={18} />
              </ActionIcon>
            </Group>

            {/* Right Actions */}
            <Group gap="lg">
              <Text
                fw={600}
                size="sm"
                visibleFrom="sm"
                style={{ cursor: "pointer" }}>
                Jadi Seller
              </Text>
              <ActionIcon variant="transparent" color="dark">
                <IconWorld size={20} />
              </ActionIcon>
              <Group
                gap={8}
                px={8}
                py={4}
                style={{
                  border: `${rem(1)} solid #ddd`,
                  borderRadius: rem(30),
                  cursor: "pointer",
                }}>
                <IconMenu2 size={18} />
                <IconUserCircle size={28} stroke={1.5} color="gray" />
              </Group>
            </Group>
          </Group>
        </Container>
      </Box>

      {/* Categories Nav */}
      <Container size="xl" py="lg">
        <Group justify="space-between" wrap="nowrap">
          <ScrollArea style={{ flex: 1 }} type="never">
            <Group wrap="nowrap" gap={30}>
              {categories.map((cat) => (
                <UnstyledButton
                  key={cat.label}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: rem(8),
                    opacity: cat.active ? 1 : 0.6,
                    borderBottom: cat.active ? `${rem(2)} solid black` : "none",
                    paddingBottom: rem(8),
                  }}>
                  <cat.icon size={20} />
                  <Text size="xs" fw={600}>
                    {cat.label}
                  </Text>
                </UnstyledButton>
              ))}
            </Group>
          </ScrollArea>
          <Button
            variant="default"
            radius="md"
            leftSection={<IconAdjustmentsHorizontal size={18} />}
            style={{ border: `${rem(1)} solid #ddd` }}>
            Filter
          </Button>
        </Group>
      </Container>

      {/* Hero Section */}
      <Container size="xl" mb={40}>
        <Box
          p={60}
          style={{
            backgroundImage:
              "linear-gradient(rgba(24, 62, 54, 0.9), rgba(24, 62, 54, 0.9)), url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1470&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderRadius: rem(24),
            color: "white",
          }}>
          <Box className="h-75">
            <Title order={1} fz={48} fw={800} mb="xs">
              Temukan Bakat Digital Terbaik.
            </Title>
            <Text fz="lg" mb={30} opacity={0.9}>
              Hemat hingga 50% untuk proyek UI/UX pertama Anda.
            </Text>
            <Button color="white" c="dark" radius="md" size="lg" fw={700}>
              Jelajahi Sekarang
            </Button>
          </Box>
        </Box>
      </Container>

      {/* Product Grid */}
      <Container size="xl" mb={80}>
        <SimpleGrid
          cols={{ base: 1, sm: 2, md: 3, lg: 5 }}
          spacing="xl"
          verticalSpacing={40}>
          {products.map((product, index) => (
            <Box key={index} style={{ cursor: "pointer" }}>
              <Card p={0} radius="lg" mb="sm" pos="relative">
                <Image
                  src={product.image}
                  height={200}
                  alt={product.title}
                  fallbackSrc="https://placehold.co/600x400?text=No+Image"
                />
                <ActionIcon
                  pos="absolute"
                  top={12}
                  right={12}
                  variant="transparent"
                  color="white"
                  style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))" }}>
                  <IconHeart size={24} />
                </ActionIcon>
              </Card>
              <Group justify="space-between" mb={4} wrap="nowrap">
                <Text fw={700} size="md" lineClamp={1} style={{ flex: 1 }}>
                  {product.title}
                </Text>
                <Group gap={4} wrap="nowrap">
                  <IconStarFilled size={14} color="black" />
                  <Text fw={600} size="sm">
                    {product.rating}
                  </Text>
                </Group>
              </Group>
              <Text size="xs" c="dimmed" mb={2}>
                {product.category}
              </Text>
              <Text size="xs" c="dimmed" mb={8}>
                {product.estimation}
              </Text>
              <Group gap={4} align="baseline">
                <Text fw={800} size="md">
                  {product.price}
                </Text>
                <Text size="xs" c="dimmed">
                  {product.unit}
                </Text>
              </Group>
            </Box>
          ))}
        </SimpleGrid>
      </Container>

      {/* Footer */}
      <Box py={80} bg="white" style={{ borderTop: `${rem(1)} solid #eee` }}>
        <Container size="xl">
          <Grid gutter={50}>
            <Grid.Col span={{ base: 12, md: 3 }}>
              <Text fw={700} mb="xl">
                Dukungan
              </Text>
              <Flex direction="column" gap="md">
                <Text size="sm" c="dark">
                  Pusat Bantuan
                </Text>
                <Text size="sm" c="dark">
                  Anti-Diskriminasi
                </Text>
                <Text size="sm" c="dark">
                  Bantuan Disabilitas
                </Text>
                <Text size="sm" c="dark">
                  Opsi Pembatalan
                </Text>
              </Flex>
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 3 }}>
              <Text fw={700} mb="xl">
                Hosting
              </Text>
              <Flex direction="column" gap="md">
                <Text size="sm" c="dark">
                  Buka Toko Digital
                </Text>
                <Text size="sm" c="dark">
                  DigiMarket Pro
                </Text>
                <Text size="sm" c="dark">
                  Sumber Daya Seller
                </Text>
                <Text size="sm" c="dark">
                  Forum Komunitas
                </Text>
              </Flex>
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 3 }}>
              <Text fw={700} mb="xl">
                DigiMarket
              </Text>
              <Flex direction="column" gap="md">
                <Text size="sm" c="dark">
                  Newsroom
                </Text>
                <Text size="sm" c="dark">
                  Fitur Baru
                </Text>
                <Text size="sm" c="dark">
                  Karier
                </Text>
                <Text size="sm" c="dark">
                  Investor
                </Text>
              </Flex>
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 3 }}>
              <Text fw={700} mb="xl">
                Media Sosial
              </Text>
              <Group gap="xl">
                <IconWorld size={24} />
                <IconBrandTwitter size={24} />
                <IconBrandInstagram size={24} />
                <IconBrandYoutube size={24} />
              </Group>
            </Grid.Col>
          </Grid>

          <Divider my={40} />

          <Group justify="space-between">
            <Group gap="lg">
              <Text size="xs" c="dimmed">
                © 2024 DigiMarket, Inc.
              </Text>
              <Text size="xs" c="dimmed" style={{ cursor: "pointer" }}>
                Privasi
              </Text>
              <Text size="xs" c="dimmed" style={{ cursor: "pointer" }}>
                Ketentuan
              </Text>
              <Text size="xs" c="dimmed" style={{ cursor: "pointer" }}>
                Peta Situs
              </Text>
            </Group>
            <Group gap="xl">
              <Group gap={8} style={{ cursor: "pointer" }}>
                <IconWorld size={16} />
                <Text size="xs" fw={700}>
                  Bahasa Indonesia (ID)
                </Text>
              </Group>
              <Text size="xs" fw={700} style={{ cursor: "pointer" }}>
                Rp IDR
              </Text>
            </Group>
          </Group>
        </Container>
      </Box>
    </Box>
  );
}
