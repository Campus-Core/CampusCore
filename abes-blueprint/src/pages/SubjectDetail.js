import { getSubject } from "../data/resources.js";
import { resourceCard } from "../components/ResourceCard.js";
import { icon } from "../utils/icons.js";
import { getBookmarks } from "../utils/storage.js";

export const subjectDetailPage = (slug) => {
  const subject = getSubject(slug);
  if (!subject) {
    return `<section class="page-hero compact"><h1>Subject not found</h1><p>The requested repository entry does not exist yet.</p><a class="button solid" href="#/subjects">Back to Subjects</a></section>`;
  }
  const bookmarks = getBookmarks();
  const papers = subject.resources.filter((r) => r.section === "Question Papers");
  const units = subject.resources.filter((r) => r.section === "Study Material");
  const important = subject.resources.filter((r) => r.section === "Important Questions");
  const practical = subject.resources.filter((r) => r.section === "Practical Resources" || r.section === "Faculty Resources");

  const block = (title, list) => `
    <section class="resource-section reveal">
      <div class="section-header tight"><p class="eyebrow">${subject.code}</p><h2>${title}</h2></div>
      <div class="resource-list">${list.map((resource) => resourceCard(resource, bookmarks.includes(resource.id))).join("")}</div>
    </section>
  `;

  return `
    <section class="subject-detail-hero blueprint" style="--accent:${subject.accent}">
      <a class="back-link" href="#/subjects">Back to Subjects</a>
      <div class="subject-detail-hero__icon">${icon(subject.icon)}</div>
      <div>
        <p class="eyebrow">Semester ${subject.semester} / ${subject.code}</p>
        <h1>${subject.name}</h1>
        <p>${subject.description}</p>
      </div>
    </section>
    <section class="stats-grid slim">
      <article class="stat-card"><span>Repository Files</span><strong>${subject.resources.length}</strong></article>
      <article class="stat-card"><span>Unit PDFs</span><strong>${units.length}</strong></article>
      <article class="stat-card"><span>Question Papers</span><strong>${papers.length}</strong></article>
      <article class="stat-card"><span>Latest Update</span><strong>${subject.resources.sort((a, b) => b.updated.localeCompare(a.updated))[0].updated}</strong></article>
    </section>
    ${block("Question Papers", papers)}
    ${block("Unit Materials", units)}
    ${block("Important Questions", important)}
    ${block("Faculty & Practical Resources", practical)}
  `;
};
