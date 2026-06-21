import { getResource } from "../data/resources.js";
import { icon } from "../utils/icons.js";

export const pdfViewer = () => `
  <div class="pdf-modal" id="pdf-modal" aria-hidden="true">
    <div class="pdf-modal__panel">
      <header class="pdf-modal__header">
        <div>
          <p class="eyebrow" id="pdf-subtitle">PDF Preview</p>
          <h2 id="pdf-title">Resource</h2>
        </div>
        <div class="pdf-modal__controls">
          <button class="icon-button" id="zoom-out" title="Zoom out">-</button>
          <span id="zoom-label">100%</span>
          <button class="icon-button" id="zoom-in" title="Zoom in">+</button>
          <a class="icon-button" id="pdf-download" download title="Download">${icon("download")}</a>
          <button class="icon-button" id="pdf-fullscreen" title="Fullscreen">FS</button>
          <button class="icon-button" id="pdf-close" title="Close">x</button>
        </div>
      </header>
      <div class="pdf-modal__canvas">
        <iframe id="pdf-frame" title="PDF preview"></iframe>
      </div>
    </div>
  </div>
`;

export const mountPdfViewer = () => {
  let zoom = 100;
  const modal = document.querySelector("#pdf-modal");
  const frame = document.querySelector("#pdf-frame");
  const title = document.querySelector("#pdf-title");
  const subtitle = document.querySelector("#pdf-subtitle");
  const label = document.querySelector("#zoom-label");
  const download = document.querySelector("#pdf-download");

  const setZoom = (next) => {
    zoom = Math.min(160, Math.max(70, next));
    label.textContent = `${zoom}%`;
    frame.style.width = `${zoom}%`;
  };

  window.openPdfResource = (resourceId) => {
    const resource = getResource(resourceId);
    if (!resource) return;
    title.textContent = resource.name;
    subtitle.textContent = `${resource.subjectName} / ${resource.size}`;
    frame.src = resource.path;
    download.href = resource.path;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    setZoom(100);
  };

  document.querySelector("#pdf-close")?.addEventListener("click", () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    frame.src = "about:blank";
  });
  document.querySelector("#zoom-in")?.addEventListener("click", () => setZoom(zoom + 10));
  document.querySelector("#zoom-out")?.addEventListener("click", () => setZoom(zoom - 10));
  document.querySelector("#pdf-fullscreen")?.addEventListener("click", () => {
    modal.querySelector(".pdf-modal__panel").requestFullscreen?.();
  });
};
