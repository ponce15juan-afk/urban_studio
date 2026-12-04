const PATHS = [
  "M300 0 L280 90 L310 160 L270 250 L290 330 L250 420 L270 520 L240 600",
  "M280 90 L220 120 L200 190",
  "M270 250 L330 280 L360 350",
  "M250 420 L190 450 L170 540",
  "M310 160 L360 140 L390 90",
  "M60 40 L90 130 L50 220 L80 300 L40 400",
  "M90 130 L150 160 L170 240",
];

export function Veins() {
  return (
    <svg className="veins" viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {PATHS.map((d, i) => <path key={i} className="vein" d={d} pathLength={1} />)}
    </svg>
  );
}
