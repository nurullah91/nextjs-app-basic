import Link from "next/link";

export default function AboutPage() {
  return (
    <div>
      <h1 className="page-title">About Nurullah</h1>
      <p className="page-lead">
        This page uses the <strong>(admin)</strong> layout instead of the
        default site navbar and footer.
      </p>

      <div className="grid-2">
        <article className="card">
          <h3>Folder Structure</h3>
          <p>
            Next.js App Router uses route groups like <code>(site)</code> and{" "}
            <code>(admin)</code> to apply different layouts without affecting
            URL paths.
          </p>
          <span className="code-tag">app/(admin)/about/page.tsx</span>
        </article>

        <article className="card">
          <h3>API Integration</h3>
          <p>
            Route handlers live under <code>app/api/</code> and expose JSON
            endpoints right alongside your React Server Components.
          </p>
          <span className="code-tag">GET /api/user-details</span>
        </article>
      </div>

      <div
        style={{
          marginTop: "1.5rem",
          display: "flex",
          gap: "0.75rem",
          flexWrap: "wrap",
        }}
      >
        <Link href="/users" className="btn btn-outline">
          View Users &rarr;
        </Link>
        <Link href="/" className="btn btn-outline">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
