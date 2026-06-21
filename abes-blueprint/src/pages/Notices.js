import { notices } from "../data/resources.js";

export const noticesPage = () => `
  <section class="page-hero compact blueprint">
    <p class="eyebrow">Academic Notices</p>
    <h1>Autonomous batch notice board</h1>
    <p>Schedule updates, practical notices, academic calendar changes, and exam reminders in one portal-style view.</p>
  </section>
  <section class="notice-board">
    ${notices
      .map(
        (notice) => `
        <article class="notice-card reveal">
          <div><span class="notice-tag">${notice.tag}</span><span class="priority ${notice.priority.toLowerCase()}">${notice.priority}</span></div>
          <h2>${notice.title}</h2>
          <p>${notice.body}</p>
          <time>${notice.date}</time>
        </article>`
      )
      .join("")}
  </section>
`;
