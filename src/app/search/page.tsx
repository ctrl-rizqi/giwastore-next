"use client";

import {
  ActionIcon,
  Box,
  Button,
  Card,
  Container,
  Divider,
  Grid,
  Group,
  Image,
  ScrollArea,
  SimpleGrid,
  Text,
  Title,
  UnstyledButton,
  rem,
  TextInput,
  Checkbox,
  Stack,
  RangeSlider,
  Radio,
  Badge,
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
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

const categories = [
  { label: "Web Dev", icon: IconCode, active: true },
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
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1632&auto=format&fit=crop",
  },
  {
    title: "Mobile App Design Professional",
    rating: "5.0",
    category: "Design • 10 Screens",
    estimation: "Estimasi 7 hari",
    price: "Rp 1.200.000",
    unit: "/paket",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=1574&auto=format&fit=crop",
  },
  {
    title: "Minimalist Branding Pack",
    rating: "4.8",
    category: "Logo Design • Identity",
    estimation: "Estimasi 3 hari",
    price: "Rp 450.000",
    unit: "/logo",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1471&auto=format&fit=crop",
  },
  {
    title: "Admin Dashboard Template",
    rating: "4.8",
    category: "HTML/React • Templates",
    estimation: "Instant Download",
    price: "Rp 150.000",
    unit: "/lisensi",
    image: "https://images.unsplash.com/photo-1551288049-bbbda536339a?q=80&w=1470&auto=format&fit=crop",
  },
  {
    title: "Abstract 3D Icon Pack",
    rating: "5.0",
    category: "Digital Assets • 50 Icons",
    estimation: "Instant Download",
    price: "Rp 125.000",
    unit: "/lisensi",
    image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=1470&auto=format&fit=crop",
  },
  {
    title: "Setup Google Cloud Platform",
    rating: "5.0",
    category: "IT Infrastructure",
    estimation: "Estimasi 2 hari",
    price: "Rp 1.200.000",
    unit: "/setup",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1472&auto=format&fit=crop",
  },
];

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "Web Development";

  return (
    <Box bg="white" className="min-h-screen">
      {/* Header */}
      <Box
        component="nav"
        py="md"
        pos="sticky"
        top={0}
        bg="white"
        style={{ borderBottom: `${rem(1)} solid #eee`, zIndex: 100 }}
      >
        <Container size="xl">
          <Group justify="space-between">
            <Link href="/" style={{ textDecoration: "none" }}>
              <Group gap={8}>
              <Box bg="red" w={24} h={24} style={{ borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Box w={12} h={12} bg="white" style={{ borderRadius: "2px" }} />
              </Box>
              <Text fw={700} fz="xl" c="red.7" visibleFrom="xs">digimarket</Text>
              </Group>
            </Link>

            <Group
              gap={0}
              style={{
                border: `${rem(1)} solid #ddd`,
                borderRadius: rem(30),
                padding: "4px 4px 4px 20px",
                flex: 1,
                maxWidth: rem(600),
              }}
            >
              <Box style={{ flex: 1 }}><Text size="xs" fw={700}>{query}</Text></Box>
              <Divider orientation="vertical" mx="md" h={20} />
              <Box style={{ flex: 1 }}><Text size="xs" fw={700}>Seluruh Dunia</Text></Box>
              <Divider orientation="vertical" mx="md" h={20} />
              <Box style={{ flex: 1 }}><Text size="xs" fw={700} c="dimmed">Pilih Budget</Text></Box>
              <ActionIcon color="red" radius="xl" size="lg">
                <IconSearch size={18} />
              </ActionIcon>
            </Group>

            <Group gap="lg">
              <Text fw={600} size="sm" visibleFrom="sm">Jadi Seller</Text>
              <ActionIcon variant="transparent" color="dark"><IconWorld size={20} /></ActionIcon>
              <Group gap={8} px={8} py={4} style={{ border: `${rem(1)} solid #ddd`, borderRadius: rem(30) }}>
                <IconMenu2 size={18} />
                <IconUserCircle size={28} stroke={1.5} color="gray" />
              </Group>
            </Group>
          </Group>
        </Container>
      </Box>

      {/* Categories */}
      <Box py="sm" bg="white" style={{ borderBottom: `${rem(1)} solid #eee` }}>
        <Container size="xl">
          <Group justify="space-between" wrap="nowrap">
            <ScrollArea style={{ flex: 1 }} type="never">
              <Group wrap="nowrap" gap={30}>
                {categories.map((cat) => (
                  <UnstyledButton
                    key={cat.label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: rem(8),
                      opacity: cat.active ? 1 : 0.6,
                      borderBottom: cat.active ? `${rem(2)} solid black` : "none",
                      paddingBottom: rem(8),
                    }}
                  >
                    <cat.icon size={16} />
                    <Text size="xs" fw={600}>{cat.label}</Text>
                  </UnstyledButton>
                ))}
              </Group>
            </ScrollArea>
            <Button variant="default" radius="md" leftSection={<IconAdjustmentsHorizontal size={18} />}>Filter</Button>
          </Group>
        </Container>
      </Box>

      <Container size="xl" py="xl">
        <Grid gutter={40}>
          {/* Sidebar Filters */}
          <Grid.Col span={{ base: 12, md: 3 }}>
            <Stack gap={30}>
              <Box>
                <Text fw={700} mb="md">Rentang Harga</Text>
                <Group grow>
                  <TextInput label="MINIMUM" placeholder="Rp 0" size="xs" />
                  <TextInput label="MAKSIMUM" placeholder="Rp 10jt+" size="xs" />
                </Group>
                <RangeSlider 
                  mt="xl" 
                  min={0} 
                  max={100} 
                  defaultValue={[0, 100]} 
                  label={null} 
                  color="red"
                  styles={{ thumb: { borderWidth: 1, borderColor: "#ddd" } }}
                />
              </Box>

              <Box>
                <Text fw={700} mb="md">Waktu Pengiriman</Text>
                <Stack gap="xs">
                  <Checkbox label="Express (24 Jam)" color="red" />
                  <Checkbox label="Hingga 3 hari" color="red" />
                  <Checkbox label="Hingga 7 hari" color="red" />
                </Stack>
              </Box>

              <Box>
                <Text fw={700} mb="md">Rating Layanan</Text>
                <Radio.Group>
                  <Stack gap="xs">
                    <Radio value="4.5" label="4.5+ ★" color="red" />
                    <Radio value="4.0" label="4.0+ ★" color="red" />
                  </Stack>
                </Radio.Group>
              </Box>

              <Box>
                <Text fw={700} mb="md">Opsi Layanan</Text>
                <Stack gap="xs">
                  <Checkbox label="Pro Seller" color="red" />
                  <Checkbox label="Revisi Sepuasnya" color="red" />
                </Stack>
              </Box>
            </Stack>
          </Grid.Col>

          {/* Results Grid */}
          <Grid.Col span={{ base: 12, md: 9 }}>
            <Box mb="xl">
              <Title order={2} fz={24}>Hasil untuk &quot;{query}&quot;</Title>
              <Text c="dimmed" size="sm">Lebih dari 1,000 layanan ditemukan</Text>
            </Box>

            <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="xl" verticalSpacing={40}>
              {products.map((product) => (
                <Box key={product.title} style={{ cursor: "pointer" }}>
                  <Card p={0} radius="lg" mb="sm" pos="relative" style={{ overflow: "hidden" }}>
                    <Image src={product.image} height={200} alt={product.title} />
                    <ActionIcon pos="absolute" top={12} right={12} variant="transparent" color="white" style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))" }}>
                      <IconHeart size={24} />
                    </ActionIcon>
                  </Card>
                  <Group justify="space-between" mb={4} wrap="nowrap">
                    <Text fw={700} size="sm" lineClamp={2} style={{ flex: 1, height: rem(40) }}>{product.title}</Text>
                    <Group gap={4} wrap="nowrap">
                      <IconStarFilled size={14} color="black" />
                      <Text fw={600} size="sm">{product.rating}</Text>
                    </Group>
                  </Group>
                  <Text size="xs" c="dimmed">{product.category}</Text>
                  <Text size="xs" c="dimmed" mb={8}>{product.estimation}</Text>
                  <Group gap={4} align="baseline">
                    <Text fw={800} size="md">{product.price}</Text>
                    <Text size="xs" c="dimmed">{product.unit}</Text>
                  </Group>
                </Box>
              ))}
            </SimpleGrid>

            <Box mt={60} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Text size="xs" c="dimmed" mb="md">Menampilkan 6 dari 1,240 hasil</Text>
              <Button variant="outline" color="dark" radius="md" size="md" px={40}>Tampilkan lebih banyak</Button>
            </Box>
          </Grid.Col>
        </Grid>
      </Container>

      {/* Footer */}
      <Box py={80} bg="#F9FAFB" mt={80} style={{ borderTop: `${rem(1)} solid #eee` }}>
        <Container size="xl">
          <Grid gutter={50}>
            {[
              { title: "Dukungan", links: ["Pusat Bantuan", "Anti-Diskriminasi", "Bantuan Disabilitas", "Opsi Pembatalan"] },
              { title: "Hosting", links: ["Buka Toko Digital", "DigiMarket Pro", "Sumber Daya Seller", "Forum Komunitas"] },
              { title: "DigiMarket", links: ["Newsroom", "Fitur Baru", "Karier", "Investor"] },
            ].map((section) => (
              <Grid.Col key={section.title} span={{ base: 12, md: 3 }}>
                <Text fw={700} mb="xl">{section.title}</Text>
                <Stack gap="md">
                  {section.links.map((link) => (
                    <Text key={link} size="sm" c="dark" style={{ cursor: "pointer" }} className="hover:underline">{link}</Text>
                  ))}
                </Stack>
              </Grid.Col>
            ))}
            <Grid.Col span={{ base: 12, md: 3 }}>
              <Text fw={700} mb="xl">Media Sosial</Text>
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
              <Text size="xs" c="dimmed">© 2024 DigiMarket, Inc. · Privasi · Ketentuan · Peta Situs</Text>
            </Group>
            <Group gap="xl">
              <Group gap={8} style={{ cursor: "pointer" }}>
                <IconWorld size={16} />
                <Text size="xs" fw={700}>Bahasa Indonesia (ID)</Text>
              </Group>
              <Text size="xs" fw={700} style={{ cursor: "pointer" }}>Rp IDR</Text>
            </Group>
          </Group>
        </Container>
      </Box>
    </Box>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchResults />
    </Suspense>
  );
}
