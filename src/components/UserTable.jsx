"use client";

export default function UserTable({ users }) {
  if (users.length === 0) {
    return <div className="card empty-state">Belum ada pengguna terdaftar.</div>;
  }

  return (
    <div className="card">
      <ul style={{ listStyle: "none", display: "grid", gap: "0.75rem" }}>
        {users.map((user) => (
          <li
            key={user.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              paddingBottom: "0.75rem",
              borderBottom: "1px solid var(--border)",
            }}
          >
            <div>
              <strong>{user.name}</strong>
              <p className="page-subtitle" style={{ fontSize: "0.85rem" }}>
                {user.email}
              </p>
            </div>
            <span
              style={{
                fontSize: "0.8rem",
                fontWeight: 600,
                padding: "0.2rem 0.6rem",
                borderRadius: "999px",
                background: "#eff6ff",
                color: "var(--primary)",
              }}
            >
              {user.role}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
