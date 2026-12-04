import { Plate } from "../../components/iso/react/draw";
import { PoleLive } from "./live";
import { IDLE_SPEED, readoutOf } from "./model";

export function BarberPoleFigure() {
  return (
    <div className="iso pole" data-theme="light">
      <Plate
        fig="Fig 1"
        title="Poste de barbería"
        hint="Scrolleá o pasá el mouse: gira más rápido"
        readout={readoutOf(IDLE_SPEED)}
        caption="Las franjas son hélices sobre el vidrio. Un solo ángulo de fase las mueve y marca el contador."
      >
        <PoleLive />
      </Plate>
    </div>
  );
}
