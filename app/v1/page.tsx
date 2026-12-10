import Nav from "../components/Nav";
import Revolve from "../components/Revolve";
import ServicesList from "../components/ServicesList";
import Steps3D from "../components/Steps3D";
import Cases3D from "../components/Cases3D";
import Footer from "../components/Footer";

/** The previous homepage design, kept for reference. */
export default function HomeV1() {
  return (
    <>
      <Nav />
      <main>
        <Revolve />
        <ServicesList />
        <Steps3D />
        <Cases3D />
        <Footer />
      </main>
    </>
  );
}
