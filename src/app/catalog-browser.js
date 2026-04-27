"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useDeferredValue, useState } from "react";

const ALL_CATEGORIES = "All";

function matchesItem(item, query) {
  if (!query) {
    return true;
  }

  const normalizedQuery = query.toLowerCase();
  const haystack = [
    item.itemname,
    item.category,
    item.theme.label,
    ...item.itemprops.flatMap((prop) => [prop.label, prop.value]),
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(normalizedQuery);
}

export default function CatalogBrowser({ groups }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORIES);
  const deferredSearchTerm = useDeferredValue(searchTerm);
  const normalizedQuery = deferredSearchTerm.trim().toLowerCase();

  const categories = [ALL_CATEGORIES, ...groups.map((group) => group.category)];
  const filteredGroups = groups
    .filter(
      (group) =>
        activeCategory === ALL_CATEGORIES || group.category === activeCategory
    )
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => matchesItem(item, normalizedQuery)),
    }))
    .filter((group) => group.items.length > 0);

  const visibleItems = filteredGroups.reduce(
    (count, group) => count + group.items.length,
    0
  );

  const hasActiveFilters =
    activeCategory !== ALL_CATEGORIES || normalizedQuery.length > 0;

  return (
    <>
      <section className="filters-panel">
        <div className="filters-copy">
          <p className="eyebrow">Explore the catalog</p>
          <h2 className="filters-title">Find the right item faster</h2>
          <p className="filters-description">
            Search across product names, categories, and specifications, or
            jump straight into a category that interests you most.
          </p>
        </div>

        <div className="filters-actions">
          <label className="search-field" htmlFor="catalog-search">
            <span className="search-label">Search catalog</span>
            <input
              id="catalog-search"
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by name, category, or spec"
              className="search-input"
            />
          </label>

          <div className="filter-chip-row" aria-label="Filter by category">
            {categories.map((category) => {
              const isActive = category === activeCategory;

              return (
                <button
                  key={category}
                  type="button"
                  className={`filter-chip${isActive ? " is-active" : ""}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="results-bar">
            <p className="results-copy">
              Showing {visibleItems} item{visibleItems === 1 ? "" : "s"} in{" "}
              {filteredGroups.length} categor
              {filteredGroups.length === 1 ? "y" : "ies"}.
            </p>

            {hasActiveFilters ? (
              <button
                type="button"
                className="clear-button"
                onClick={() => {
                  setSearchTerm("");
                  setActiveCategory(ALL_CATEGORIES);
                }}
              >
                Clear filters
              </button>
            ) : null}
          </div>
        </div>
      </section>

      {filteredGroups.length > 0 ? (
        <section className="catalog-grid">
          {filteredGroups.map((group) => (
            <article
              key={group.category}
              className="category-panel"
              style={{
                "--accent": group.theme.accent,
                "--accent-soft": group.theme.soft,
                "--glow": group.theme.glow,
              }}
            >
              <div className="category-header">
                <div>
                  <p className="category-name">{group.category}</p>
                  <h2 className="category-title">{group.theme.label}</h2>
                </div>
                <span className="count-pill">{group.items.length} items</span>
              </div>

              <div className="item-grid">
                {group.items.map((item) => (
                  <Link
                    href={`/item/${item.slug}`}
                    key={item.slug}
                    className="catalog-card"
                  >
                    <div className="card-media">
                      <img
                        src={item.image}
                        alt={item.itemname}
                        className="card-image"
                      />
                    </div>

                    <div className="card-body">
                      <div className="card-topline">
                        <span className="card-category">{item.category}</span>
                      </div>
                      <h3 className="card-title">{item.itemname}</h3>

                      <div className="chip-row">
                        {item.previewProps.map((prop) => (
                          <span
                            className="spec-chip"
                            key={`${item.slug}-${prop.label}`}
                          >
                            {prop.label}: {prop.value}
                          </span>
                        ))}
                      </div>

                      <span className="card-link">View details</span>
                    </div>
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </section>
      ) : (
        <section className="empty-state search-empty-state">
          <p className="eyebrow">No matching items</p>
          <h2 className="category-title">Try a different search or filter</h2>
          <p className="hero-description">
            No products matched your current selection. Clear the filters to
            browse the full catalog again.
          </p>
        </section>
      )}
    </>
  );
}
