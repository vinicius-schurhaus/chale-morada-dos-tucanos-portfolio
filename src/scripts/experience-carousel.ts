import { waitForScrollReset } from "./scroll-reset";
import { storyStepEvent } from "./story-panels";

export function initializeExperienceCarousels() {
  for (const carousel of document.querySelectorAll(
    "[data-experience-carousel]",
  )) {
    const scrollViewport = carousel.querySelector<HTMLElement>(
      "[data-carousel-viewport]",
    );
    const controls = carousel.querySelector<HTMLElement>(
      "[data-carousel-controls]",
    );
    const previousButton =
      carousel.querySelector<HTMLButtonElement>("[data-previous]");
    const nextButton = carousel.querySelector<HTMLButtonElement>("[data-next]");
    const slideIndexLabel = carousel.querySelector<HTMLElement>(
      "[data-carousel-position]",
    );

    if (
      !scrollViewport ||
      !controls ||
      !previousButton ||
      !nextButton ||
      !slideIndexLabel
    )
      continue;

    const lastIndex = scrollViewport.children.length - 1;
    const story = carousel.closest<HTMLElement>("[data-story]");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const currentIndex = () => {
      const scrollIndex = Math.round(
        scrollViewport.scrollLeft / scrollViewport.clientWidth,
      );
      return Math.max(0, Math.min(lastIndex, scrollIndex));
    };

    const updateControls = () => {
      const index = currentIndex();
      const current = String(index + 1);
      if (slideIndexLabel.textContent !== current)
        slideIndexLabel.textContent = current;
      previousButton.setAttribute("aria-disabled", String(index === 0));
      nextButton.setAttribute("aria-disabled", String(index === lastIndex));
    };

    const showSlide = (index: number) => {
      scrollViewport.scrollTo({
        left: index * scrollViewport.clientWidth,
        behavior: reducedMotion.matches ? "auto" : "smooth",
      });
    };

    const advanceWithStory = (index: number) => {
      if (index > currentIndex()) showSlide(index);
    };

    const moveBy = (step: number) => {
      const index = currentIndex();
      const destination = Math.max(0, Math.min(lastIndex, index + step));
      if (destination !== index) showSlide(destination);
    };

    previousButton.addEventListener("click", () => moveBy(-1));
    nextButton.addEventListener("click", () => moveBy(1));
    scrollViewport.addEventListener("scroll", updateControls, {
      passive: true,
    });
    story?.addEventListener(storyStepEvent, (event) =>
      advanceWithStory(event.detail),
    );
    scrollViewport.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

      event.preventDefault();
      moveBy(event.key === "ArrowLeft" ? -1 : 1);
    });

    controls.hidden = false;
    carousel.setAttribute("data-carousel-ready", "");
    updateControls();

    waitForScrollReset(() => {
      scrollViewport.scrollTo({ left: 0, behavior: "instant" });
      updateControls();
    });
  }
}
