import { BUSINESS } from "../data/content";

export interface BookingRequest { name: string; service: string; day: string; time: string }

export function whatsappUrl({ name, service, day, time }: BookingRequest) {
  const text = `Hola Urban Studio, soy ${name}. Quiero reservar ${service} el ${day} a las ${time}.`;
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`;
}
