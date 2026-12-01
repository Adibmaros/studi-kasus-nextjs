import Link from "next/link";
import { prisma } from "@/lib/prisma";
import UserTable from "@/components/UserTable";

export const dynamic = "force-dynamic";

// Bug #3: Perhatikan data apa saja yang diambil dan dikirim ke Client Component
export default async function AdminUsersPage() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Daftar Pengguna (Admin)</h1>
          <p className="page-subtitle">
            Daftar akun yang terdaftar di sistem.
          </p>
        </div>
        <Link href="/admin" className="btn btn-secondary">
          Kembali ke Dashboard
        </Link>
      </div>

      <UserTable users={users} />
    </section>
  );
}
