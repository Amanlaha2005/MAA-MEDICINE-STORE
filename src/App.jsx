import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustSection from "./components/TrustSection";
import About from "./components/About";
import Services from "./components/Services";
import Doctors from "./components/Doctors";
import WhyChooseUs from "./components/WhyChooseUs";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Enquiry from "./components/Enquiry";
import FloatingButtons from "./components/FloatingButtons";
import Testimonials from "./components/Testimonials";
import MedicineCategories from "./components/MedicineCategories";
import Brands from "./components/Brands";
import EmergencyBanner from "./components/EmergencyBanner";
import FAQ from "./components/FAQ";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustSection />
      <About />
      <Services />
      <Doctors />
      <WhyChooseUs />
      <MedicineCategories />
      <Enquiry />
      <Brands />
      <Gallery />
      <Testimonials />
      <EmergencyBanner />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingButtons/>
    </>
  );
}

export default App;