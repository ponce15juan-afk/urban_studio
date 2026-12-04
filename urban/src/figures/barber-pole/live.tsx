"use client";
import { useRef } from "react";
import { Dots, IsoFigure, Line, Solid } from "../../components/iso/react/draw";
import { follow, useInView, useLoop, useReadout } from "../../components/iso/react/live";
import { ART, STRIPE_TONES, stripesAt } from "./geometry";
import { HOVER_SPEED, IDLE_SPEED, readoutOf } from "./model";
import { HEIGHT, WIDTH } from "./view";

export function PoleLive() {
  const { anchor, say } = useReadout<SVGGElement>();
  const inView = useInView(anchor);
  const stripes = useRef<Array<SVGPathElement | null>>([]);
  const state = useRef({ phase: 0, speed: IDLE_SPEED, target: IDLE_SPEED, floor: IDLE_SPEED });

  useLoop((dt, calm) => {
    const s = state.current;
    if (calm) return false;
    s.target = Math.max(s.floor, IDLE_SPEED + Math.abs(parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--vel")) || 0) * 6);
    s.speed = follow(s.speed, s.target, dt, 0.35);
    s.phase += s.speed * dt;
    stripesAt(s.phase).forEach((d, i) => stripes.current[i]?.setAttribute("d", d));
    say(readoutOf(s.speed));
    return true;
  }, inView);

  const rest = stripesAt(0);
  const faster = () => (state.current.floor = HOVER_SPEED);
  const calmer = () => (state.current.floor = IDLE_SPEED);

  return (
    <IsoFigure width={WIDTH} height={HEIGHT} label="Poste de barbero isométrico con franjas que giran" className="pole-fig">
      <g ref={anchor} onPointerEnter={faster} onPointerLeave={calmer} onFocus={faster} onBlur={calmer} tabIndex={0}>
        <Solid paths={ART.base} tone="lo" halo />
        <Line d={ART.plate} tone="faint" />
        <Dots points={ART.screws} size={0.9} tone="mid" />
        <Solid paths={ART.lowerCap} tone="mid" inner={<Line d={ART.lowerKnurl} tone="lo" />} />
        <Solid paths={ART.glass} tone="hi" lit />
        {rest.map((d, i) => (
          <path key={i} ref={(el) => { stripes.current[i] = el; }} className="iso-line stripe" data-tone={STRIPE_TONES[i]} d={d} />
        ))}
        <Solid paths={ART.upperCap} tone="mid" inner={<Line d={ART.upperKnurl} tone="lo" />} />
        <Solid paths={ART.finial} tone="hi" />
      </g>
    </IsoFigure>
  );
}
