import { Database, Shield, Heart } from "lucide-react";

interface FooterProps {
  onNavigateToSection: (sectionId: string) => void;
}

export default function Footer({ onNavigateToSection }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-12 border-t border-slate-900">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-slate-900">
          
          {/* Logo & Brand Column */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div 
              className="flex cursor-pointer items-center gap-2.5"
              onClick={() => onNavigateToSection("hero")}
            >
              <div className="relative h-9 w-9 flex items-center justify-center shrink-0 bg-white rounded-lg p-0.5">
                <img 
                  src="https://i.imgur.com/05fG7u7.png" 
                  alt="MC Labs Logo" 
                  className="h-full w-full object-contain" 
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const img = e.currentTarget;
                    img.style.display = "none";
                    const svg = img.nextElementSibling as HTMLElement;
                    if (svg) svg.style.display = "block";
                  }}
                />
                <svg viewBox="0 0 40 40" className="h-full w-full shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
                  {/* Arcs (Azul del logo #29ABE2) */}
                  <path d="M6 20C6 12.268 12.268 6 20 6C27.732 6 34 12.268 34 20" stroke="#29ABE2" strokeWidth="3.5" strokeLinecap="round" />
                  <path d="M11 20C11 15.0294 15.0294 11 20 11C24.9706 11 29 15.0294 29 20" stroke="#29ABE2" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 2" />
                  {/* Isotype inside (Negro #000000 inside white background logo fallback) */}
                  <path d="M15 25V17L20 21L25 17V25" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <span className="font-sans text-lg font-extrabold tracking-tight text-white">
                  MC<span className="text-indigo-500">labs</span>
                </span>
                <p className="text-[9px] text-slate-500 font-medium">Inteligencia Contable Colombiana</p>
              </div>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed max-w-sm mt-2">
              MC Labs automatiza el trabajo contable operativo en Colombia. Un sistema inteligente desarrollado para contadores, revisores fiscales y asesores tributarios que exigen precisión bajo normas PUC y NIIF.
            </p>

            <div className="flex items-center gap-2 mt-2 text-[10px] text-slate-500 bg-slate-900 border border-slate-900 px-3.5 py-2.5 rounded-xl w-fit">
              <Shield className="h-4 w-4 text-indigo-500 shrink-0" />
              <span>Escudo de Privacidad: Cero almacenamiento para entrenamiento público</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 flex flex-col gap-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Plataforma</h4>
            <ul className="text-xs space-y-2.5">
              <li>
                <button onClick={() => onNavigateToSection("funcionalidades")} className="hover:text-white transition-colors cursor-pointer">
                  Funcionalidades Contables
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateToSection("como-funciona")} className="hover:text-white transition-colors cursor-pointer">
                  ¿Cómo Funciona? (El Plan)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateToSection("precios")} className="hover:text-white transition-colors cursor-pointer">
                  Paquetes de Créditos
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateToSection("faq")} className="hover:text-white transition-colors cursor-pointer">
                  Preguntas Frecuentes
                </button>
              </li>
            </ul>
          </div>

          {/* External Links Column */}
          <div className="md:col-span-4 flex flex-col gap-3.5 text-xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Normatividad y Enlaces</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Herramienta parametrizada conforme a las directrices de la **DIAN**, el **Estatuto Tributario Nacional** y las regulaciones de la **Junta Central de Contadores** de Colombia.
            </p>
            <ul className="space-y-2 text-slate-500 mt-1">
              <li>• Portal Corporativo: <a href="https://mcconsultorias.com.co" target="_blank" rel="noreferrer" className="text-indigo-500 hover:underline">MC Consultorías S.A.S.</a></li>
              <li>• Soporte Contable: <span className="text-slate-300">soporte@mcconsultorias.com.co</span></li>
              <li>• Bogotá D.C., Colombia</li>
            </ul>
          </div>
        </div>

        {/* Legal Sign-Off */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-slate-500">
          <div className="flex flex-col sm:flex-row gap-1 sm:gap-4 text-center sm:text-left">
            <span>© {year} MC Labs. Todos los derechos reservados.</span>
            <span>Un producto de MC Consultorías S.A.S. Nit: 901.XXX.XXX-X</span>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3 text-center sm:text-right">
            <div className="flex items-center gap-1">
              <span>Desarrollado con</span>
              <Heart className="h-3 w-3 text-indigo-500 fill-indigo-500" />
              <span>para los contadores de Colombia</span>
            </div>
            <span className="hidden sm:inline text-slate-700">•</span>
            <span>
              Desarrollado por{" "}
              <a 
                href="https://angelzambrano.co" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-indigo-500 hover:underline font-bold"
              >
                angelzambrano.co
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
