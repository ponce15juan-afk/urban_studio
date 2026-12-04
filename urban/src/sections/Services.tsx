import { SERVICES } from "../data/content";
import { priceOf } from "../lib/format";
import { useReveal } from "../hooks/useReveal";
import { Title } from "../components/Title";

export function Services({ onPick }: { onPick: (name: string) => void }) {
  const list = useReveal<HTMLUListElement>();
  return (
    <section id="servicios" className="block">
      <Title>Servicios</Title>
      <p className="note">Tocá un servicio y reservá.</p>
      <ul ref={list} className="rows">
        {SERVICES.map((s, i) => (
          <li key={s.id} style={{ "--i": i } as React.CSSProperties}>
            <a href="#reservas" onClick={() => onPick(s.name)}>
              <span className="r-name">{s.name}</span>
              <span className="r-price">{priceOf(s)}</span>
              <span className="r-detail">{s.detail}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
