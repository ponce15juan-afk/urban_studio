export const STRIPES = 4;
export const IDLE_SPEED = 1;
export const HOVER_SPEED = 3.2;

export const rpmOf = (radiansPerSecond: number) => (radiansPerSecond * 60) / (Math.PI * 2);
export const readoutOf = (radiansPerSecond: number) => `${rpmOf(radiansPerSecond).toFixed(1)} giros/min`;
