(() => {
  for (const group of document.querySelectorAll("[data-views]")) {
    const grid = group.closest("section")?.querySelector(".rp-grid");
    if (!grid) continue;
    const key = "rp-view:" + (grid.id || location.pathname);
    function choose(view) {
      grid.toggleAttribute("data-list", view === "list");
      group.querySelectorAll("[data-view]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === view)));
    }
    let view;
    try {
      view = sessionStorage.getItem(key);
    } catch {}
    choose(view === "list" ? view : "grid");
    group.addEventListener("click", (event) => {
      const next = event.target.closest("[data-view]")?.dataset.view;
      if (!next) return;
      choose(next);
      try {
        sessionStorage.setItem(key, next);
      } catch {}
    });
    group.hidden = false;
  }

  if (!window.IntersectionObserver) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const renderers = new WeakMap();
  function prepare(canvas) {
    if (renderers.has(canvas)) return true;
    const render = window.researchPrint?.(canvas);
    if (!render) return false;
    render(0);
    canvas.dataset.ready = "";
    renderers.set(canvas, render);
    return true;
  }
  const visible = new Set();
  let frame,
    last = 0,
    time = 0;
  function tick(now) {
    frame = requestAnimationFrame(tick);
    if (now - last < 39) return;
    time += Math.min(90, now - last) / 1000;
    last = now;
    for (const canvas of visible) renderers.get(canvas)(time);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (!document.hidden && !reduced.matches && visible.size) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting && prepare(entry.target)) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    sync();
  });
  for (const canvas of document.querySelectorAll("canvas[data-print]")) {
    // A catalogue can contain a second, hidden copy of every paper for topic browsing.
    if (!canvas.closest(".paper-thumb")) prepare(canvas);
    observer.observe(canvas);
  }
  reduced.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
})();
