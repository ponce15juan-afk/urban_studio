import { useState } from "react";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { Marquee } from "./sections/Marquee";
import { Services } from "./sections/Services";
import { Degrade } from "./sections/Degrade";
import { Estilo } from "./sections/Estilo";
import { Booking } from "./sections/Booking";
import { Footer } from "./sections/Footer";
import { Dock } from "./sections/Dock";
import { useScrollMotion } from "./hooks/useScrollMotion";

export default function App() {
  const [service, setService] = useState("");
  useScrollMotion();
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Services onPick={setService} />
        <Degrade />
        <Estilo />
        <Booking service={service} />
      </main>
      <Footer />
      <Dock />
    </>
  );
}
