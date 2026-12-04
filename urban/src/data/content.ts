export const BUSINESS = {
  name: "Urban Studio",
  tagline: "Barbería urbana",
  whatsapp: "549XXXXXXXXXX",
  atomUrl: "https://www.atom.bio/urbanstudiobarberia",
  address: "Dirección a confirmar",
  hours: [{ days: "Horarios", time: "A confirmar" }],
};

export interface Service { id: string; name: string; detail: string; price?: number }

export const SERVICES: Service[] = [
  { id: "corte", name: "Corte", detail: "Clásico o moderno, a tijera y máquina." },
  { id: "fade", name: "Fade", detail: "Degradé limpio, de piel a largo." },
  { id: "barba", name: "Barba", detail: "Perfilado, recorte y terminación." },
  { id: "corte-barba", name: "Corte + barba", detail: "El combo completo en un turno." },
  { id: "diseno", name: "Diseños", detail: "Líneas y dibujos a pulso." },
  { id: "color", name: "Platinado y color", detail: "Decoloración y matiz para cambiar de look." },
];
