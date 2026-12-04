import { useEffect } from "react";

const clamp = (value: number) => Math.max(0, Math.min(1, value));

export function useScrollMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const logo = document.querySelector<HTMLElement>(".logo-fixed");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let last = window.scrollY;
    let velocity = 0;
    let frame = 0;
    const tick = () => {
      const y = window.scrollY;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      velocity += (clamp((Math.abs(y - last)) / 60) * Math.sign(y - last) - velocity) * 0.12;
      last = y;
      const p = clamp(y / (vh * 0.75));
      const e = p * p * (3 - 2 * p);
      if (logo) {
        const w = logo.offsetWidth;
        const h = logo.offsetHeight;
        const x0 = (vw - w) / 2;
        const y0 = vh * 0.38 - h / 2;
        const dock = Math.max(0.1, Math.min(1, (vw < 520 ? 118 : 150) / w));
        const x1 = 14;
        const y1 = (66 - h * dock) / 2;
        root.style.setProperty("--lx", `${(x0 + (x1 - x0) * e).toFixed(1)}px`);
        root.style.setProperty("--ly", `${(y0 + (y1 - y0) * e).toFixed(1)}px`);
        root.style.setProperty("--ls", (1 + (dock - 1) * e).toFixed(4));
      }
      root.style.setProperty("--hp", e.toFixed(3));
      root.style.setProperty("--sy", y.toFixed(1));
      root.style.setProperty("--vel", calm ? "0" : velocity.toFixed(3));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
}
