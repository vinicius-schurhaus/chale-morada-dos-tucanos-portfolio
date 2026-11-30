export function waitForScrollReset(callback: () => void) {
  if (!document.documentElement.hasAttribute("data-scroll-reset-pending"))
    return false;

  document.addEventListener("morada:scroll-reset", callback, { once: true });
  return true;
}
