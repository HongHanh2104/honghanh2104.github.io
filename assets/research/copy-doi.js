// Keep the read-only DOI available if scripts or clipboard access are disabled.
for (const button of document.querySelectorAll(".copy-doi")) {
  const url = button.nextElementSibling;
  const label = button.querySelector("span");
  let timer;
  url.hidden = true;
  button.hidden = false;
  button.addEventListener("click", async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(url.value);
      url.hidden = true;
      label.textContent = "Copied!";
      timer = setTimeout(() => (label.textContent = "Copy DOI"), 1800);
    } catch {
      label.textContent = "Copy DOI";
      url.hidden = false;
      url.focus();
      url.select();
    }
  });
}
