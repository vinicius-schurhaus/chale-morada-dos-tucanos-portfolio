import { createEntryReveals } from "./entry-reveals";
import { waitForScrollReset } from "./scroll-reset";
import { createStoryPanels } from "./story-panels";

const SCROLL_END_DELAY_MS = 180;

export function initializeStoryScroll() {
  if (
    !("IntersectionObserver" in window) ||
    !("animate" in Element.prototype)
  ) {
    observeScrollEnd(clearStaleSectionHash);
    return;
  }

  const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
  const compactLayout = window.matchMedia(
    "(max-width: 64rem), (max-width: 86rem) and (pointer: coarse)",
  );
  const tabletSize = window.matchMedia(
    "(min-width: 48rem) and (min-height: 30rem), (min-width: 64rem)",
  );
  const isTabletLayout = () => compactLayout.matches && tabletSize.matches;
  const entries = createEntryReveals(motion, compactLayout, isTabletLayout);
  const stories = createStoryPanels(
    motion,
    compactLayout,
    isTabletLayout,
    entries,
  );

  function finishScroll() {
    stories.releasePassed();
    clearStaleSectionHash();
  }

  function start() {
    const section = getFragmentSection();
    if (section) stories.releaseBefore(section);
    entries.prepare(section);
    stories.fitToViewport();
    stories.observeSizeChanges();
    window.addEventListener("resize", stories.fitToViewport);
    compactLayout.addEventListener("change", stories.fitToViewport);
    tabletSize.addEventListener("change", stories.fitToViewport);
    window.visualViewport?.addEventListener("resize", () =>
      entries.observeFlow(),
    );
    motion.addEventListener("change", () => {
      if (!motion.matches) entries.showWithoutMotion();
      stories.fitToViewport();
    });
    observeScrollEnd(finishScroll);
  }

  if (!waitForScrollReset(start)) start();
}

function observeScrollEnd(callback: () => void) {
  if ("onscrollend" in document) {
    document.addEventListener("scrollend", callback);
    return;
  }

  let timer = 0;
  window.addEventListener(
    "scroll",
    () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(callback, SCROLL_END_DELAY_MS);
    },
    { passive: true },
  );
}

function getFragmentSection() {
  let id = window.location.hash.slice(1);
  if (!id) return null;

  try {
    id = decodeURIComponent(id);
  } catch {
    return null;
  }

  const anchor = document.getElementById(id);
  return anchor?.closest("main > section[id]") ?? null;
}

function clearStaleSectionHash() {
  const section = getFragmentSection();
  if (!section) return;

  const { top, bottom } = section.getBoundingClientRect();
  const viewportCenter = window.innerHeight / 2;
  if (top <= viewportCenter && bottom > viewportCenter) return;

  window.history.replaceState(
    window.history.state,
    "",
    window.location.pathname + window.location.search,
  );
}
