import { icon } from "../utils/icons.js";

export const subjectCard = (subject) => `
  <article class="subject-card reveal" style="--accent:${subject.accent}">
    <div class="subject-card__top">
      <span class="subject-card__icon">${icon(subject.icon)}</span>
      <span class="subject-card__code">${subject.code}</span>
    </div>
    <h3>${subject.name}</h3>
    <p>${subject.description}</p>
    <div class="subject-card__meta">
      <span>Semester ${subject.semester}</span>
      <span>${subject.resources.length} resources</span>
    </div>
    <a class="button solid" href="#/subjects/${subject.slug}">Open Repository</a>
  </article>
`;
