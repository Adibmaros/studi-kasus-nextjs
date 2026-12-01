import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export const dynamic = "force-dynamic";

// Bug #4: Halaman profil akun yang seharusnya redirect ke /login jika belum login
export default async function AccountPage() {
  try {
    const session = await auth();

    if (!session?.user) {
      redirect("/login");
    }

    return (
      <section>
        <div className="page-header">
          <div>
            <h1 className="page-title">Profil Akun</h1>
            <p className="page-subtitle">Informasi akun yang sedang login.</p>
          </div>
          <Link href="/admin" className="btn btn-secondary">
            Ke Dashboard Admin
          </Link>
        </div>

        <div className="card">
          <p>
            <strong>Nama:</strong> {session.user.name}
          </p>
          <p>
            <strong>Email:</strong> {session.user.email}
          </p>
          <p>
            <strong>Role:</strong> {session.user.role}
          </p>
        </div>
      </section>
    );
  } catch {
    return (
      <div className="alert alert-error">
        Gagal memuat halaman akun! Silakan coba lagi nanti.
      </div>
    );
  }
}
