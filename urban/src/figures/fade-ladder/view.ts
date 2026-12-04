import { fitProjection, type Plan, type Point3 } from "../../components/iso/iso-kit";

export const WIDTH = 640;
export const HEIGHT = 420;
export const BASE: Plan = { x: -126, y: -34, w: 252, d: 112, r: 9 };
export const BASE_H = 8;
export const COLUMN_W = 22;
export const COLUMN_D = 44;
export const COLUMN_Y = -24;
export const MM_TO_UNITS = 3.2;
export const RAIL: Plan = { x: -118, y: 52, w: 236, d: 10, r: 3 };
export const RAIL_H = 4;
export const CARRIAGE_Z = BASE_H + RAIL_H - 1;
export const CARRIAGE_H = 12;

const bounds: Point3[] = [[-126, -34, 0], [126, -34, 0], [126, 78, 0], [-126, 78, 0], [-126, -34, 80], [126, -34, 80]];
export const P = fitProjection(bounds, WIDTH, HEIGHT, { pad: 34, azimuth: 40 });
