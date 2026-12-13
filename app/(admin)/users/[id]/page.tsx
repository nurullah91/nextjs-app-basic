import Link from "next/link";
import { Suspense } from "react";

type UserDetailProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ name?: string | string[] }>;
};

async function UserDetailContent({ params, searchParams }: UserDetailProps) {
  const { id } = await params;
  const query = await searchParams;
  const rawName = Array.isArray(query.name) ? query.name[0] : query.name;
  const userName = rawName || "Unknown User";
  const initial = userName.slice(0, 1).toUpperCase() || "U";

  return (
    <div className="card" style={{ maxWidth: "520px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.9rem" }}>
        <span
          className="avatar"
          style={{ width: "48px", height: "48px", fontSize: "1.1rem" }}
        >
          {initial}
        </span>
        <div>
          <h3 style={{ margin: 0 }}>{userName}</h3>
          <span className="user-sub">Dynamic Profile</span>
        </div>
      </div>

      <div className="detail-list">
        <div className="detail-item">
          <span style={{ color: "var(--text-muted)" }}>Route Param (id)</span>
          <strong>{id}</strong>
        </div>
        <div className="detail-item">
          <span style={{ color: "var(--text-muted)" }}>Query Param (name)</span>
          <strong>{userName}</strong>
        </div>
        <div className="detail-item">
          <span style={{ color: "var(--text-muted)" }}>Active Layout</span>
          <span className="pill pill-blue">(admin)</span>
        </div>
      </div>

      <Link href="/users" className="btn btn-outline">
        &larr; Back to Users
      </Link>
    </div>
  );
}

export default function UserDetailPage({ params, searchParams }: UserDetailProps) {
  return (
    <div>
      <h1 className="page-title">User Details</h1>
      <p className="page-lead">
        Dynamic route reading both path params (<code>id</code>) and query params
        (<code>name</code>).
      </p>

      <Suspense fallback={<div className="notice">Loading user details...</div>}>
        <UserDetailContent params={params} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
