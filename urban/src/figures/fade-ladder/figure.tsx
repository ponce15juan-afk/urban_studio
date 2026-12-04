import { Plate } from "../../components/iso/react/draw";
import { LadderLive } from "./live";
import { readoutOf, xOf } from "./model";

export function FadeLadderFigure() {
  return (
    <div className="iso ladder" data-theme="light">
      <Plate
        fig="Fig 1"
        title="El degradé"
        hint="Scrolleá o usá ← →"
        readout={readoutOf(xOf(0))}
        caption="Un fade es una escalera de largos. La cuchilla recorre seis alturas, de piel a 19 mm."
      >
        <LadderLive />
      </Plate>
    </div>
  );
}
