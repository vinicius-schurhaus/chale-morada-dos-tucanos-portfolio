import { scroll } from "motion";
import { isInViewport, type createEntryReveals } from "./entry-reveals";

const FIT_TOLERANCE_PX = 1;
export const storyStepEvent = "morada:story-step";

declare global {
  interface HTMLElementEventMap {
    [storyStepEvent]: CustomEvent<number>;
  }
}

type EntryReveals = ReturnType<typeof createEntryReveals>;

interface Story {
  section: HTMLElement;
  panel: HTMLElement;
  parts: HTMLElement[];
  lastStep: number;
  step: number;
  tracking?: { stop: () => void; viewportHeight: number };
}

function findStories(): Story[] {
  return Array.from(
    document.querySelectorAll<HTMLElement>("[data-story]"),
  ).flatMap((section) => {
    const panel = section.querySelector<HTMLElement>("[data-story-panel]");
    if (!panel) return [];

    const parts = Array.from(
      panel.querySelectorAll<HTMLElement>("[data-story-part]"),
    );
    const lastStep = section.hasAttribute("data-story-carousel")
      ? section.querySelectorAll("[data-carousel-slide]").length - 1
      : parts.length;

    return [{ section, panel, parts, lastStep, step: 0 }];
  });
}

function advance(story: Story, progress: number, entries: EntryReveals) {
  const step = Math.min(
    story.lastStep,
    Math.floor(progress * (story.lastStep + 1)),
  );
  if (step <= story.step || !isInViewport(story.panel)) return;

  if (story.parts.length === 0) {
    story.step = step;
    story.section.dispatchEvent(
      new CustomEvent(storyStepEvent, { detail: step }),
    );
    return;
  }

  while (story.step < step) {
    const part = story.parts[story.step];
    if (entries.isPending(part) && !isInViewport(part)) break;

    entries.show(part, "stage");
    story.step += 1;
  }
}

export function createStoryPanels(
  motion: MediaQueryList,
  compactLayout: MediaQueryList,
  isTabletLayout: () => boolean,
  entries: EntryReveals,
) {
  const stories = findStories();
  let releaseFrame = 0;

  function isComplete(story: Story) {
    return story.parts.length
      ? !story.parts.some(entries.isPending)
      : story.step === story.lastStep;
  }

  function releaseStories(past: Story[], anchor: Element | null) {
    const anchorTop = anchor?.getBoundingClientRect().top;
    for (const { section } of past)
      section.setAttribute("data-story-released", "");
    fitToViewport();
    if (!anchor || anchorTop === undefined) return;

    const shift = anchor.getBoundingClientRect().top - anchorTop;
    if (Math.abs(shift) >= 1)
      window.scrollBy({ top: shift, behavior: "instant" });
  }

  function release(reversing = false) {
    const compact = compactLayout.matches;
    if (compact && reversing) return;

    const past = stories.filter((story) => {
      if (!story.tracking || (compact && isComplete(story))) return false;

      const { top, bottom } = story.section.getBoundingClientRect();
      return reversing
        ? isComplete(story) && top < window.innerHeight && bottom > 0
        : bottom <= 0;
    });
    const last = past.at(-1);
    if (!last) return;

    releaseStories(
      past,
      reversing ? last.panel : last.section.nextElementSibling,
    );
  }

  function releaseBefore(target: Element) {
    for (const { section } of stories) {
      if (
        section.compareDocumentPosition(target) &
        Node.DOCUMENT_POSITION_FOLLOWING
      )
        section.setAttribute("data-story-released", "");
    }
  }

  function scheduleRelease(callback: () => void) {
    if (releaseFrame) return;

    releaseFrame = requestAnimationFrame(() => {
      releaseFrame = 0;
      callback();
    });
  }

  function trackStory(story: Story, viewportHeight: number) {
    const releaseOnTablet = story.section.hasAttribute(
      "data-story-release-on-tablet",
    );
    let lastY = window.scrollY;
    return scroll(
      (progress, { y }) => {
        if (y.current > lastY) {
          advance(story, progress, entries);
          if (releaseOnTablet && isTabletLayout() && isComplete(story)) {
            scheduleRelease(() => {
              if (isTabletLayout() && story.tracking)
                releaseStories([story], story.panel);
            });
          }
        } else if (
          y.current < lastY &&
          !compactLayout.matches &&
          isComplete(story)
        ) {
          scheduleRelease(() => release(true));
        }
        lastY = y.current;
      },
      {
        target: story.section,
        offset: ["start start", `end ${viewportHeight}px`],
      },
    );
  }

  function fitToViewport() {
    let flowChanged = false;
    const tablet = isTabletLayout();
    for (const story of stories) {
      const { section, panel, tracking } = story;
      const viewportHeight = Number.parseFloat(
        getComputedStyle(panel).minHeight,
      );
      const canStage = !tablet || section.dataset.story !== "skip-tablet";
      const active =
        canStage &&
        motion.matches &&
        !section.hasAttribute("data-story-released") &&
        (Boolean(tracking) || !isComplete(story)) &&
        panel.offsetHeight <= viewportHeight + FIT_TOLERANCE_PX;
      if (active !== Boolean(tracking)) {
        section.toggleAttribute("data-story-active", active);
        flowChanged = true;
      }

      if (active && tracking?.viewportHeight === viewportHeight) continue;

      tracking?.stop();
      story.tracking = active
        ? { stop: trackStory(story, viewportHeight), viewportHeight }
        : undefined;
    }
    entries.observeFlow(flowChanged);
  }

  function observeSizeChanges() {
    if (!("ResizeObserver" in window)) return;

    const observer = new ResizeObserver(fitToViewport);
    for (const { panel } of stories) observer.observe(panel);
  }

  return {
    fitToViewport,
    observeSizeChanges,
    releaseBefore,
    releasePassed: () => release(),
  };
}
