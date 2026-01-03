import Hero from "../components/Hero";
import FestCards from "../components/FestCards";
import Bands from "../components/Bands";
import Gallery from "../components/Gallery";
import Sponsors from "../components/Sponsors";
import Contact from "../components/Contact";
import useRouteReset from "../hooks/useRouteReset";
import useScrollReveal from "../hooks/useScrollReveal";

export default function Home({ onFestOpen, onLightboxOpen }) {
  useRouteReset();
  useScrollReveal();

  return (
    <main>
      <Hero />
      <FestCards onOpen={onFestOpen} />
      <Bands />
      <Gallery onOpen={onLightboxOpen} />
      <Sponsors />
      <Contact />
    </main>
  );
}
