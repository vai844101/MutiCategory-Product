# Product Requirements Document

## Product
Dynamic Multi-Category Catalog

## Objective
Build a responsive catalog experience that reads a shared JSON dataset, groups products by category on the home page, and opens a dedicated detail page for each item. The UI must support category-specific properties by iterating over `itemprops` instead of hardcoding fields.

## Users
- Reviewers evaluating frontend implementation quality
- Users browsing products across multiple categories

## Core User Stories
- As a user, I can scan all catalog categories from one home screen.
- As a user, I can distinguish categories visually at a glance.
- As a user, I can open any item and see its image, name, category, and all available properties.
- As a user, I can use the experience comfortably on mobile, tablet, and desktop.

## Functional Requirements
- Render all items from the provided `data.json`.
- Group items by `category`.
- Show a category overview on the home page with item previews.
- Navigate to a dedicated detail page per item.
- Dynamically render every entry inside `itemprops`.
- Support invalid routes with a friendly not-found state.

## Non-Functional Requirements
- Responsive layout across common screen sizes
- Clear category segregation through layout, color, and spacing
- Fast first load and simple routing structure
- Vercel-compatible deployment with zero custom server setup

## Technical Approach
- Framework: Next.js App Router
- Language: JavaScript
- Styling: Custom CSS
- Data source: local `data.json`
- Routing: `/` for catalog overview and `/item/[slug]` for item details

## Acceptance Criteria
- Home page shows all categories and all related items.
- Detail page shows image, item name, category label, and every `itemprops` entry.
- Layout remains usable and visually clear on small and large screens.
- Project builds successfully for production.
