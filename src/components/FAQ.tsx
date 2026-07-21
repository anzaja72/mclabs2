import { useState } from "react";
import { FAQS } from "../data/mockData";
import { HelpCircle, ChevronDown, ChevronUp } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <section id="faq" className="py-20 md:py-24 bg-white">
      <div className="mx-auto max-w-4xl px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase font-extrabold tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-md">
            Centro de Ayuda
          </span>
          <h2 className="mt-4 font-sans text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Preguntas Frecuentes (FAQ)
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Resolvamos tus dudas sobre la seguridad de los datos de tus clientes, el soporte técnico y el funcionamiento de los créditos en MC Labs.
          </p>
        </div>

        {/* Collapsible Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className={`border rounded-2xl transition-all overflow-hidden ${
                  isOpen 
                    ? "bg-slate-50/70 border-indigo-600/20 shadow-md shadow-indigo-950/5" 
                    : "bg-white border-slate-200 hover:border-slate-300"
                }`}
              >
                {/* Trigger Button */}
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between p-6 text-left cursor-pointer transition-colors"
                >
                  <span className="text-sm font-extrabold text-slate-900 pr-4">
                    {faq.question}
                  </span>
                  <span className={`h-6 w-6 rounded-full bg-slate-100 flex items-center justify-center shrink-0 transition-transform text-slate-500 ${
                    isOpen ? "rotate-180 bg-indigo-50 text-indigo-700" : ""
                  }`}>
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                {/* Collapsible Answer */}
                {isOpen && (
                  <div className="px-6 pb-6 pt-0 border-t border-slate-100/60 mt-0 text-xs leading-relaxed text-slate-500">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions widget */}
        <div className="mt-12 text-center rounded-2xl bg-slate-50 p-6 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-indigo-600 shadow-sm shrink-0">
              <HelpCircle className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800">¿Tienes dudas adicionales o un formato especial?</h4>
              <p className="text-[10px] text-slate-500">Nuestro equipo de consultores contables te ayuda a estructurar tus libros.</p>
            </div>
          </div>
          <a
            href="mailto:soporte@mcconsultorias.com.co"
            className="rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-600 transition-colors shrink-0"
          >
            Contactar Soporte Técnico
          </a>
        </div>
      </div>
    </section>
  );
}
