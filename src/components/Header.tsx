import { useState } from "react";
import { Terminal, Menu, X, ArrowUpRight, Shield, Database } from "lucide-react";

interface HeaderProps {
  onNavigateToSection: (sectionId: string) => void;
}

export default function Header({ onNavigateToSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Funcionalidades", id: "funcionalidades" },
    { label: "¿Cómo Funciona?", id: "como-funciona" },
    { label: "Precios y Oferta", id: "precios" },
    { label: "Preguntas Frecuentes", id: "faq" },
  ];

  return (
    <header id="header-nav" className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Brand Logo */}
        <div 
          className="flex cursor-pointer items-center gap-2.5 transition-opacity hover:opacity-90"
          onClick={() => onNavigateToSection("hero")}
        >
          <div className="relative h-10 w-10 flex items-center justify-center shrink-0">
            <img 
              src="https://i.imgur.com/05fG7u7.png" 
              alt="MC Labs Logo" 
              className="h-10 w-10 object-contain" 
              referrerPolicy="no-referrer"
              onError={(e) => {
                // If direct PNG fails, try the page PNG extension or show custom SVG
                const img = e.currentTarget;
                if (!img.src.includes("imgur.com/05fG7u7.png")) {
                  img.src = "https://imgur.com/05fG7u7.png";
                } else {
                  img.style.display = "none";
                  const svg = img.nextElementSibling as HTMLElement;
                  if (svg) svg.style.display = "block";
                }
              }}
            />
            <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
              {/* Arcs (Azul del logo #29ABE2) */}
              <path d="M6 20C6 12.268 12.268 6 20 6C27.732 6 34 12.268 34 20" stroke="#29ABE2" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M11 20C11 15.0294 15.0294 11 20 11C24.9706 11 29 15.0294 29 20" stroke="#29ABE2" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 2" />
              {/* Isotype inside (Negro #000000) */}
              <path d="M15 25V17L20 21L25 17V25" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-sans text-xl font-extrabold tracking-tight text-slate-900">
                MC<span className="text-indigo-600">labs</span>
              </span>
              <span className="rounded-md bg-indigo-50 px-1.5 py-0.5 text-[10px] font-bold text-indigo-700 uppercase tracking-wider">
                Colombia
              </span>
            </div>
            <p className="text-[10px] text-slate-500 font-medium">Inteligencia Contable</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigateToSection(item.id)}
              className="text-sm font-semibold text-slate-600 transition-colors hover:text-indigo-600 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://tools.mcconsultorias.com.co/login"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-bold text-slate-700 transition-colors hover:text-indigo-600"
          >
            Iniciar Sesión
          </a>
          <a
            href="https://tools.mcconsultorias.com.co/login"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-indigo-700"
          >
            <span>Prueba Gratis (30 créditos)</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 md:hidden cursor-pointer"
          aria-label="Abrir menú"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-100 bg-white px-6 py-6 shadow-xl md:hidden">
          <div className="flex flex-col gap-5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateToSection(item.id);
                }}
                className="text-left text-base font-bold text-slate-800 transition-colors hover:text-indigo-600 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <hr className="my-1 border-slate-100" />
            <div className="flex flex-col gap-3">
              <a
                href="https://tools.mcconsultorias.com.co/login"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center rounded-xl border border-slate-200 py-3 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50"
              >
                Iniciar Sesión
              </a>
              <a
                href="https://tools.mcconsultorias.com.co/login"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/15"
              >
                <span>Prueba Gratis con 30 créditos</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-indigo-50 px-3 py-2 text-xs text-indigo-800">
              <Shield className="h-4 w-4 shrink-0" />
              <span>Escudo de Privacidad: Anonimización de datos</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
