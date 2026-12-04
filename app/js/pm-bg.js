// Ambient background: the blobs drift on their own (CSS). For visitors who
// prefer less motion, hero loops are paused on their first frame.
(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) return;
  document.querySelectorAll(".pm-hero-media video").forEach((v) => {
    v.removeAttribute("autoplay");
    v.pause();
  });
})();
