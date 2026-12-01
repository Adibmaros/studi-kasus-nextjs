import Link from "next/link";
import { prisma } from "@/lib/prisma";

function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

// Bug #1: Perhatikan cara menerima dan mengakses `params` di Next.js 15
export default async function ProductDetailPage({ params }) {
  const productId = Number(params.id);

  if (!Number.isInteger(productId) || productId <= 0) {
    return (
      <div className="card empty-state">
        <p style={{ marginBottom: "1rem" }}>ID produk tidak valid.</p>
        <Link href="/" className="btn btn-secondary">
          Kembali ke Katalog
        </Link>
      </div>
    );
  }

  const product = await prisma.product.findUnique({
    where: { id: productId },
  });

  if (!product) {
    return (
      <div className="card empty-state">
        <p style={{ marginBottom: "1rem" }}>Produk tidak ditemukan.</p>
        <Link href="/" className="btn btn-secondary">
          Kembali ke Katalog
        </Link>
      </div>
    );
  }

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">{product.name}</h1>
          <p className="page-subtitle">Detail informasi produk</p>
        </div>
        <Link href="/" className="btn btn-secondary">
          Kembali ke Katalog
        </Link>
      </div>

      <div className="card">
        <p className="product-desc" style={{ fontSize: "1rem" }}>
          {product.description || "Tidak ada deskripsi."}
        </p>
        <div className="product-meta" style={{ marginTop: "1rem" }}>
          <span className="product-price" style={{ fontSize: "1.25rem" }}>
            {formatRupiah(product.price)}
          </span>
          <span className="product-stock">Stok tersedia: {product.stock}</span>
        </div>
      </div>
    </section>
  );
}
