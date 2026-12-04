export const STEPS = [
  { label: "Al 0", mm: 1 },
  { label: "3 mm", mm: 3 },
  { label: "6 mm", mm: 6 },
  { label: "10 mm", mm: 10 },
  { label: "13 mm", mm: 13 },
  { label: "19 mm", mm: 19 },
] as const;

export const GAP = 32;
export const RANGE = GAP * (STEPS.length - 1);
export const xOf = (index: number) => -RANGE / 2 + index * GAP;
export const clamp01 = (value: number) => Math.max(0, Math.min(1, value));
export const indexAt = (offset: number) => Math.round(clamp01((offset + RANGE / 2) / RANGE) * (STEPS.length - 1));
export const readoutOf = (offset: number) => {
  const step = STEPS[indexAt(offset)];
  return `${step.label} · ${step.mm === 1 ? "piel" : "largo " + step.mm + " mm"}`;
};
