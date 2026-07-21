import { useState } from "react";
import { CreditPackages } from "../data/mockData";
import { CreditPackage } from "../types";
import { Check, Shield, HelpCircle, AlertCircle, HelpCircle as HelpIcon, Sparkles } from "lucide-react";

export default function Pricing() {
  // Calculator states
  const [numConciliaciones, setNumConciliaciones] = useState(5);
  const [numFacturas, setNumFacturas] = useState(50);
  const [numDeclaraciones, setNumDeclaraciones] = useState(3);

  // Calculates total credit requirements
  const totalCreditsRequired = (numConciliaciones * 12) + (numFacturas * 1) + (numDeclaraciones * 12);

  // Suggests the best package based on calculation
  const getSuggestedPackage = (credits: number): { name: string; price: string; discount: string } => {
    if (credits <= 30) {
      return { name: "Prueba Gratuita", price: "$0 COP", discount: "Ideal para iniciar" };
    } else if (credits <= 100) {
      return { name: "MC Pack 100", price: "$100.000 COP", discount: "Ideal para contadores independientes" };
    } else if (credits <= 250) {
      return { name: "MC Pack 200", price: "$200.000 COP", discount: "🔥 Recomendado (Ahorras 20%)" };
    } else {
      return { name: "MC Pack 500", price: "$500.000 COP", discount: "🔥 Mejor Tarifa (Ahorras 30%)" };
    }
  };

  const suggestion = getSuggestedPackage(totalCreditsRequired);

  return (
    <section id="precios" className="py-20 md:py-28 bg-slate-50/50 border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <span className="text-xs uppercase font-extrabold tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-md">
            Planes Claros y Transparentes
          </span>
          <h2 className="mt-4 font-sans text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Paga solo por lo que usas. Un solo saldo para todas las herramientas.
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Sin suscripciones mensuales forzadas. Compra un saldo de créditos con vigencia de 12 meses y gástalos libremente en cualquiera de las herramientas contables e IA de MC Labs.
          </p>
        </div>

        {/* Core Tariff Base (Tarifas fijas) */}
        <div className="mx-auto max-w-2xl bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm mb-16">
          <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate-400 mb-4 text-center">
            Consumo de créditos fijo por operación:
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
            <div className="p-4 text-center">
              <span className="text-3xl font-extrabold text-indigo-600">12</span>
              <span className="text-sm font-bold text-slate-700 block mt-1">Créditos por Proceso Completo</span>
              <p className="text-[10px] text-slate-400 mt-1">Aplica para: Conciliación Bancaria, Auditoría DIAN o Tablero Gerencial.</p>
            </div>
            <div className="p-4 text-center">
              <span className="text-3xl font-extrabold text-indigo-500">1</span>
              <span className="text-sm font-bold text-slate-700 block mt-1">Crédito por Extracción de Factura</span>
              <p className="text-[10px] text-slate-400 mt-1">Extrae de forma inteligente emisor, NIT, CUFE y todos los ítems de compras.</p>
            </div>
          </div>
          <div className="mt-4 bg-indigo-50/50 border border-indigo-100 rounded-xl p-3 text-[11px] text-indigo-800 flex items-center justify-center gap-1.5">
            <Shield className="h-4 w-4 shrink-0" />
            <span>Garantía Técnica: Si un proceso falla, el sistema te devuelve el crédito de inmediato.</span>
          </div>
        </div>

        {/* Interactive Estimator Slider Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20 bg-white p-8 rounded-3xl border border-slate-200/80 shadow-lg">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-indigo-600" />
              <h3 className="text-base font-extrabold text-slate-900">Calculadora de Consumo Estimado</h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Desliza los selectores para proyectar tu volumen contable mensual aproximado. Calculamos tus créditos sugeridos en tiempo real.
            </p>

            {/* Sliders */}
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-700 mb-1.5">
                  <span>Conciliaciones bancarias al mes (12 créditos c/u):</span>
                  <span className="text-indigo-700">{numConciliaciones} meses/bancos</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="30"
                  value={numConciliaciones}
                  onChange={(e) => setNumConciliaciones(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer h-2 bg-slate-100 rounded-lg appearance-none"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-slate-700 mb-1.5">
                  <span>Facturas de gasto a extraer al mes (1 crédito c/u):</span>
                  <span className="text-indigo-700">{numFacturas} facturas</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="500"
                  step="10"
                  value={numFacturas}
                  onChange={(e) => setNumFacturas(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer h-2 bg-slate-100 rounded-lg appearance-none"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-slate-700 mb-1.5">
                  <span>Auditorías DIAN o Declaraciones de Renta al mes (12 créditos c/u):</span>
                  <span className="text-indigo-700">{numDeclaraciones} procesos</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="20"
                  value={numDeclaraciones}
                  onChange={(e) => setNumDeclaraciones(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer h-2 bg-slate-100 rounded-lg appearance-none"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-50 rounded-2xl p-6 border border-slate-200 text-center flex flex-col justify-between min-h-[220px]">
            <div>
              <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400 block">Créditos sugeridos al mes</span>
              <span className="text-4xl font-extrabold text-slate-950 block mt-1.5 font-mono">{totalCreditsRequired} <span className="text-xs font-semibold text-slate-500">créditos</span></span>
            </div>

            <div className="bg-indigo-50 rounded-xl p-3 border border-indigo-100 text-xs">
              <span className="font-bold text-indigo-800 uppercase text-[9px] tracking-wider block">Paquete Sugerido</span>
              <span className="font-extrabold text-slate-800 text-sm mt-1 block">{suggestion.name}</span>
              <span className="text-[10px] text-slate-500 mt-0.5 block">{suggestion.discount}</span>
            </div>
          </div>
        </div>

        {/* Package Offer Cards Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {CreditPackages.map((pkg, idx) => (
            <div 
              key={idx} 
              className={`relative rounded-3xl p-6 flex flex-col justify-between border transition-all ${
                pkg.isPopular 
                  ? "bg-white border-indigo-600/30 shadow-xl shadow-indigo-950/10 ring-2 ring-indigo-600/10" 
                  : "bg-white border-slate-200 shadow-sm hover:border-slate-300"
              }`}
            >
              {/* Popular Badge */}
              {pkg.isPopular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-600 to-indigo-700 px-4 py-1 text-[10px] font-bold text-white uppercase tracking-wider shadow">
                  El Más Popular
                </span>
              )}

              <div>
                <span className="text-xs font-bold text-slate-400 block">{pkg.idealFor}</span>
                <h3 className="text-lg font-extrabold text-slate-900 mt-1">{pkg.name}</h3>

                {/* Credits visualizer */}
                <div className="mt-4 bg-slate-50 rounded-xl p-3 border border-slate-100">
                  <span className="text-2xl font-extrabold text-slate-950 font-mono">{pkg.credits}</span>
                  <span className="text-[10px] text-slate-500 font-bold block mt-0.5">Créditos de uso directo</span>
                  <span className="text-[9px] text-indigo-700 font-bold uppercase tracking-wider block mt-1">{pkg.extraBonus}</span>
                </div>

                {/* Price tag */}
                <div className="mt-5">
                  <span className="text-xl font-extrabold text-slate-900">
                    {pkg.priceCOP === 0 ? "Gratis" : `$${pkg.priceCOP.toLocaleString()} COP`}
                  </span>
                  {pkg.priceCOP > 0 && (
                    <span className="text-[10px] text-slate-400 block mt-1">
                      Equivale a ${pkg.pricePerCredit.toLocaleString("es-CO", { maximumFractionDigits: 0 })} c/u por crédito
                    </span>
                  )}
                </div>

                {/* Bullet details */}
                <ul className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-xs text-slate-500">
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-indigo-600 shrink-0" />
                    <span>Acceso a las 6 herramientas</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-indigo-600 shrink-0" />
                    <span>Vigencia de 12 meses completos</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-indigo-600 shrink-0" />
                    <span>Garantía de saldo asegurado</span>
                  </li>
                </ul>
              </div>

              {/* Action CTA */}
              <div className="mt-8 pt-4 border-t border-slate-100">
                <a
                  href={pkg.priceCOP === 0 ? "https://tools.mcconsultorias.com.co/login" : "https://tools.mcconsultorias.com.co/creditos"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold text-center block transition-all ${
                    pkg.isPopular 
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10 hover:bg-indigo-700" 
                      : pkg.priceCOP === 0 
                      ? "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      : "border border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {pkg.priceCOP === 0 ? "Registrarme Gratis" : "Adquirir este paquete"}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Wompi Secure checkout info */}
        <div className="mt-16 text-center text-slate-400 text-xs flex flex-col sm:flex-row items-center justify-center gap-4 border-t border-slate-100 pt-8">
          <span>🔒 Transacción 100% segura con tecnología Wompi de Bancolombia</span>
          <div className="flex gap-2">
            <span className="px-2 py-0.5 rounded border border-slate-200 bg-white font-bold text-[9px] text-slate-500">PSE</span>
            <span className="px-2 py-0.5 rounded border border-slate-200 bg-white font-bold text-[9px] text-slate-500">NEQUI</span>
            <span className="px-2 py-0.5 rounded border border-slate-200 bg-white font-bold text-[9px] text-slate-500">BANCARIZADO</span>
            <span className="px-2 py-0.5 rounded border border-slate-200 bg-white font-bold text-[9px] text-slate-500">TARJETA</span>
          </div>
          <span className="text-[10px] text-indigo-700 font-bold">Acreditación instantánea de tu saldo.</span>
        </div>
      </div>
    </section>
  );
}
