import Link from "next/link";

export default function Footer() {
  const year = 2026;

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>&copy; {year} Nurullah Next. Minimal learning starter.</span>
        <div className="nav-links">
          <Link href="/about" className="nav-link">
            About
          </Link>
          <Link href="/users" className="nav-link">
            Users
          </Link>
        </div>
      </div>
    </footer>
  );
}
