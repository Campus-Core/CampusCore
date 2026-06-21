import { categories, getAllResources, notices, quickLinks, subjects } from "../data/resources.js";
import { subjectCard } from "../components/SubjectCard.js";
import { resourceCard } from "../components/ResourceCard.js";
import { icon } from "../utils/icons.js";
import { getBookmarks } from "../utils/storage.js";

export const homePage = () => {
  const resources = getAllResources();
  const bookmarks = getBookmarks();
  const recent = [...resources].sort((a, b) => b.updated.localeCompare(a.updated)).slice(0, 4);
  const stats = [
    ["Total Subjects", subjects.length],
    ["Total Resources", resources.length],
    ["Question Papers", resources.filter((r) => r.type === "paper").length],
    ["Total Notes", resources.filter((r) => r.type === "unit").length]
  ];

  return `
    <section class="hero blueprint">
      <div class="particle-field"><span></span><span></span><span></span><span></span><span></span></div>
      <div class="hero__content reveal">
        <p class="eyebrow">Autonomous Batch Archive</p>
        <h1>ABES Blueprint</h1>
        <p class="hero__subtitle">The Digital Academic Repository for Autonomous Batch Students</p>
        <p class="hero__description">Access notes, unit PDFs, previous year papers, and academic resources in one organized engineering knowledge archive.</p>
        <div class="hero__actions">
          <a class="button solid" href="#/subjects">Explore Subjects</a>
          <a class="button ghost" href="#/resources">Browse Resources</a>
        </div>
      </div>
      <div class="hero__instrument reveal">
        <div class="instrument__ring"></div>
        <div class="instrument__panel">
          <span>Blueprint Index</span>
          <strong>${resources.length}</strong>
          <small>connected academic files</small>
        </div>
      </div>
    </section>

    <section class="stats-grid" data-counter-root>
      ${stats.map(([label, value]) => `<article class="stat-card reveal"><span>${label}</span><strong data-counter="${value}">0</strong></article>`).join("")}
    </section>

    <section class="section-header reveal">
      <p class="eyebrow">Semester Structure</p>
      <h2>Organized for fast academic retrieval</h2>
    </section>
    <section class="subject-grid">${subjects.slice(0, 6).map(subjectCard).join("")}</section>

    <section class="dashboard-grid">
      <div class="dashboard-panel reveal">
        <div class="panel-heading"><h2>Recently Added Resources</h2><a href="#/resources">View all</a></div>
        ${recent.map((resource) => resourceCard(resource, bookmarks.includes(resource.id))).join("")}
      </div>
      <aside class="dashboard-panel reveal">
        <div class="panel-heading"><h2>Quick Access</h2></div>
        <div class="quick-links">
          ${quickLinks.map((link) => `<a href="#/resources?query=${encodeURIComponent(link)}">${icon("file")} ${link}</a>`).join("")}
        </div>
        <div class="category-stack">
          ${categories.map((category) => `<a class="category-pill ${category.tone}" href="#/resources?category=${category.id}">${category.label}</a>`).join("")}
        </div>
      </aside>
    </section>

    <section class="notice-strip reveal">
      <div>
        <p class="eyebrow">Academic Notices</p>
        <h2>University-style updates without the clutter</h2>
      </div>
      <div class="notice-preview">
        ${notices.slice(0, 3).map((notice) => `<a href="#/notices"><span>${notice.tag}</span><strong>${notice.title}</strong><small>${notice.date}</small></a>`).join("")}
      </div>
    </section>
  `;
};
