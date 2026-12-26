import { useEffect } from "react";
const bound = (num: number) => Math.max(0, Math.min(1, num));
export function useMotion(paused: boolean) {
  useEffect(() => {
    const about = document.getElementById("about");
    const lift = document.getElementById("heavy");
    const work = document.getElementById("process");
    const cable = about?.querySelector<HTMLElement>(".lower");
    const steps = Array.from(work?.querySelectorAll("li") ?? []);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const draw = () => {
      frame = 0;
      const h = window.innerHeight;
      const box = about?.getBoundingClientRect();
      const crane = lift?.getBoundingClientRect();
      const area = work?.getBoundingClientRect();
      const list = steps.map((step) => step.getBoundingClientRect().top);
      const still = media.matches || paused;
      if (area) work?.classList.toggle("offscreen", area.top > h || area.bottom < 0);
      const fall = still || !box ? 1 : bound((h - box.top) / (h * 0.55));
      if (cable) cable.style.transform = "translate3d(0," + -65 * (1 - fall) ** 2 + "%,0)";
      const shift = still || !crane ? 0 : bound((h - crane.top) / (h + crane.height)) - 0.5;
      lift?.style.setProperty("--shift", shift * 12 + "%");
      const current = still
        ? steps.length - 1
        : Math.max(0, list.filter((top) => top < h * 0.62).length - 1);
      steps.forEach((e, i) => e.classList.toggle("lit", current >= i));
    };
    const update = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, { passive: true });
    media.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      media.removeEventListener("change", update);
    };
  }, [paused]);
}
