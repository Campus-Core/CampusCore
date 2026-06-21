import { searchBox, mountSearch } from "./Search.js";
import { pdfViewer, mountPdfViewer } from "./PdfViewer.js";
import { icon } from "../utils/icons.js";
import { getTheme, setTheme } from "../utils/storage.js";

export const layout = (content) => `
  <div class="app-shell">
    <nav class="navbar">
      <a class="brand" href="#/">
        <span class="brand__mark">AB</span>
        <span>ABES Blueprint</span>
      </a>
      ${searchBox()}
      <div class="nav-links">
        <a href="#/">Home</a>
        <a href="#/subjects">Subjects</a>
        <a href="#/pyqs">PYQs</a>
        <a href="#/resources">Resources</a>
        <a href="#/notices">Notices</a>
        <a href="#/bookmarks">Bookmarks</a>
      </div>
      <button class="icon-button" id="theme-toggle" title="Toggle theme">${icon(getTheme() === "dark" ? "sun" : "moon")}</button>
    </nav>
    <main>${content}</main>
    <footer class="footer">
      <span>ABES Blueprint</span>
      <span>Replace PDFs in <strong>assets/pdfs</strong> when real resources are ready.</span>
    </footer>
    ${pdfViewer()}
  </div>
`;

export const mountLayout = () => {
  mountSearch();
  mountPdfViewer();
  const toggle = document.querySelector("#theme-toggle");
  toggle?.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(next);
    toggle.innerHTML = icon(next === "dark" ? "sun" : "moon");
  });
};
