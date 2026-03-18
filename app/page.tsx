import Hero from "@/components/sections/Hero";
import ChiSiamo from "@/components/sections/ChiSiamo";
import Prodotti from "@/components/sections/Prodotti";
import Servizi from "@/components/sections/Servizi";
import Recensioni from "@/components/sections/Recensioni";
import Contatti from "@/components/sections/Contatti";

export default function Home() {
  return (
    <>
      {/* Hero - Full viewport, dark background with animated elements */}
      <Hero />

      {/* Chi Siamo - Dark background, split layout */}
      <ChiSiamo />

      {/* Prodotti - Light background for contrast */}
      <Prodotti />

      {/* Servizi - Dark background */}
      <Servizi />

      {/* Recensioni - Gold gradient background */}
      <Recensioni />

      {/* Contatti - Dark background with form */}
      <Contatti />
    </>
  );
}
