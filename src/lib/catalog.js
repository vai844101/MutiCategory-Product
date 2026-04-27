import catalogData from "../../data.json";

const CATEGORY_ORDER = ["Cars", "Bikes", "Phones", "Computers"];

export const CATEGORY_THEMES = {
  Cars: {
    accent: "#c7612f",
    soft: "#f2d9c8",
    glow: "rgba(199, 97, 47, 0.18)",
    label: "Road Machines",
  },
  Bikes: {
    accent: "#1f6a52",
    soft: "#d2eadf",
    glow: "rgba(31, 106, 82, 0.18)",
    label: "Agile Performance",
  },
  Phones: {
    accent: "#0d5d7d",
    soft: "#d5ebf3",
    glow: "rgba(13, 93, 125, 0.18)",
    label: "Pocket Tech",
  },
  Computers: {
    accent: "#7a4a1f",
    soft: "#efe0cf",
    glow: "rgba(122, 74, 31, 0.18)",
    label: "Power Desks",
  },
};

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export function getCategoryTheme(category) {
  return (
    CATEGORY_THEMES[category] ?? {
      accent: "#5a554b",
      soft: "#ece7df",
      glow: "rgba(90, 85, 75, 0.16)",
      label: "Catalog Group",
    }
  );
}

export function buildItemSlug(item) {
  return `${slugify(item.category)}-${slugify(item.itemname)}`;
}

export function getCatalogItems() {
  return catalogData.map((item) => ({
    ...item,
    slug: buildItemSlug(item),
    previewProps: item.itemprops.slice(0, 2),
    theme: getCategoryTheme(item.category),
  }));
}

export function getCatalogGroups() {
  const grouped = getCatalogItems().reduce((accumulator, item) => {
    if (!accumulator[item.category]) {
      accumulator[item.category] = [];
    }

    accumulator[item.category].push(item);
    return accumulator;
  }, {});

  return Object.entries(grouped)
    .sort((first, second) => {
      const firstIndex = CATEGORY_ORDER.indexOf(first[0]);
      const secondIndex = CATEGORY_ORDER.indexOf(second[0]);

      return firstIndex - secondIndex;
    })
    .map(([category, items]) => ({
      category,
      items,
      count: items.length,
      theme: getCategoryTheme(category),
    }));
}

export function getCatalogStats() {
  const groups = getCatalogGroups();
  const totalItems = groups.reduce((count, group) => count + group.count, 0);
  const propertyCount = getCatalogItems().reduce(
    (count, item) => count + item.itemprops.length,
    0
  );

  return {
    groups,
    totalItems,
    totalCategories: groups.length,
    propertyCount,
  };
}

export function getItemBySlug(slug) {
  return getCatalogItems().find((item) => item.slug === slug) ?? null;
}
