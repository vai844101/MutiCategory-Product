import CatalogBrowser from "./catalog-browser";
import { getCatalogStats } from "@/lib/catalog";

export default function Home() {
  const { groups, totalItems, totalCategories, propertyCount } =
    getCatalogStats();

  return (
    <main className="page-shell">
      <section className="hero-panel">
        <div className="hero-copy">
          {/* <p className="eyebrow">Frontend Developer Assignment</p> */}
          <h1 className="hero-title">Discover Products Across Every Category</h1>
          <p className="hero-description">
            Browse cars, bikes, phones, and computers in one place, with each
            item presented through clear details tailored to its category.
          </p>
        </div>

        <div className="hero-stats">
          <div className="stat-card">
            <span className="stat-value">{totalCategories}</span>
            <span className="stat-label">Categories</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{totalItems}</span>
            <span className="stat-label">Catalog Items</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{propertyCount}</span>
            <span className="stat-label">Dynamic Attributes</span>
          </div>
        </div>
      </section>

      <CatalogBrowser groups={groups} />
    </main>
  );
}
