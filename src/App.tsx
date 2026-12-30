import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { TrustIndicators } from "./components/TrustIndicators";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Doctors } from "./components/Doctors";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { Gallery } from "./components/Gallery";
import { Testimonials } from "./components/Testimonials";
import { AppointmentForm } from "./components/AppointmentForm";
import { FAQ } from "./components/FAQ";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  const [selectedTreatment, setSelectedTreatment] = useState("");

  return (
    <div className="min-h-screen bg-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <TrustIndicators />
        <About />
        <Services onSelectTreatment={setSelectedTreatment} />
        <Doctors />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <AppointmentForm preselectedTreatment={selectedTreatment} />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;