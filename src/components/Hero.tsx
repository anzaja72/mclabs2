import { ArrowRight, ShieldCheck, CheckCircle2, Sparkles, AlertCircle, FileSpreadsheet } from "lucide-react";
import { useState, useEffect } from "react";

interface HeroProps {
  onNavigateToSection: (sectionId: string) => void;
}

export default function Hero({ onNavigateToSection }: HeroProps) {
  const [activeStep, setActiveStep] = useState(0);

  // Auto-cycle through simulated comparison states
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const beforeAfterSteps = [
    {
      title: "Conciliación de Extracto Bancario",
      excelHours: "5 horas de punteo manual",
      mcLabsTime: "12 segundos",
      problem: "Identificar notas débito, comisiones bancarias e IVA una por una.",
      solution: "La IA lee el extracto PDF de Bancolombia, cruza con tu libro de Siigo y causa el 50% deducible de GMF automáticamente.",
    },
    {
      title: "Cruce de Facturación DIAN",
      excelHours: "4 horas por NIT y CUFE",
      mcLabsTime: "18 segundos",
      problem: "Discrepancias entre las facturas reportadas a la DIAN y lo causado en contabilidad.",
      solution: "La plataforma cruza el XML de la DIAN contra el libro auxiliar e indica con semáforo facturas sin contabilizar.",
    },
    {
      title: "Extractor de Facturas de Gasto",
      excelHours: "60 segundos por factura digitada",
      mcLabsTime: "2 segundos",
      problem: "Errores al digitar NITs de proveedores, bases de IVA y retenciones en la fuente.",
      solution: "Extractor inteligente lee la foto de la factura física, reconoce conceptos y genera el borrador estructurado.",
    }
  ];

  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-indigo-50/40 via-white to-white py-16 md:py-24">
      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#1e1b4b05_1px,transparent_1px),linear-gradient(to_bottom,#1e1b4b05_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
      
      {/* Soft color glow */}
      <div className="absolute top-0 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-indigo-200/20 blur-3xl"></div>
      <div className="absolute top-1/2 left-0 -z-10 h-[400px] w-[400px] rounded-full bg-indigo-100/30 blur-3xl"></div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12">
          {/* Hero text (Left column) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-indigo-600/10 bg-indigo-50/60 px-3 py-1.5 text-xs font-semibold text-indigo-800">
              <Sparkles className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
              <span>Tecnología AI entrenada para PUC, NIIF y Estatuto Tributario colombiano</span>
            </div>

            <h1 className="font-sans text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl leading-[1.1]">
              Deja de perder horas cruzando datos en Excel.{" "}
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-800">
                Automatiza tus cierres contables con IA.
              </span>
            </h1>

            <p className="text-lg leading-relaxed text-slate-600 max-w-2xl">
              MC Labs reduce tu trabajo operativo —conciliar extractos bancarios, auditar discrepancias con la DIAN y armar tableros financieros— de horas a segundos. Diseñado exclusivamente para contadores públicos, firmas y pymes colombianas.
            </p>

            {/* Core Offer & CTAs */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center mt-2">
              <a
                href="https://tools.mcconsultorias.com.co/login"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-8 py-4 text-base font-extrabold text-white shadow-lg shadow-indigo-200 transition-all hover:bg-indigo-700 cursor-pointer"
              >
                <span>Prueba gratis con 30 créditos</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              <button
                onClick={() => onNavigateToSection("funcionalidades")}
                className="flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-4 text-base font-bold text-slate-700 shadow-sm transition-colors hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
              >
                Ver Demostración Interactiva
              </button>
            </div>

            {/* No credit card required notice */}
            <p className="text-xs text-slate-500 font-medium">
              🎁 No requiere tarjeta de crédito • 30 créditos de bienvenida automáticos
            </p>

            {/* Benefit Badges */}
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 border-t border-slate-100 pt-6">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-indigo-600 shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Formatos Reales</h4>
                  <p className="text-[10px] text-slate-500">Siigo, Alegra, World Office</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-indigo-600 shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Privacidad Completa</h4>
                  <p className="text-[10px] text-slate-500">Anonimización pre-proceso</p>
                </div>
              </div>
              <div className="flex items-start gap-2 col-span-2 sm:col-span-1">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-indigo-600 shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Evidencia Descargable</h4>
                  <p className="text-[10px] text-slate-500">Documentos en Excel y PDF</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Slider comparison (Right column) */}
          <div className="lg:col-span-5 w-full">
            <div className="relative rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xl">
              <div className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg shadow-indigo-600/20">
                <Sparkles className="h-4 w-4 animate-pulse" />
              </div>

              {/* Slider tabs */}
              <div className="flex border-b border-slate-100 pb-4">
                {beforeAfterSteps.map((step, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveStep(idx)}
                    className={`flex-1 text-[11px] font-bold pb-2 transition-all border-b-2 cursor-pointer ${
                      activeStep === idx 
                        ? "border-indigo-600 text-indigo-600" 
                        : "border-transparent text-slate-400 hover:text-slate-600"
                    }`}
                  >
                    Caso {idx + 1}
                  </button>
                ))}
              </div>

              {/* Case Content */}
              <div className="mt-4 min-h-[280px] flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md">
                    {beforeAfterSteps[activeStep].title}
                  </span>

                  <h3 className="mt-3 text-lg font-bold text-slate-900">
                    {beforeAfterSteps[activeStep].title}
                  </h3>

                  {/* Problem / Solution comparison */}
                  <div className="mt-4 space-y-3">
                    <div className="rounded-xl bg-rose-50/80 p-3 border border-rose-100 flex items-start gap-2.5">
                      <AlertCircle className="h-4.5 w-4.5 text-rose-500 shrink-0 mt-0.5" />
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-rose-800">El Método Tradicional</span>
                          <span className="text-[10px] font-extrabold bg-rose-100 text-rose-800 px-1.5 py-0.5 rounded">
                            {beforeAfterSteps[activeStep].excelHours}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-rose-700 leading-tight">
                          {beforeAfterSteps[activeStep].problem}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl bg-indigo-50/80 p-3 border border-indigo-100 flex items-start gap-2.5">
                      <CheckCircle2 className="h-4.5 w-4.5 text-indigo-600 shrink-0 mt-0.5" />
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-indigo-800">Con MC Labs IA</span>
                          <span className="text-[10px] font-extrabold bg-indigo-100 text-indigo-800 px-1.5 py-0.5 rounded">
                            ⚡ {beforeAfterSteps[activeStep].mcLabsTime}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-indigo-700 leading-tight">
                          {beforeAfterSteps[activeStep].solution}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Simulated excel vs mc preview panel */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-slate-500">
                    <FileSpreadsheet className="h-4 w-4 text-indigo-600" />
                    <span>Reportes listos en segundos</span>
                  </div>
                  <button 
                    onClick={() => onNavigateToSection("funcionalidades")}
                    className="text-xs font-bold text-indigo-600 hover:text-indigo-700 cursor-pointer"
                  >
                    Probar esta herramienta &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
