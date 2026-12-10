import "./st.css";
import Preloader from "./st/Preloader";
import SmoothScroll from "./st/SmoothScroll";
import Reveals from "./st/Reveals";
import Cursor from "./st/Cursor";
import MenuTab from "./st/MenuTab";
import MiniLogo from "./st/MiniLogo";
import Hero from "./st/Hero";
import WaveBand from "./st/WaveBand";
import ServiceSlider from "./st/ServiceSlider";
import GiantPin from "./st/GiantPin";
import WorkWall from "./st/WorkWall";
import MakeItStick from "./st/MakeItStick";
import Footer from "./st/Footer";

export default function Home() {
  return (
    <main className="st">
      <Preloader />
      <SmoothScroll />
      <Reveals />
      <Cursor />
      <MenuTab />
      <MiniLogo />
      <Hero />
      <WaveBand />
      <ServiceSlider />
      <GiantPin />
      <WorkWall />
      <MakeItStick />
      <Footer />
    </main>
  );
}
