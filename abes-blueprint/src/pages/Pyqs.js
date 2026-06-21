import { getAllResources } from "../data/resources.js";
import { resourceCard } from "../components/ResourceCard.js";
import { getBookmarks } from "../utils/storage.js";

export const pyqsPage = () => {
  const papers = getAllResources().filter((resource) => resource.category === "pyq");
  const bookmarks = getBookmarks();
  return `
    <section class="page-hero compact blueprint">
      <p class="eyebrow">Previous Year Papers</p>
      <h1>Exam papers organized by subject</h1>
      <p>Mid semester and end semester papers are grouped into one searchable archive.</p>
    </section>
    <section class="resource-list">
      ${papers.map((paper) => resourceCard(paper, bookmarks.includes(paper.id))).join("")}
    </section>
  `;
};
