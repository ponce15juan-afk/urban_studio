import type { ReactNode } from "react";
import { useReveal } from "../hooks/useReveal";

export function Title({ children }: { children: ReactNode }) {
  const ref = useReveal<HTMLHeadingElement>();
  return (
    <h2 ref={ref} className="title">
      {children}
      <svg className="scribble" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M2 8 C40 2, 80 12, 120 5 S180 3, 198 7" pathLength={1} />
      </svg>
    </h2>
  );
}
