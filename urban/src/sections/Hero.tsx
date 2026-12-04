import { Veins } from "../components/Veins";

export function Hero() {
  return (
    <section id="inicio" className="hero">
      <Veins />
      <div className="hero-copy">
        <p className="tagline">Barbería urbana</p>
        <span className="hint">Deslizá <b aria-hidden="true">↓</b></span>
      </div>
    </section>
  );
}
