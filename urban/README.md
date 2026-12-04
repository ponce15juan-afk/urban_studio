# Urban Studio — landing (React + Vite + TypeScript)

Pensada para celular. Sin base de datos: el contenido vive en `src/data/content.ts`.

    npm install
    npm run dev
    npm run build

Completar en `src/data/content.ts`: `whatsapp`, `address`, `hours` y `price` de cada servicio.

## Estructura
- `src/sections/`: Header (logo fijo), Hero, Marquee, Services, Degrade, Estilo, Booking, Footer, Dock
- `src/hooks/useScrollMotion.ts`: transición del logo (del centro a la cabecera) y parallax según el scroll
- `src/figures/`: figuras de la skill Anatomy (escalera de degradé y poste de barbería)
- `src/components/iso/`: kit de Anatomy (wheresryan22/anatomy, MIT)
- Tipografías locales con @fontsource: Permanent Marker, Rubik Spray Paint, Barlow Condensed
