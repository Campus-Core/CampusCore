import { getAllResources, subjects } from "../data/resources.js";
import { icon } from "../utils/icons.js";

export const searchBox = () => `
  <div class="global-search">
    ${icon("search")}
    <input id="global-search" type="search" placeholder="Search subjects, units, papers..." autocomplete="off" />
    <div class="search-results" id="search-results"></div>
  </div>
`;

export const mountSearch = () => {
  const input = document.querySelector("#global-search");
  const box = document.querySelector("#search-results");
  if (!input || !box) return;
  const items = [
    ...subjects.map((subject) => ({
      kind: "Subject",
      title: subject.name,
      meta: `Semester ${subject.semester} / ${subject.code}`,
      href: `#/subjects/${subject.slug}`,
      haystack: `${subject.name} ${subject.code} ${subject.description}`
    })),
    ...getAllResources().map((resource) => ({
      kind: resource.section,
      title: resource.name,
      meta: `${resource.subjectName} / ${resource.size}`,
      href: `#/resources?resource=${resource.id}`,
      haystack: `${resource.name} ${resource.unitName || ""} ${resource.subjectName} ${resource.section} ${resource.category}`
    }))
  ];

  input.addEventListener("input", () => {
    const query = input.value.trim().toLowerCase();
    if (!query) {
      box.innerHTML = "";
      box.classList.remove("is-open");
      return;
    }
    const results = items
      .filter((item) => item.haystack.toLowerCase().includes(query))
      .slice(0, 7);
    box.innerHTML = results.length
      ? results
          .map((item) => `<a href="${item.href}"><span>${item.kind}</span><strong>${item.title}</strong><small>${item.meta}</small></a>`)
          .join("")
      : `<div class="empty-search">No matching archive entries found.</div>`;
    box.classList.add("is-open");
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".global-search")) box.classList.remove("is-open");
  });
};
