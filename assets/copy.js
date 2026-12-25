// "Copy" beside an address. Without JavaScript the button stays hidden, and the address can be selected.
document.addEventListener("DOMContentLoaded", () => {
  if (!navigator.clipboard) return;
  for (const button of document.querySelectorAll("[data-copy]")) {
    const words = button.textContent;
    let timer;
    button.hidden = false;
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        button.textContent = "Copied";
      } catch {
        button.textContent = "Select it";
        getSelection().selectAllChildren(button.parentElement.querySelector("code"));
      }
      clearTimeout(timer);
      timer = setTimeout(() => { button.textContent = words; }, 2000);
    });
  }
});
