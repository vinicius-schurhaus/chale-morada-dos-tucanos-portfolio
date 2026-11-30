import { inView } from "motion";
import { animate } from "motion/mini";

const PENDING = "data-reveal-pending";
const MOBILE_REVEAL_FRACTION = 0.72;
const SKIP_TABLET_STORY = '[data-story="skip-tablet"]';

export function createEntryReveals(
  motion: MediaQueryList,
  compactLayout: MediaQueryList,
  isTabletLayout: () => boolean,
) {
  const pending = new Set<HTMLElement>();
  const playing = new Map<HTMLElement, ReturnType<typeof animate>>();
  let stopObserving: (() => void) | undefined;
  let observedMargin = "";
  let observedTabletLayout = isTabletLayout();

  function play(element: HTMLElement, staged = false) {
    const animation = animate(
      element,
      {
        opacity: [0, 1],
        transform: [`translateY(${staged ? 0.75 : 0.875}rem)`, "none"],
      },
      { duration: staged ? 0.42 : 0.62, ease: "easeOut" },
    );
    playing.set(element, animation);
    void animation.finished.then(() => playing.delete(element));
  }

  function show(
    element: HTMLElement,
    mode: "entry" | "stage" | "instant" = "entry",
  ) {
    if (!pending.delete(element)) return;

    element.removeAttribute(PENDING);
    if (
      isTabletLayout() &&
      element.matches(`${SKIP_TABLET_STORY} [data-reveal]`)
    ) {
      for (const part of element.querySelectorAll<HTMLElement>(
        "[data-story-part]",
      ))
        show(part, "instant");
    }

    if (
      mode !== "instant" &&
      motion.matches &&
      !element.matches(":focus-within")
    ) {
      play(element, mode === "stage");
    }
  }

  function revealLine() {
    if (!compactLayout.matches) return window.innerHeight;

    const viewport = window.visualViewport;
    return (
      (viewport?.offsetTop ?? 0) +
      (viewport?.height ?? window.innerHeight) * MOBILE_REVEAL_FRACTION
    );
  }

  function observeFlow(force = false) {
    const bottomMargin = Math.min(
      -1,
      Math.round(revealLine() - window.innerHeight),
    );
    const margin = `-1px 0px ${bottomMargin}px 0px` as const;
    const tablet = isTabletLayout();
    const layoutChanged = tablet !== observedTabletLayout;
    if (!force && !layoutChanged && margin === observedMargin) return;

    observedMargin = margin;
    observedTabletLayout = tablet;
    stopObserving?.();
    if (tablet && layoutChanged) {
      for (const element of playing.keys()) {
        if (element.matches(`${SKIP_TABLET_STORY} [data-story-part]`))
          stopAnimation(element);
      }
    }

    const entries = Array.from(pending).filter((element) => {
      if (tablet && element.matches(`${SKIP_TABLET_STORY} [data-story-part]`)) {
        if (!element.closest(`[data-reveal][${PENDING}]`))
          show(element, "instant");
        return false;
      }

      return !element.matches("[data-story-active] [data-story-part]");
    });
    stopObserving = entries.length
      ? inView(entries, (element) => show(element as HTMLElement), { margin })
      : undefined;
  }

  function prepare(initialSection: Element | null) {
    if (!motion.matches) return;

    const line = revealLine();
    for (const element of document.querySelectorAll<HTMLElement>(
      "[data-reveal], [data-story-part]",
    )) {
      if (initialSection?.contains(element)) continue;

      const { top, bottom } = element.getBoundingClientRect();
      if (top < line && bottom > 0) continue;

      pending.add(element);
      element.setAttribute(PENDING, "");
    }

    const opening = document.querySelector<HTMLElement>("[data-hero-reveal]");
    if (opening && isInViewport(opening)) play(opening);
  }

  function stopAnimation(element: HTMLElement) {
    playing.get(element)?.cancel();
    playing.delete(element);
  }

  function showWithoutMotion() {
    for (const element of playing.keys()) stopAnimation(element);
    for (const element of pending) show(element, "instant");
    observeFlow(true);
  }

  document.addEventListener("focusin", ({ target }) => {
    if (!(target instanceof Element)) return;

    for (const element of pending)
      if (element.contains(target)) show(element, "instant");
    for (const element of playing.keys())
      if (element.contains(target)) stopAnimation(element);
  });

  return {
    prepare,
    observeFlow,
    showWithoutMotion,
    show,
    isPending: (element: HTMLElement) => pending.has(element),
  };
}

export function isInViewport(element: HTMLElement) {
  const viewport = window.visualViewport;
  const viewportTop = viewport?.offsetTop ?? 0;
  const viewportLeft = viewport?.offsetLeft ?? 0;
  const { top, bottom, left, right } = element.getBoundingClientRect();
  return (
    bottom > viewportTop &&
    top < viewportTop + (viewport?.height ?? window.innerHeight) &&
    right > viewportLeft &&
    left < viewportLeft + (viewport?.width ?? window.innerWidth)
  );
}
