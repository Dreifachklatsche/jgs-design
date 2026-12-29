// Großansicht für Bilder: Klick öffnet, Pfeiltasten blättern, Esc schließt.
const links = [...document.querySelectorAll("a.zoom")];
if (links.length) {
  const dialog = document.createElement("dialog");
  dialog.setAttribute("aria-label", "Image viewer");
  dialog.innerHTML = '<img alt=""><form method="dialog"><button type="button" data-step="-1">Previous</button>' +
    '<button>Close</button><button type="button" data-step="1">Next</button></form>';
  document.body.append(dialog);
  const img = dialog.querySelector("img");
  let current = 0;
  const show = (i) => {
    current = (i + links.length) % links.length;
    img.src = links[current].href;
    img.alt = links[current].querySelector("img").alt;
  };
  links.forEach((a, i) => a.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    show(i);
    dialog.showModal();
  }));
  dialog.addEventListener("click", (e) => {
    if (e.target.dataset.step) show(current + Number(e.target.dataset.step));
    else if (e.target === dialog || e.target === img) dialog.close();
  });
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });
}

// Vimeo wird erst nach einem Klick geladen.
document.querySelectorAll("[data-vimeo]").forEach((button) => button.addEventListener("click", () => {
  const frame = document.createElement("iframe");
  frame.src = button.dataset.vimeo + "&autoplay=1";
  frame.title = "Vimeo video";
  frame.allow = "autoplay; fullscreen";
  const box = button.parentElement;
  box.replaceChildren(frame);
  box.classList.add("playing");
}));
