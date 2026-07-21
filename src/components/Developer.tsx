import { Shield, Award, Scale, BookOpen, Briefcase, Cpu, CheckCircle } from "lucide-react";

export default function Developer() {
  return (
    <section id="desarrollador" className="py-20 md:py-28 bg-white border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Top Eyebrow */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <span className="text-xs uppercase font-extrabold tracking-wider text-[#0F9FD6] bg-[#E9F6FC] px-3 py-1 rounded-md">
            El Arquitecto del Sistema
          </span>
          <h2 className="mt-4 font-sans text-3xl font-extrabold tracking-tight text-[#0B0D10] sm:text-4xl">
            IA con rigor legal, no juguetes tecnológicos
          </h2>
          <div className="mt-4 h-1 w-16 bg-[#0F9FD6] mx-auto rounded-full"></div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Profile Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#F6F8F9] rounded-3xl p-8 border border-[#E9EBEE] shadow-sm relative overflow-hidden group">
              {/* Background abstract shape to add depth */}
              <div className="absolute top-0 right-0 h-40 w-40 bg-[#E9F6FC] rounded-full filter blur-3xl opacity-60 -mr-16 -mt-16 transition-all duration-500 group-hover:scale-110"></div>
              
              {/* Header Info */}
              <div className="relative">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-6">
                  <div className="h-20 w-20 rounded-2xl overflow-hidden bg-slate-200 border border-slate-300 shadow-md shrink-0">
                    <img 
                      src="https://i.imgur.com/D9clyKr.png" 
                      alt="Ángel Zambrano J." 
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        const img = e.currentTarget;
                        img.onerror = null;
                        img.src = "https://imgur.com/D9clyKr.png";
                      }}
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-[#0B0D10]">Ángel Zambrano J.</h3>
                    <p className="text-xs font-semibold text-[#0F9FD6] mt-0.5">Abogado Corporativo & Líder de Producto IA</p>
                    <p className="text-xs font-medium text-[#565D66] mt-0.5">Tech Lead & IA en MC Consultorías y Capacitaciones</p>
                    <p className="text-[10px] text-slate-400 mt-1">Certificado por IBM y Google</p>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-700 bg-white border border-[#E9EBEE] px-2.5 py-1 rounded-full">
                    <Award className="h-3 w-3 text-amber-500" />
                    Certificado IBM
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-700 bg-white border border-[#E9EBEE] px-2.5 py-1 rounded-full">
                    <Award className="h-3 w-3 text-blue-500" />
                    Certificado Google
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-700 bg-white border border-[#E9EBEE] px-2.5 py-1 rounded-full">
                    <Scale className="h-3 w-3 text-slate-500" />
                    Ley 1581 (Habeas Data)
                  </span>
                </div>

                <div className="space-y-4 border-t border-[#E9EBEE] pt-6 text-xs text-[#565D66]">
                  <p className="leading-relaxed">
                    "Diseño tecnología de forma opuesta al resto del mercado: primero entiendo el riesgo legal y operativo de tu empresa, y luego construyo la IA para resolverlo."
                  </p>
                  <div className="bg-white border border-[#E9EBEE] rounded-xl p-3.5 space-y-2">
                    <div className="flex items-center gap-2 text-[10px] font-extrabold text-[#0B0D10] uppercase tracking-wider">
                      <Cpu className="h-3.5 w-3.5 text-[#0F9FD6]" />
                      <span>Fuerza Laboral Digital</span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-[#565D66]">
                      Sistemas inteligentes diseñados para absorber tareas repetitivas, blindar procesos contra errores humanos y proteger la licencia profesional del contador.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Copy & Highlights */}
          <div className="lg:col-span-7 space-y-6">
            <h4 className="text-lg font-bold text-[#0B0D10] tracking-tight">
              ¿Por qué la mayoría del software de IA falla en el sector contable?
            </h4>
            
            <p className="text-sm text-[#565D66] leading-relaxed">
              La mayoría de los softwares de inteligencia artificial son creados por ingenieros de Silicon Valley que no saben qué es un requerimiento de la DIAN, cómo funciona el Estatuto Tributario o qué implica una auditoría de la UGPP. <strong>Eso representa un riesgo crítico para tu negocio.</strong>
            </p>

            <p className="text-sm text-[#565D66] leading-relaxed">
              Con más de 10 años de experiencia en derecho corporativo y fiscal, MC Labs está estructurado bajo una visión de cumplimiento preventivo real.
            </p>

            {/* Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="border border-[#E9EBEE] rounded-2xl p-4 bg-[#F6F8F9] space-y-2 hover:border-[#29ABE2]/30 transition-colors">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-lg bg-[#E9F6FC] flex items-center justify-center text-[#0F9FD6]">
                    <Briefcase className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-bold text-[#0B0D10]">Credibilidad Técnica & Legal</span>
                </div>
                <p className="text-[11px] leading-relaxed text-[#565D66]">
                  Desarrollador principal de infraestructuras críticas como Legal-IA, Tributar-IA y motores cognitivos para el sector salud.
                </p>
              </div>

              <div className="border border-[#E9EBEE] rounded-2xl p-4 bg-[#F6F8F9] space-y-2 hover:border-[#29ABE2]/30 transition-colors">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-lg bg-[#E9F6FC] flex items-center justify-center text-[#0F9FD6]">
                    <Shield className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-bold text-[#0B0D10]">Cumplimiento Normativo</span>
                </div>
                <p className="text-[11px] leading-relaxed text-[#565D66]">
                  Arquitectura construida bajo la Ley 1581 (Protección de Datos), GDPR y normatividad colombiana estricta.
                </p>
              </div>
            </div>

            {/* Final Statement Card */}
            <div className="border-l-4 border-[#0F9FD6] pl-4 py-1 text-xs text-[#565D66] italic leading-relaxed">
              "No construyo chatbots genéricos para entretener. Construyo fuerza laboral digital diseñada para absorber tu trabajo operativo pesado, blindar tus procesos contra errores humanos y proteger tu licencia profesional."
            </div>

            <div className="text-sm font-extrabold text-[#0F9FD6] flex items-center gap-1.5 pt-2">
              <CheckCircle className="h-4.5 w-4.5 text-[#0F9FD6]" />
              <span>La tecnología se adapta a tu negocio, no al revés.</span>
            </div>
          </div>

        </div>
        
      </div>
    </section>
  );
}
