/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCatalogItems, getItemBySlug } from "@/lib/catalog";

export function generateStaticParams() {
  return getCatalogItems().map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = getItemBySlug(slug);

  if (!item) {
    return {
      title: "Item Not Found | Multi-Category Catalog",
    };
  }

  return {
    title: `${item.itemname} | ${item.category} Catalog`,
    description: `Explore specs and details for ${item.itemname} in the ${item.category} category.`,
  };
}

export default async function ItemDetailPage({ params }) {
  const { slug } = await params;
  const item = getItemBySlug(slug);

  if (!item) {
    notFound();
  }

  return (
    <main className="page-shell">
      <section
        className="detail-shell"
        style={{
          "--accent": item.theme.accent,
          "--accent-soft": item.theme.soft,
          "--glow": item.theme.glow,
        }}
      >
        <Link href="/" className="back-link">
          Back to catalog
        </Link>

        <div className="detail-grid">
          <div className="detail-media">
            <span className="category-pill">{item.category}</span>
            <div className="detail-image-wrap">
              <img
                src={item.image}
                alt={item.itemname}
                className="detail-image"
              />
            </div>
          </div>

          <div className="detail-panel">
            <p className="detail-kicker">{item.theme.label}</p>
            <h1 className="detail-title">{item.itemname}</h1>
            <p className="detail-copy">
              This detail page is rendered entirely from the shared JSON
              structure. Every attribute below comes from the <code>itemprops</code>{" "}
              array, so different categories can expose different
              specifications without changing the UI code.
            </p>

            <div className="spec-list">
              {item.itemprops.map((prop) => (
                <div className="spec-row" key={`${item.slug}-${prop.label}`}>
                  <span className="spec-label">{prop.label}</span>
                  <span className="spec-value">{prop.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
