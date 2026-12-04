import { BUSINESS } from "../data/content";

export function Footer() {
  return (
    <footer className="site-footer">
      <span>{BUSINESS.name} · {BUSINESS.tagline}</span>
      <a href={BUSINESS.atomUrl} target="_blank" rel="noreferrer">Más información</a>
    </footer>
  );
}
