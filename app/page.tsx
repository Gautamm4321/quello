import Revolve from "./components/Revolve";
import ServicesList from "./components/ServicesList";
import Steps3D from "./components/Steps3D";
import Cases3D from "./components/Cases3D";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Revolve />
      <ServicesList />
      <Steps3D />
      <Cases3D />
      <Footer />
    </main>
  );
}
