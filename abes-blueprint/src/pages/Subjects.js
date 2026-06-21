import { subjects } from "../data/resources.js";
import { subjectCard } from "../components/SubjectCard.js";

export const subjectsPage = () => `
  <section class="page-hero compact blueprint">
    <p class="eyebrow">Subject Repository</p>
    <h1>Semester-wise academic vault</h1>
    <p>Filter autonomous curriculum subjects and open a dedicated resource page for each course.</p>
  </section>
  <section class="filter-tabs" id="semester-filter">
    <button class="is-active" data-semester="all">All</button>
    <button data-semester="1">Electrical Group</button>
    <button data-semester="2">Electronics Group</button>
  </section>
  <section class="subject-grid" id="subject-grid">
    ${subjects.map(subjectCard).join("")}
  </section>
`;

export const mountSubjectsPage = () => {
  const grid = document.querySelector("#subject-grid");
  document.querySelector("#semester-filter")?.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    document.querySelectorAll("#semester-filter button").forEach((node) => node.classList.remove("is-active"));
    button.classList.add("is-active");
    const semester = button.dataset.semester;
    const filtered = semester === "all" ? subjects : subjects.filter((subject) => String(subject.semester) === semester);
    grid.innerHTML = filtered.map(subjectCard).join("");
  });
};
