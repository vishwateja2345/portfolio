import { flushSync } from "react-dom";

const NAME = "project-image";

/** Browsers without view transitions, and people who prefer less motion, get the plain dialog. */
export const canMorph = () =>
  Boolean(document.startViewTransition) && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Applies a state change that hands the picture from the card `image` to the dialog. */
export function morphOpen(image, update) {
  if (!canMorph()) return update();
  image.style.viewTransitionName = NAME;
  document.startViewTransition(() => {
    image.style.viewTransitionName = "";
    flushSync(update);
  });
}

/** Applies a state change that hands the picture from the dialog back to the card `image`. */
export function morphClose(image, update) {
  if (!canMorph()) return update();
  const transition = document.startViewTransition(() => {
    flushSync(update);
    image.style.viewTransitionName = NAME;
  });
  const clear = () => (image.style.viewTransitionName = "");
  transition.finished.then(clear, clear);
}
