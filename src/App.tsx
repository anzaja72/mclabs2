import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Developer from "./components/Developer";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import { Sparkles, X, Shield, ArrowRight } from "lucide-react";

export default function App() {
  const [showBanner, setShowBanner] = useState(true);

  const handleNavigateToSection = (sectionId: string) => {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 selection:bg-indigo-100 selection:text-indigo-900 font-sans antialiased">
      
      {/* Dynamic Announcement Top Banner */}
      {showBanner && (
        <div className="relative z-50 bg-slate-900 text-white px-4 py-2.5 text-center text-xs font-semibold flex items-center justify-center gap-2">
          <Sparkles className="h-4 w-4 text-indigo-400 shrink-0 animate-pulse" />
          <span>
            🎁 Oferta de Lanzamiento: Obtén <strong className="text-indigo-400 font-extrabold">30 créditos gratis</strong> al registrarte hoy, sin ingresar tarjeta de crédito.
          </span>
          <a
            href="https://tools.mcconsultorias.com.co/login"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-indigo-400 font-bold ml-2 shrink-0 inline-flex items-center gap-0.5"
          >
            <span>Crear cuenta gratis</span>
            <ArrowRight className="h-3 w-3" />
          </a>
          <button
            onClick={() => setShowBanner(false)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white shrink-0 cursor-pointer"
            aria-label="Cerrar aviso"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Sticky Navigation Header */}
      <Header onNavigateToSection={handleNavigateToSection} />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero onNavigateToSection={handleNavigateToSection} />

        {/* Dynamic Social Trust Ribbon */}
        <div className="bg-slate-900 text-white py-4 overflow-hidden border-y border-slate-800">
          <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>
              <span className="text-slate-300 font-medium">Compatible con los principales softwares contables:</span>
              <strong className="text-white font-extrabold">Siigo, Alegra, World Office, Helisa</strong>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>
              <span className="text-slate-300 font-medium">Protección de Datos:</span>
              <strong className="text-indigo-400 font-bold flex items-center gap-1">
                <Shield className="h-3.5 w-3.5" /> Escudo de Privacidad de MC Labs
              </strong>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>
              <span className="text-slate-300 font-medium">Resultados:</span>
              <strong className="text-white font-extrabold">Descargables en Excel y PDF</strong>
            </div>
          </div>
        </div>

        {/* 6 Capabilities Interactive Playground Section */}
        <Features />

        {/* How it works (3 step plan) */}
        <HowItWorks />

        {/* Pricing Table & Interactive Slider Calculator */}
        <Pricing />

        {/* Developer Profile Section */}
        <Developer />

        {/* FAQ Section */}
        <FAQ />
      </main>

      {/* Footer Section */}
      <Footer onNavigateToSection={handleNavigateToSection} />
    </div>
  );
}
