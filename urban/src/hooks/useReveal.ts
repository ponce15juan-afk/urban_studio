import { useEffect, useRef } from "react";

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.setAttribute("data-in", "");
          seen.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    seen.observe(node);
    return () => seen.disconnect();
  }, []);
  return ref;
}
