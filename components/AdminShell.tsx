"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

const adminLinks = [
  { href: "/about", label: "About" },
  { href: "/users", label: "Users" },
];

function AdminNavLinks() {
  const pathname = usePathname();

  return (
    <nav className="admin-nav" aria-label="Admin navigation">
      {adminLinks.map((link) => {
        const isActive = pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`admin-nav-link${isActive ? " active" : ""}`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

function AdminNavFallback() {
  return (
    <nav className="admin-nav" aria-label="Admin navigation">
      {adminLinks.map((link) => (
        <Link key={link.href} href={link.href} className="admin-nav-link">
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

export default function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link href="/" className="admin-brand">
          <span className="brand-dot" aria-hidden="true" />
          <span>Admin Panel</span>
        </Link>

        <Suspense fallback={<AdminNavFallback />}>
          <AdminNavLinks />
        </Suspense>

        <div className="admin-sidebar-footer">
          <Link href="/" className="admin-nav-link">
            &larr; Back to Home
          </Link>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <span className="admin-topbar-title">Next.js Admin Layout</span>
          <span className="pill pill-blue">layout: (admin)</span>
        </header>

        <main className="admin-content">{children}</main>
      </div>
    </div>
  );
}
