import { corners, cylinder, insetPlan, iso, knurl, pathOf, planOutline, pointsAt, slabOf, towardViewer, type Flat } from "../../components/iso/iso-kit";
import { BASE, BASE_H, CAP_H, CAP_R, FINIAL_H, FINIAL_Z, GLASS_H, GLASS_R, GLASS_Z0, GLASS_Z1, P, TOP_CAP_Z } from "./view";
import { STRIPES } from "./model";

export const ART = {
  base: slabOf(BASE, 0, BASE_H, P, 8, 1),
  plate: planOutline(insetPlan(BASE, 9), BASE_H, P),
  screws: pointsAt(corners(BASE, 5).map(([x, y]) => [x, y, BASE_H] as [number, number, number]), P),
  lowerCap: cylinder(0, 0, CAP_R, BASE_H, CAP_H, P, 40, 1),
  lowerKnurl: knurl(0, 0, CAP_R, BASE_H, BASE_H + CAP_H, 36, P),
  glass: cylinder(0, 0, GLASS_R, GLASS_Z0, GLASS_H, P, 56),
  upperCap: cylinder(0, 0, CAP_R, TOP_CAP_Z, CAP_H, P, 40, 1),
  upperKnurl: knurl(0, 0, CAP_R, TOP_CAP_Z, TOP_CAP_Z + CAP_H, 36, P),
  finial: cylinder(0, 0, 9, FINIAL_Z, FINIAL_H, P, 24, 1),
};

const [viewX, viewY] = towardViewer(P);
const STEPS = 72;
const TWIST = (Math.PI * 2) / 120;

export function stripesAt(phase: number): string[] {
  return Array.from({ length: STRIPES }, (_, index) => {
    const runs: string[] = [];
    let run: Flat[] = [];
    for (let step = 0; step <= STEPS; step++) {
      const z = GLASS_Z0 + (GLASS_H * step) / STEPS;
      const angle = phase + (index * Math.PI * 2) / STRIPES + (z - GLASS_Z0) * TWIST;
      const c = Math.cos(angle);
      const s = Math.sin(angle);
      if (c * viewX + s * viewY > 0.03) run.push(iso([GLASS_R * c, GLASS_R * s, z], P));
      else {
        if (run.length > 1) runs.push(pathOf(run));
        run = [];
      }
    }
    if (run.length > 1) runs.push(pathOf(run));
    return runs.join("");
  });
}

export const STRIPE_TONES = ["red", "mid", "blue", "mid"] as const;
export { GLASS_Z1 };
