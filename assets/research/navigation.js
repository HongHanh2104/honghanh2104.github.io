(() => {
  const button = document.querySelector(".menu-button");
  const links = document.querySelector(".site-links");
  const narrow = matchMedia("(max-width: 840px)");
  function update(open) {
    button.hidden = !narrow.matches;
    links.hidden = narrow.matches && !open;
    button.setAttribute("aria-expanded", String(open));
  }
  update(false);
  narrow.addEventListener("change", () => update(false));
  button.addEventListener("click", () => update(links.hidden));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !links.hidden && narrow.matches) {
      update(false);
      button.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!button.contains(event.target) && narrow.matches) update(false);
  });
})();
