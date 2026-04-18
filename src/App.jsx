import Navbar from "./components/navbar";
import Hero from "./components/hero";
import AboutSection from "./components/AboutSection";
import ExpertiseSection from "./components/ExpertiseSection";
import ServicesSection from "./components/ServicesSection";
import ProcessSection from "./components/ProcessSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="font-sans antialiased">
      <header className="bg-[#1c1e53] text-white px-6 md:px-20 pb-20">
        <Navbar />
        <Hero />
        
        <div className="flex flex-wrap gap-10 items-center opacity-60 mt-16 grayscale hover:grayscale-0 transition-all">
          <img src="/images/Title Wrapper.svg" alt="Title" />
          <img src="/images/Logo (7).svg" alt="Logo" />
          <img src="/images/Logo (8).svg" alt="Logo" />
          <img src="/images/Logo (9).svg" alt="Logo" />
          <img src="/images/Logo (10).svg" alt="Logo" />
          <img src="/images/Logo (11).svg" alt="Logo" />
        </div>
      </header>

      <main className="bg-white text-black">
        <AboutSection />
        <ExpertiseSection />
        <ServicesSection />
        <ProcessSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;