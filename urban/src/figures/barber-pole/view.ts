import { fitProjection, type Plan, type Point3 } from "../../components/iso/iso-kit";

export const WIDTH = 520;
export const HEIGHT = 600;

export const BASE: Plan = { x: -62, y: -62, w: 124, d: 124, r: 9 };
export const BASE_H = 8;
export const CAP_R = 29;
export const CAP_H = 10;
export const GLASS_R = 22;
export const GLASS_Z0 = BASE_H + CAP_H;
export const GLASS_H = 150;
export const GLASS_Z1 = GLASS_Z0 + GLASS_H;
export const TOP_CAP_Z = GLASS_Z1;
export const FINIAL_Z = TOP_CAP_Z + CAP_H;
export const FINIAL_H = 14;
export const TOP = FINIAL_Z + FINIAL_H;

const bounds: Point3[] = [[-62, -62, 0], [62, -62, 0], [62, 62, 0], [-62, 62, 0], [0, 0, TOP]];
export const P = fitProjection(bounds, WIDTH, HEIGHT, { pad: 40 });
