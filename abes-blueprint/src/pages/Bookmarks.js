import { getAllResources } from "../data/resources.js";
import { resourceCard } from "../components/ResourceCard.js";
import { getBookmarks } from "../utils/storage.js";

export const bookmarksPage = () => {
  const ids = getBookmarks();
  const resources = getAllResources().filter((resource) => ids.includes(resource.id));
  return `
    <section class="page-hero compact blueprint">
      <p class="eyebrow">Saved Desk</p>
      <h1>Bookmarked Resources</h1>
      <p>Your browser remembers saved files locally, so the collection stays private to this device.</p>
    </section>
    <section class="resource-list">
      ${resources.length ? resources.map((resource) => resourceCard(resource, true)).join("") : `<div class="empty-state">No bookmarks yet. Save resources from any subject page or explorer.</div>`}
    </section>
  `;
};
