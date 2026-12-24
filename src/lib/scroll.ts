import { LAST, trackAt } from "../three/timeline";

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Scroll the pinned section to a step of the build. */
export function goToStep(step: number) {
  const section = document.getElementById("build");
  if (!section) return;
  const top = section.getBoundingClientRect().top + window.scrollY;
  const pin = section.firstElementChild as HTMLElement;
  const track = section.offsetHeight - pin.offsetHeight;
  const s = step === 0 ? 0 : Math.min(LAST, step + 0.29);
  window.scrollTo({ top: top + trackAt(s) * track, behavior: calm() ? "auto" : "smooth" });
}
