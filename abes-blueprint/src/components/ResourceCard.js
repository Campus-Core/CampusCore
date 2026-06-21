import { icon } from "../utils/icons.js";

export const resourceCard = (resource, bookmarked = false) => `
  <article class="resource-card reveal" data-resource-id="${resource.id}">
    <div class="resource-card__icon">${icon("file")}</div>
    <div class="resource-card__body">
      <p class="eyebrow">${resource.section}</p>
      <h3>${resource.name}</h3>
      <p>${resource.subjectName} / ${resource.size} / Updated ${resource.updated}</p>
    </div>
    <div class="resource-card__actions">
      <button class="icon-button bookmark-button ${bookmarked ? "is-active" : ""}" data-bookmark="${resource.id}" title="Bookmark resource">${icon("star")}</button>
      <button class="button ghost" data-preview="${resource.id}">${icon("eye")} Preview</button>
      <a class="button solid" href="${resource.path}" download>${icon("download")} Download</a>
    </div>
  </article>
`;
