import About from "./components/About";
import ClientReview from "./components/ClientReview";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Services from "./components/Services";
import Statistics from "./components/Statistics";

export default function Home() {
  return (
  <div>
    <Navbar />
    <Hero />
    <Services />
    <About />
    <Statistics />
    <ClientReview />
    <Contact />
    <Footer />
  </div>
  );
}
