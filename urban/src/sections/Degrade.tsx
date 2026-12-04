import { FadeLadderFigure } from "../figures/fade-ladder/figure";
import { Title } from "../components/Title";

export function Degrade() {
  return (
    <section id="degrade" className="ladder-scene">
      <div className="ladder-stick">
        <div className="ladder-copy">
          <Title>De piel a largo</Title>
          <p>Cada fade es una escalera de largos. Seguí bajando y mirá cómo la cuchilla recorre las alturas.</p>
        </div>
        <FadeLadderFigure />
      </div>
    </section>
  );
}
