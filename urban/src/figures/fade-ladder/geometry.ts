import { corners, insetPlan, planOutline, pointsAt, slabOf, type Plan } from "../../components/iso/iso-kit";
import { BASE, BASE_H, CARRIAGE_H, CARRIAGE_Z, COLUMN_D, COLUMN_W, COLUMN_Y, MM_TO_UNITS, P, RAIL, RAIL_H } from "./view";
import { STEPS, xOf } from "./model";

const columnPlan = (index: number): Plan => ({ x: xOf(index) - COLUMN_W / 2, y: COLUMN_Y, w: COLUMN_W, d: COLUMN_D, r: 3 });

export const ART = {
  base: slabOf(BASE, 0, BASE_H, P, 8, 1),
  plate: planOutline(insetPlan(BASE, 8), BASE_H, P),
  screws: pointsAt(corners(BASE, 5).map(([x, y]) => [x, y, BASE_H] as [number, number, number]), P),
  rail: slabOf(RAIL, BASE_H, RAIL_H, P, 6, 0.6),
  columns: STEPS.map((step, index) => slabOf(columnPlan(index), BASE_H, step.mm * MM_TO_UNITS + 3, P, 6, 0.8)),
  carriage: slabOf({ x: -15, y: 47, w: 30, d: 20, r: 3 }, CARRIAGE_Z, CARRIAGE_H, P, 6, 0.8),
  blade: slabOf({ x: -13, y: 33, w: 26, d: 14, r: 1.5 }, CARRIAGE_Z, 5, P, 4, 0.4),
  grip: slabOf({ x: -6, y: 52, w: 12, d: 10, r: 2 }, CARRIAGE_Z + CARRIAGE_H, 5, P, 4, 0.4),
};
