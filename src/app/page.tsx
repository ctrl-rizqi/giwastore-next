export default function Home() {
  const highlights = [
    {
      title: "Produk Digital & Fisik",
      description:
        "Satu etalase untuk lisensi digital, merchandise, sampai paket hybrid.",
    },
    {
      title: "Variasi Harga per Model",
      description:
        "Setiap produk bisa punya varian model/tipe dengan harga dan stok berbeda.",
    },
    {
      title: "Siap Scale",
      description:
        "Struktur awal sudah disiapkan dengan Drizzle, PostgreSQL, dan validasi Zod.",
    },
  ];

  const variants = [
    { sku: "PLN-BASIC", type: "Basic", model: "Digital", price: "Rp99.000" },
    { sku: "PLN-PRO", type: "Pro", model: "Digital", price: "Rp249.000" },
    { sku: "TSHIRT-M", type: "M", model: "Fisik", price: "Rp179.000" },
  ];

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-10 px-6 py-12 md:px-10">
      <main className="space-y-10">
        <section className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
          <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-800">
            Boilerplate Ready
          </span>
          <h1 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight text-zinc-900">
            GiwaStore Next.js Boilerplate
          </h1>
          <p className="mt-3 max-w-3xl text-zinc-600">
            Fondasi e-commerce untuk produk digital/fisik dengan fitur inti variasi
            harga berdasarkan model atau tipe produk.
          </p>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {highlights.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-zinc-200 bg-white p-5"
            >
              <h2 className="text-lg font-semibold text-zinc-900">{item.title}</h2>
              <p className="mt-2 text-sm text-zinc-600">{item.description}</p>
            </article>
          ))}
        </section>

        <section className="rounded-3xl border border-zinc-200 bg-white p-6">
          <h2 className="text-xl font-semibold text-zinc-900">
            Contoh data varian harga
          </h2>
          <p className="mt-1 text-sm text-zinc-600">
            Data ini mencontohkan struktur yang nanti masuk ke tabel `product_variants`.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-zinc-200 text-zinc-500">
                <tr>
                  <th className="py-2 pr-4">SKU</th>
                  <th className="py-2 pr-4">Model</th>
                  <th className="py-2 pr-4">Tipe</th>
                  <th className="py-2">Harga</th>
                </tr>
              </thead>
              <tbody>
                {variants.map((variant) => (
                  <tr key={variant.sku} className="border-b border-zinc-100">
                    <td className="py-2 pr-4 font-medium text-zinc-900">{variant.sku}</td>
                    <td className="py-2 pr-4 text-zinc-700">{variant.model}</td>
                    <td className="py-2 pr-4 text-zinc-700">{variant.type}</td>
                    <td className="py-2 text-zinc-700">{variant.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 p-5 text-sm text-zinc-600">
          Lanjut implementasi: tambahkan CRUD produk + varian, hubungkan auth ke user
          table, lalu buat dashboard admin.
        </section>
      </main>
    </div>
  );
}
