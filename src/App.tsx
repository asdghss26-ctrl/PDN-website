import { useEffect, useState } from "react";
import { Build } from "./components/Build";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Nav } from "./components/Nav";
import { Planner } from "./components/Planner";
import { Process } from "./components/Process";
import { START } from "./lib/plan";

const BROWSER_BAR: Record<string, string> = {
  day: "#c6d6c9",
  nil: "#c6d6c9",
  night: "#0c1916",
  paper: "#eef3ec",
  door: "#1d4d3f",
};

/** Tell the top bar which section it is lying over, so its colours always match. */
function useTone() {
  useEffect(() => {
    let queued = 0;
    const read = () => {
      queued = 0;
      for (const el of document.querySelectorAll<HTMLElement>("main [data-tone], footer")) {
        const r = el.getBoundingClientRect();
        if (r.top <= 36 && r.bottom > 36) {
          const tone = el.dataset.tone ?? "day";
          document.documentElement.setAttribute("data-tone", tone);
          document.querySelector('meta[name="theme-color"]')?.setAttribute("content", BROWSER_BAR[tone]);
          return;
        }
      }
    };
    const queue = () => {
      if (!queued) queued = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    window.addEventListener("tonechange", queue);
    return () => {
      cancelAnimationFrame(queued);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      window.removeEventListener("tonechange", queue);
    };
  }, []);
}

export default function App() {
  const [plan, setPlan] = useState(START);
  useTone();

  return (
    <>
      <Nav />
      <main>
        <Build />
        <Planner plan={plan} onChange={setPlan} />
        <Process />
        <Contact plan={plan} />
      </main>
      <Footer />
    </>
  );
}
