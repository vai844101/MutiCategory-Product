import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-shell">
      <section className="empty-state">
        <p className="detail-kicker">Catalog Lookup</p>
        <h1 className="detail-title">We couldn&apos;t find that item.</h1>
        <p className="detail-copy">
          The requested catalog entry does not exist or the link is outdated.
        </p>
        <Link href="/" className="back-link">
          Return to the home screen
        </Link>
      </section>
    </main>
  );
}
