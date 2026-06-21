import { layout, mountLayout } from "./components/Layout.js";
import { homePage } from "./pages/Home.js";
import { subjectsPage, mountSubjectsPage } from "./pages/Subjects.js";
import { subjectDetailPage } from "./pages/SubjectDetail.js";
import { resourcesPage, mountResourcesPage } from "./pages/Resources.js";
import { pyqsPage } from "./pages/Pyqs.js";
import { bookmarksPage } from "./pages/Bookmarks.js";
import { noticesPage } from "./pages/Notices.js";
import { getTheme, setTheme, toggleBookmark } from "./utils/storage.js";

const app = document.querySelector("#app");
setTheme(getTheme());

const routes = () => {
  const hash = location.hash.replace(/^#/, "") || "/";
  const path = hash.split("?")[0];
  if (path === "/" || path === "/home") return [homePage(), mountHome];
  if (path === "/subjects") return [subjectsPage(), mountSubjectsPage];
  if (path.startsWith("/subjects/")) return [subjectDetailPage(path.split("/").pop()), () => {}];
  if (path === "/resources") return [resourcesPage(), mountResourcesPage];
  if (path === "/pyqs") return [pyqsPage(), () => {}];
  if (path === "/bookmarks") return [bookmarksPage(), () => {}];
  if (path === "/notices") return [noticesPage(), () => {}];
  return [homePage(), mountHome];
};

const render = () => {
  const [page, mountPage] = routes();
  app.innerHTML = layout(page);
  mountLayout();
  mountPage();
  mountSharedActions();
  revealOnScroll();
  window.scrollTo({ top: 0, behavior: "instant" });
};

const mountSharedActions = () => {
  app.onclick = (event) => {
    const preview = event.target.closest("[data-preview]");
    if (preview) {
      window.openPdfResource?.(preview.dataset.preview);
      return;
    }

    const bookmark = event.target.closest("[data-bookmark]");
    if (bookmark) {
      const bookmarks = toggleBookmark(bookmark.dataset.bookmark);
      document.querySelectorAll(`[data-bookmark="${bookmark.dataset.bookmark}"]`).forEach((node) => {
        node.classList.toggle("is-active", bookmarks.includes(bookmark.dataset.bookmark));
      });
    }
  };
};

const mountHome = () => {
  const counters = document.querySelectorAll("[data-counter]");
  counters.forEach((counter) => {
    const target = Number(counter.dataset.counter);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 35));
    const tick = () => {
      current += step;
      counter.textContent = Math.min(current, target);
      if (current < target) requestAnimationFrame(tick);
    };
    tick();
  });
};

const revealOnScroll = () => {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
};

window.addEventListener("hashchange", render);
window.addEventListener("bookmarks:changed", () => {
  if ((location.hash || "#/") === "#/bookmarks") render();
});
render();
