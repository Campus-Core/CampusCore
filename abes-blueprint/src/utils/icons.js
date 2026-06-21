export const icon = (name) => {
  const paths = {
    atom: '<path d="M12 12h.01"/><ellipse cx="12" cy="12" rx="9" ry="4"/><ellipse cx="12" cy="12" rx="4" ry="9" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="4" ry="9" transform="rotate(120 12 12)"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 10-13h-7l0-7z"/>',
    sigma: '<path d="M18 5H7l6 7-6 7h11"/>',
    nodes: '<circle cx="6" cy="6" r="3"/><circle cx="18" cy="7" r="3"/><circle cx="8" cy="18" r="3"/><path d="M9 7.2 15 7"/><path d="m7 9 1 6"/>',
    draft: '<path d="M4 20h16"/><path d="M6 16 16 6l2 2L8 18H6v-2z"/><path d="m14 8 2 2"/>',
    speech: '<path d="M4 5h16v10H8l-4 4V5z"/><path d="M8 9h8"/><path d="M8 12h5"/>',
    axis: '<path d="M4 19h16"/><path d="M5 19V4"/><path d="m7 15 4-5 3 3 4-7"/>',
    chip: '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a8 8 0 0 0 .1-2l2-1.5-2-3.5-2.4 1a8 8 0 0 0-1.7-1L15 5.5h-4L10.6 8a8 8 0 0 0-1.7 1l-2.4-1-2 3.5 2 1.5a8 8 0 0 0 .1 2l-2.1 1.5 2 3.5 2.4-1a8 8 0 0 0 1.7 1l.4 2.5h4l.4-2.5a8 8 0 0 0 1.7-1l2.4 1 2-3.5L19.4 15z"/>',
    leaf: '<path d="M5 21c8-2 14-8 14-18C10 3 4 8 5 17c0 0 2-5 8-8"/>',
    brain: '<path d="M8 6a3 3 0 0 1 5-2 3 3 0 0 1 5 3v10a3 3 0 0 1-5 2 3 3 0 0 1-5-2V6z"/><path d="M8 10H5a3 3 0 0 0 0 6h3"/><path d="M16 10h3a3 3 0 0 1 0 6h-3"/><path d="M12 4v16"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    star: '<path d="m12 2 3 6 7 .9-5 4.8 1.2 6.8L12 17l-6.2 3.5L7 13.7 2 8.9 9 8l3-6z"/>',
    download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
    moon: '<path d="M21 13a8 8 0 1 1-10-10 7 7 0 0 0 10 10z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true" class="icon">${paths[name] || paths.file}</svg>`;
};
