import { useEffect, useState, type ChangeEvent } from "react";
import { BUSINESS, SERVICES } from "../data/content";
import { whatsappUrl } from "../lib/whatsapp";
import { BarberPoleFigure } from "../figures/barber-pole/figure";
import { Title } from "../components/Title";

const empty = { name: "", service: SERVICES[0].name, day: "", time: "" };

export function Booking({ service }: { service: string }) {
  const [data, setData] = useState({ ...empty, service: service || empty.service });
  useEffect(() => { if (service) setData((d) => ({ ...d, service })); }, [service]);
  const set = (key: keyof typeof empty) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setData({ ...data, [key]: e.target.value });
  const ready = Boolean(data.name.trim() && data.day.trim() && data.time.trim());

  return (
    <section id="reservas" className="block booking">
      <div className="booking-form">
        <Title>Reservá tu turno</Title>
        <p>Completá los datos y se abre WhatsApp con el mensaje listo.</p>
        <div className="form">
          <label>Nombre<input value={data.name} onChange={set("name")} autoComplete="given-name" /></label>
          <label>Servicio
            <select value={data.service} onChange={set("service")}>
              {SERVICES.map((s) => <option key={s.id}>{s.name}</option>)}
            </select>
          </label>
          <div className="two">
            <label>Día<input value={data.day} onChange={set("day")} placeholder="Ej: sábado 14" /></label>
            <label>Hora<input value={data.time} onChange={set("time")} placeholder="Ej: 16:30" /></label>
          </div>
          <a className="cta" aria-disabled={!ready} href={ready ? whatsappUrl(data) : undefined} target="_blank" rel="noreferrer"><span>Enviar por WhatsApp</span></a>
        </div>
        <dl className="info">
          <div><dt>Ubicación</dt><dd>{BUSINESS.address}</dd></div>
          {BUSINESS.hours.map((h) => <div key={h.days}><dt>{h.days}</dt><dd>{h.time}</dd></div>)}
        </dl>
      </div>
      <BarberPoleFigure />
    </section>
  );
}
