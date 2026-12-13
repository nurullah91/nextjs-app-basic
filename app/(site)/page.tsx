import Link from "next/link";
import UserDetailsCard from "@/components/UserDetailsCard";

export default function HomePage() {
  return (
    <div>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Next.js 16 Minimal Starter</span>
            <h1>Build fast with clean layouts &amp; server APIs.</h1>
            <p className="hero-subtitle">
              A minimal learning project demonstrating route-group layouts, server
              API endpoints, and dynamic pages — mirroring the Nuxt starter.
            </p>
            <div className="hero-actions">
              <Link href="/users" className="btn btn-primary">
                Explore Users &rarr;
              </Link>
              <Link href="/about" className="btn btn-ghost">
                Admin Layout Demo
              </Link>
            </div>
          </div>

          <UserDetailsCard />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>What is included</h2>
            <p>
              Core building blocks kept intentionally small so they are easy to
              read and extend.
            </p>
          </div>

          <div className="grid-3">
            <article className="card">
              <h3>Multiple Layouts</h3>
              <p>
                The landing page uses the <code>(site)</code> navbar &amp; footer
                shell, while inner pages switch to a dedicated sidebar admin
                layout.
              </p>
              <span className="code-tag">app/(admin)/layout.tsx</span>
            </article>

            <article className="card">
              <h3>Server API Routes</h3>
              <p>
                Built-in App Router route handlers return JSON directly from your
                app and are fetched cleanly on the page.
              </p>
              <span className="code-tag">app/api/user-details/route.ts</span>
            </article>

            <article className="card">
              <h3>Dynamic Routing</h3>
              <p>
                Browse users loaded from GitHub&apos;s public API and click
                through to individual detail views using route and query
                parameters.
              </p>
              <span className="code-tag">app/(admin)/users/[id]/page.tsx</span>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
