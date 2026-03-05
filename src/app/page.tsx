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
  Modal,
  Stack,
  ThemeIcon,
  rem,
  TextInput,
  Badge,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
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
  IconLogin,
  IconUserPlus,
  IconUser,
  IconLayoutDashboard,
} from "@tabler/icons-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

// --- Data ---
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
];

// --- Sub-components ---

function Logo() {
  return (
    <Group gap={8} style={{ textDecoration: "none" }}>
      <Box
        bg="red"
        w={24}
        h={24}
        style={{
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
        <Box w={12} h={12} bg="white" style={{ borderRadius: "2px" }} />
      </Box>
      <Text fw={700} fz="xl" c="red.7" style={{ letterSpacing: "-0.5px" }}>
        digimarket
      </Text>
    </Group>
  );
}

function AccountModal({
  opened,
  onClose,
}: {
  opened: boolean;
  onClose: () => void;
}) {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={<Text fw={700}>Menu Akun</Text>}
      centered
      radius="md"
      padding="lg">
      <Stack gap="xs">
        <UnstyledButton
          component={Link}
          href="/login"
          p="md"
          style={{
            borderRadius: rem(8),
            transition: "background-color 0.2s ease",
          }}
          className="hover:bg-gray-50">
          <Group gap="md">
            <ThemeIcon color="red" variant="light" radius="md" size="lg">
              <IconLogin size={20} stroke={1.5} />
            </ThemeIcon>
            <div>
              <Text fw={600} size="sm">
                Masuk
              </Text>
              <Text size="xs" c="dimmed">
                Masuk ke akun Anda
              </Text>
            </div>
          </Group>
        </UnstyledButton>

        <UnstyledButton
          component={Link}
          href="/register"
          p="md"
          style={{
            borderRadius: rem(8),
            transition: "background-color 0.2s ease",
          }}
          className="hover:bg-gray-50">
          <Group gap="md">
            <ThemeIcon color="blue" variant="light" radius="md" size="lg">
              <IconUserPlus size={20} stroke={1.5} />
            </ThemeIcon>
            <div>
              <Text fw={600} size="sm">
                Daftar
              </Text>
              <Text size="xs" c="dimmed">
                Buat akun baru
              </Text>
            </div>
          </Group>
        </UnstyledButton>

        <Divider my="xs" label="Akses Cepat" labelPosition="center" />

        <UnstyledButton
          component={Link}
          href="/profile"
          p="md"
          style={{
            borderRadius: rem(8),
            transition: "background-color 0.2s ease",
          }}
          className="hover:bg-gray-50">
          <Group gap="md">
            <ThemeIcon color="gray" variant="light" radius="md" size="lg">
              <IconUser size={20} stroke={1.5} />
            </ThemeIcon>
            <Text fw={500} size="sm">
              Profil Saya
            </Text>
          </Group>
        </UnstyledButton>

        <UnstyledButton
          component={Link}
          href="/admin/dashboard"
          p="md"
          style={{
            borderRadius: rem(8),
            transition: "background-color 0.2s ease",
          }}
          className="hover:bg-gray-50">
          <Group gap="md">
            <ThemeIcon color="teal" variant="light" radius="md" size="lg">
              <IconLayoutDashboard size={20} stroke={1.5} />
            </ThemeIcon>
            <Text fw={500} size="sm">
              Admin Dashboard
            </Text>
          </Group>
        </UnstyledButton>
      </Stack>
    </Modal>
  );
}

function SearchModal({
  opened,
  onClose,
}: {
  opened: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (val?: string) => {
    const finalQuery = val || query;
    if (finalQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(finalQuery)}`);
      onClose();
    }
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      withCloseButton={false}
      size="lg"
      radius="md"
      padding={0}
      styles={{
        content: { overflow: "hidden" },
      }}>
      <Box p="md" bg="gray.0">
        <Group gap="xs">
          <IconSearch size={20} color="gray" />
          <TextInput
            placeholder="Cari layanan digital (misal: Web Development)"
            variant="unstyled"
            size="md"
            style={{ flex: 1 }}
            value={query}
            onChange={(e) => setQuery(e.currentTarget.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            autoFocus
          />
          <Button color="red" radius="xl" onClick={() => handleSearch()}>
            Cari
          </Button>
        </Group>
      </Box>
      <Box p="lg">
        <Text
          size="xs"
          fw={700}
          c="dimmed"
          mb="md"
          style={{ letterSpacing: rem(1) }}>
          PENCARIAN POPULER
        </Text>
        <Group gap="xs">
          {[
            "Web Development",
            "UI/UX Design",
            "Logo Design",
            "Mobile App",
            "SEO",
          ].map((item) => (
            <Badge
              key={item}
              variant="light"
              color="gray"
              size="lg"
              radius="sm"
              style={{ cursor: "pointer" }}
              onClick={() => handleSearch(item)}>
              {item}
            </Badge>
          ))}
        </Group>
      </Box>
    </Modal>
  );
}

export default function Home() {
  const [modalOpened, { open: openModal, close: closeModal }] =
    useDisclosure(false);
  const [searchOpened, { open: openSearch, close: closeSearch }] =
    useDisclosure(false);

  return (
    <Box bg="white" className="min-h-screen">
      <AccountModal opened={modalOpened} onClose={closeModal} />
      <SearchModal opened={searchOpened} onClose={closeSearch} />

      {/* Navbar */}
      <Box
        component="nav"
        py="md"
        pos="sticky"
        top={0}
        bg="white"
        style={{ borderBottom: `${rem(1)} solid #eee`, zIndex: 100 }}>
        <Container size="xl">
          <Group justify="space-between">
            <Logo />

            {/* Search Bar */}
            <Group
              onClick={openSearch}
              gap={0}
              style={{
                border: `${rem(1)} solid #ddd`,
                borderRadius: rem(30),
                padding: "4px 4px 4px 20px",
                flex: 1,
                maxWidth: rem(600),
                cursor: "pointer",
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
                  Budget
                </Text>
              </Box>
              <ActionIcon color="red" radius="xl" size="lg">
                <IconSearch size={18} />
              </ActionIcon>
            </Group>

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

              {/* Profile Section */}
              <Group
                onClick={openModal}
                gap={8}
                px={8}
                py={4}
                style={{
                  border: `${rem(1)} solid #ddd`,
                  borderRadius: rem(30),
                  cursor: "pointer",
                  transition: "box-shadow 0.2s ease",
                }}
                className="hover:shadow-sm">
                <IconMenu2 size={18} />
                <IconUserCircle size={28} stroke={1.5} color="gray" />
              </Group>
            </Group>
          </Group>
        </Container>
      </Box>

      {/* Categories Nav */}
      <Box
        py="lg"
        bg="white"
        pos="sticky"
        top={rem(72)}
        style={{ borderBottom: `${rem(1)} solid #f1f3f5`, zIndex: 90 }}>
        <Container size="xl">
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
                      borderBottom: cat.active
                        ? `${rem(2)} solid black`
                        : "none",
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
      </Box>

      <Container size="xl" py="xl">
        {/* Hero */}
        <Box
          p={{ base: 30, md: 60 }}
          mb={40}
          style={{
            backgroundImage:
              "linear-gradient(rgba(24, 62, 54, 0.9), rgba(24, 62, 54, 0.9)), url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1470&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderRadius: rem(24),
            color: "white",
          }}>
          <Box style={{ maxWidth: rem(600) }}>
            <Title order={1} fz={{ base: 32, md: 48 }} fw={800} mb="xs">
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

        {/* Products */}
        <SimpleGrid
          cols={{ base: 1, sm: 2, md: 3, lg: 5 }}
          spacing="xl"
          verticalSpacing={40}
          mb={80}>
          {products.map((product, index) => (
            <Box key={index} style={{ cursor: "pointer" }}>
              <Card
                p={0}
                radius="lg"
                mb="sm"
                pos="relative"
                style={{ overflow: "hidden" }}>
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
            {[
              {
                title: "Dukungan",
                links: [
                  "Pusat Bantuan",
                  "Anti-Diskriminasi",
                  "Bantuan Disabilitas",
                  "Opsi Pembatalan",
                ],
              },
              {
                title: "Hosting",
                links: [
                  "Buka Toko Digital",
                  "DigiMarket Pro",
                  "Sumber Daya Seller",
                  "Forum Komunitas",
                ],
              },
              {
                title: "DigiMarket",
                links: ["Newsroom", "Fitur Baru", "Karier", "Investor"],
              },
            ].map((section) => (
              <Grid.Col key={section.title} span={{ base: 12, md: 3 }}>
                <Text fw={700} mb="xl">
                  {section.title}
                </Text>
                <Stack gap="md">
                  {section.links.map((link) => (
                    <Text
                      key={link}
                      size="sm"
                      c="dark"
                      style={{ cursor: "pointer" }}
                      className="hover:underline">
                      {link}
                    </Text>
                  ))}
                </Stack>
              </Grid.Col>
            ))}
            <Grid.Col span={{ base: 12, md: 3 }}>
              <Text fw={700} mb="xl">
                Media Sosial
              </Text>
              <Group gap="xl">
                <IconWorld size={24} style={{ cursor: "pointer" }} />
                <IconBrandTwitter size={24} style={{ cursor: "pointer" }} />
                <IconBrandInstagram size={24} style={{ cursor: "pointer" }} />
                <IconBrandYoutube size={24} style={{ cursor: "pointer" }} />
              </Group>
            </Grid.Col>
          </Grid>
          <Divider my={40} />
          <Group justify="space-between">
            <Group gap="lg">
              <Text size="xs" c="dimmed">
                © 2024 DigiMarket, Inc.
              </Text>
              {["Privasi", "Ketentuan", "Peta Situs"].map((link) => (
                <Text
                  key={link}
                  size="xs"
                  c="dimmed"
                  style={{ cursor: "pointer" }}
                  className="hover:underline">
                  {link}
                </Text>
              ))}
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
