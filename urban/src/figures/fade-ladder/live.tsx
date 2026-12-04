"use client";
import { useEffect, useRef } from "react";
import { Dots, IsoFigure, Line, Solid } from "../../components/iso/react/draw";
import { follow, useInView, useLoop, useReadout } from "../../components/iso/react/live";
import { translateAlong } from "../../components/iso/iso-kit";
import { ART } from "./geometry";
import { RANGE, STEPS, clamp01, indexAt, readoutOf, xOf } from "./model";
import { HEIGHT, P, WIDTH } from "./view";

export function LadderLive() {
  const { anchor, say } = useReadout<SVGGElement>();
  const inView = useInView(anchor);
  const carriage = useRef<SVGGElement>(null);
  const columns = useRef<Array<SVGGElement | null>>([]);
  const state = useRef({ offset: xOf(0), target: xOf(0), active: -1, manual: false });

  const scrub = () => {
    const scene = anchor.current?.closest(".ladder-scene");
    if (!scene || state.current.manual) return;
    const box = scene.getBoundingClientRect();
    const travel = box.height - window.innerHeight;
    const progress = clamp01(travel > 0 ? -box.top / travel : 0);
    state.current.target = -RANGE / 2 + progress * RANGE;
  };

  const kick = useLoop((dt, calm) => {
    const s = state.current;
    scrub();
    s.offset = follow(s.offset, s.target, dt, 0.28, calm);
    carriage.current?.setAttribute("transform", translateAlong(P, [s.offset, 0, 0]));
    const index = indexAt(s.offset);
    if (index !== s.active) {
      s.active = index;
      columns.current.forEach((node, i) => node?.querySelector(".iso-solid")?.toggleAttribute("data-lit", i === index));
    }
    say(readoutOf(s.offset));
    return Math.abs(s.target - s.offset) > 0.05 || s.manual === false;
  }, inView);

  useEffect(() => {
    const wake = () => kick();
    window.addEventListener("scroll", wake, { passive: true });
    return () => window.removeEventListener("scroll", wake);
  }, [kick]);

  const onKey = (event: React.KeyboardEvent) => {
    const s = state.current;
    const move = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!move) return;
    event.preventDefault();
    s.manual = true;
    s.target = xOf(Math.max(0, Math.min(STEPS.length - 1, indexAt(s.target) + move)));
    kick();
  };

  return (
    <IsoFigure width={WIDTH} height={HEIGHT} label="Escalera de degradé: seis columnas de largo creciente y una cuchilla sobre un riel" className="ladder-fig">
      <g ref={anchor} tabIndex={0} onKeyDown={onKey}>
        <Solid paths={ART.base} tone="lo" halo />
        <Line d={ART.plate} tone="faint" />
        <Dots points={ART.screws} size={0.9} tone="mid" />
        <Solid paths={ART.rail} tone="mid" />
        {ART.columns.map((paths, i) => (
          <g key={i} ref={(el) => { columns.current[i] = el; }}>
            <Solid paths={paths} tone="hi" />
          </g>
        ))}
        <g ref={carriage}>
          <Solid paths={ART.carriage} tone="mid" />
          <Solid paths={ART.grip} tone="hi" lit />
          <Solid paths={ART.blade} tone="hi" />
        </g>
      </g>
    </IsoFigure>
  );
}
