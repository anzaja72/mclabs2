import { UserPlus, Upload, DownloadCloud, ArrowRight } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      icon: <UserPlus className="h-6 w-6 text-indigo-600" />,
      title: "Crea tu Cuenta Gratis",
      desc: "Regístrate en segundos utilizando tu correo. Recibirás 30 créditos de regalo automáticamente de forma inmediata, sin ingresar tarjetas de crédito ni compromisos."
    },
    {
      num: "02",
      icon: <Upload className="h-6 w-6 text-indigo-600" />,
      title: "Sube tus Archivos",
      desc: "Arrastra tus libros auxiliares en Excel, extractos bancarios en PDF o fotos de facturas de compra. Nuestro Escudo de Privacidad anonimizará los datos sensibles antes del procesamiento."
    },
    {
      num: "03",
      icon: <DownloadCloud className="h-6 w-6 text-indigo-600" />,
      title: "Descarga los Resultados",
      desc: "En pocos segundos la IA culminará la tarea. Recibe informes conciliados estructurados, asientos de ajuste o tableros gerenciales listos en Excel y PDF listos para trabajar."
    }
  ];

  return (
    <section id="como-funciona" className="py-20 md:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <span className="text-xs uppercase font-extrabold tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-md">
            Paso a Paso
          </span>
          <h2 className="mt-4 font-sans text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Empieza a ahorrar tiempo hoy mismo. Sin instalaciones complejas
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Nuestra plataforma funciona 100% en la nube. No necesitas instalar engorrosos programas locales ni configurar macros de Excel complejas.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Connecting Line (Only visible on desktop) */}
          <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-0.5 bg-slate-100 -z-10 -translate-y-6"></div>

          {steps.map((step, idx) => (
            <div key={idx} className="bg-slate-50 border border-slate-200/60 p-8 rounded-3xl relative hover:border-indigo-600/20 hover:shadow-lg hover:shadow-indigo-950/5 transition-all">
              
              {/* Floating Step Number */}
              <div className="absolute top-6 right-6 font-mono text-3xl font-extrabold text-slate-200">
                {step.num}
              </div>

              {/* Icon Container */}
              <div className="h-12 w-12 rounded-2xl bg-white shadow-md border border-slate-200/40 flex items-center justify-center mb-6">
                {step.icon}
              </div>

              <h3 className="text-base font-extrabold text-slate-900 mb-3">
                {step.title}
              </h3>

              <p className="text-xs text-slate-500 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <div className="mt-12 text-center">
          <a
            href="https://tools.mcconsultorias.com.co/login"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-slate-900/10 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-indigo-600 cursor-pointer"
          >
            <span>Crear mi cuenta gratis</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
