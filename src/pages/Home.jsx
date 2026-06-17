import Hero from "../sections/home/Hero";
import About from "../pages/About";
import HowItWorks from "../sections/home/HowItWorks";
import WinnersCarousel from "../sections/home/WinnersCarousel";
import Stats from "../sections/home/Stats";

function Home() {
  return (
    <>
      <Hero />
      <About />
      <HowItWorks />
      <WinnersCarousel />
      <Stats />
    </>
  );
}

export default Home;