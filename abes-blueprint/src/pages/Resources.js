import { categories, getAllResources } from "../data/resources.js";
import { resourceCard } from "../components/ResourceCard.js";
import { getBookmarks } from "../utils/storage.js";

export const resourcesPage = () => {
  const params = new URLSearchParams(location.hash.split("?")[1] || "");
  const activeCategory = params.get("category") || "all";
  const query = params.get("query") || "";
  const resources = getAllResources();
  const bookmarks = getBookmarks();

  return `
    <section class="page-hero compact blueprint">
      <p class="eyebrow">Resource Explorer</p>
      <h1>Search every file in the academic archive</h1>
      <p>Use filters for notes, PYQs, important questions, faculty sheets, and practical resources.</p>
    </section>
    <section class="resource-toolbar">
      <input id="resource-filter" type="search" value="${query}" placeholder="Filter resources by subject, unit, paper..." />
      <select id="category-filter">
        <option value="all">All Categories</option>
        ${categories.map((category) => `<option value="${category.id}" ${category.id === activeCategory ? "selected" : ""}>${category.label}</option>`).join("")}
      </select>
    </section>
    <section class="resource-list" id="resource-results">
      ${renderResources(resources, bookmarks, query, activeCategory)}
    </section>
  `;
};

const renderResources = (resources, bookmarks, query, category) => {
  const needle = query.trim().toLowerCase();
  const filtered = resources.filter((resource) => {
    const matchesCategory = category === "all" || resource.category === category;
    const text = `${resource.name} ${resource.subjectName} ${resource.unitName || ""} ${resource.section}`.toLowerCase();
    return matchesCategory && (!needle || text.includes(needle));
  });
  return filtered.length
    ? filtered.map((resource) => resourceCard(resource, bookmarks.includes(resource.id))).join("")
    : `<div class="empty-state">No resources match this filter.</div>`;
};

export const mountResourcesPage = () => {
  const input = document.querySelector("#resource-filter");
  const select = document.querySelector("#category-filter");
  const results = document.querySelector("#resource-results");
  const resources = getAllResources();
  const redraw = () => {
    results.innerHTML = renderResources(resources, getBookmarks(), input.value, select.value);
  };
  input?.addEventListener("input", redraw);
  select?.addEventListener("change", redraw);
  const resourceId = new URLSearchParams(location.hash.split("?")[1] || "").get("resource");
  if (resourceId) setTimeout(() => window.openPdfResource?.(resourceId), 120);
};
