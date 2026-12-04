import cliente from "../assets/cliente.webp";
import barrio from "../assets/barrio.webp";
import { Title } from "../components/Title";

const ITEMS = [
  { src: cliente, alt: "Cliente con corte texturizado en tono platinado frente a una pared de mármol", tag: "Color y textura", w: 900, h: 1600 },
  { src: barrio, alt: "Plaza y tanque de agua del barrio", tag: "Nuestro barrio", w: 1000, h: 1333 },
];

export function Estilo() {
  return (
    <section id="estilo" className="block estilo">
      <Title>El estilo</Title>
      <ul className="gallery">
        {ITEMS.map((item) => (
          <li key={item.tag}>
            <figure>
              <img src={item.src} alt={item.alt} width={item.w} height={item.h} loading="lazy" />
              <figcaption className="sticker">{item.tag}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
