import type { Service } from "../data/content";

const money = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });
export const priceOf = (service: Service) => (service.price === undefined ? "Consultar" : money.format(service.price));
