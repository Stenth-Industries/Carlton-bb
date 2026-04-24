import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Reviews from "./components/Reviews";
import Gallery from "./components/Gallery";
import BookingCTA from "./components/BookingCTA";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import FloatingBook from "./components/FloatingBook";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <About />
        <Reviews />
        <Gallery />
        <BookingCTA />
        <ContactSection />
      </main>
      <Footer />
      <FloatingBook />
    </>
  );
}
