import Revolve from "./components/Revolve";
import About from "./components/About";
import Services from "./components/Services";
import CaseStudies from "./components/CaseStudies";
import Process from "./components/Process";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Revolve />
      <About />
      <Services />
      <CaseStudies />
      <Process />
      <Footer />
    </main>
  );
}
