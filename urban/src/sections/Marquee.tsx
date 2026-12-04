import { SERVICES } from "../data/content";

export function Marquee() {
  const row = [...SERVICES, ...SERVICES, ...SERVICES];
  return (
    <div className="tape" aria-hidden="true">
      <div className="tape-track">
        {row.map((s, i) => <span key={i}>{s.name}</span>)}
      </div>
    </div>
  );
}
