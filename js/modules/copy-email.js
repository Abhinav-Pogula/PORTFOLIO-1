/**
 * "Copy email" button in the Contact section.
 *
 * Uses the Clipboard API. Some browsers block it (e.g. pages not served over
 * HTTPS), so as a fallback the email text is selected and the old
 * execCommand("copy") is tried. If both fail, the text is at least
 * selected so the visitor can press Ctrl/Cmd + C.
 */
export function initCopyEmail() {
  const button = document.querySelector(".copy-btn");
  const link = document.getElementById("email-link");
  if (!button) return;

  const email = button.dataset.copy;
  const defaultLabel = button.textContent;
  let resetTimer;

  button.addEventListener("click", async () => {
    let copied = false;

    try {
      await navigator.clipboard.writeText(email);
      copied = true;
    } catch {
      // Fallback: select the visible address
      if (link) {
        const range = document.createRange();
        range.selectNodeContents(link);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        try {
          copied = document.execCommand("copy");
        } catch {
          copied = false;
        }
      }
    }

    button.textContent = copied ? "Copied" : "Selected";
    button.classList.add("copied");

    // Put the label back after 2 seconds
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      button.textContent = defaultLabel;
      button.classList.remove("copied");
    }, 2000);
  });
}
