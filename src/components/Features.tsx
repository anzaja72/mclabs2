import { useState, useRef, useEffect } from "react";
import { ColombianFeatures, MockBankConciliationData, MockDianAuditData, MockInvoiceExtractionData } from "../data/mockData";
import { ChatMessage } from "../types";
import { 
  CheckCircle2, 
  AlertTriangle, 
  AlertCircle, 
  FileSpreadsheet, 
  ArrowRight, 
  Sparkles, 
  UploadCloud, 
  Play, 
  Send, 
  Bot, 
  User, 
  Download, 
  FileText, 
  BarChart3, 
  Copy, 
  Info, 
  HelpCircle,
  TrendingUp,
  Scale
} from "lucide-react";

export default function Features() {
  const [selectedFeatureId, setSelectedFeatureId] = useState("conciliacion-bancaria");
  
  // States for each simulator
  const [bankStep, setBankStep] = useState<"idle" | "loading" | "done">("idle");
  const [dianStep, setDianStep] = useState<"idle" | "loading" | "done">("idle");
  const [extractorStep, setExtractorStep] = useState<"idle" | "loading" | "done">("idle");
  const [gerencialStep, setGerencialStep] = useState<"idle" | "loading" | "done">("idle");
  const [rentaStep, setRentaStep] = useState<"idle" | "loading" | "done">("idle");

  // Chat states (Tributar-IA)
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "model",
      content: "¡Hola! Soy **Tributar-IA**, tu consultor tributario experto en la normatividad fiscal colombiana. ¿Qué duda técnica o contable tienes hoy? \n\nPuedes preguntarme sobre deducciones del 4x1000, tarifas de retención, límites de renta líquida, NIIF o el Formulario 210.",
      timestamp: new Date()
    }
  ]);
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const activeFeature = ColombianFeatures.find(f => f.id === selectedFeatureId) || ColombianFeatures[0];

  // Helper trigger buttons for simulation
  const handleRunBankConciliation = () => {
    setBankStep("loading");
    setTimeout(() => {
      setBankStep("done");
    }, 1800);
  };

  const handleRunDianAudit = () => {
    setDianStep("loading");
    setTimeout(() => {
      setDianStep("done");
    }, 1500);
  };

  const handleRunExtractor = () => {
    setExtractorStep("loading");
    setTimeout(() => {
      setExtractorStep("done");
    }, 1200);
  };

  const handleRunGerencial = () => {
    setGerencialStep("loading");
    setTimeout(() => {
      setGerencialStep("done");
    }, 1600);
  };

  const handleRunRenta = () => {
    setRentaStep("loading");
    setTimeout(() => {
      setRentaStep("done");
    }, 1500);
  };

  const handleSendChatMessage = async (customText?: string) => {
    const textToSend = customText || chatInput;
    if (!textToSend.trim() || chatLoading) return;

    const userMessage: ChatMessage = {
      id: Math.random().toString(),
      role: "user",
      content: textToSend,
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, userMessage]);
    if (!customText) setChatInput("");
    setChatLoading(true);

    try {
      // Map chat messages to history format for backend
      const history = chatMessages.map(m => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch("/api/tributar-ia", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend, history })
      });

      const data = await res.json();
      
      const modelMessage: ChatMessage = {
        id: Math.random().toString(),
        role: "model",
        content: data.response || "No se recibió respuesta del consultor de IA.",
        timestamp: new Date()
      };
      
      setChatMessages(prev => [...prev, modelMessage]);
    } catch (err) {
      console.error(err);
      const errorMessage: ChatMessage = {
        id: Math.random().toString(),
        role: "model",
        content: "Error al conectar con Tributar-IA. Por favor, intenta de nuevo.",
        timestamp: new Date()
      };
      setChatMessages(prev => [...prev, errorMessage]);
    } finally {
      setChatLoading(false);
    }
  };

  const [copiedCufe, setCopiedCufe] = useState(false);
  const handleCopyCufe = (cufe: string) => {
    navigator.clipboard.writeText(cufe);
    setCopiedCufe(true);
    setTimeout(() => setCopiedCufe(false), 2000);
  };

  return (
    <section id="funcionalidades" className="py-20 md:py-28 bg-slate-50/50 border-y border-slate-100">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Section Title */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <span className="text-xs uppercase font-extrabold tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-md">
            Tecnología sin fricciones
          </span>
          <h2 className="mt-4 font-sans text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Soluciones automáticas creadas para los dolores reales del contador colombiano
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Explora el funcionamiento de nuestras herramientas principales en tiempo real. Hemos preparado datos de prueba reales (Siigo, XML DIAN, extractos nacionales) para que experimentes la velocidad de nuestra IA antes de registrarte.
          </p>
        </div>

        {/* Feature Grid & Sandbox Wrapper */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          
          {/* Feature Selectors (Left side - 5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {ColombianFeatures.map((feature) => {
              const isSelected = selectedFeatureId === feature.id;
              return (
                <button
                  key={feature.id}
                  onClick={() => setSelectedFeatureId(feature.id)}
                  className={`w-full text-left p-5 rounded-2xl transition-all border cursor-pointer flex gap-4 ${
                    isSelected 
                      ? "bg-white border-indigo-600/30 shadow-xl shadow-indigo-900/5 ring-1 ring-indigo-600/5" 
                      : "bg-white/45 border-slate-100 hover:bg-white hover:border-slate-200"
                  }`}
                >
                  <div className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${
                    isSelected ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10" : "bg-slate-100 text-slate-500"
                  }`}>
                    {feature.id === "conciliacion-bancaria" && <FileSpreadsheet className="h-5 w-5" />}
                    {feature.id === "conciliacion-dian" && <AlertTriangle className="h-5 w-5" />}
                    {feature.id === "analisis-gerencial" && <BarChart3 className="h-5 w-5" />}
                    {feature.id === "extractor-facturas" && <FileText className="h-5 w-5" />}
                    {feature.id === "declaracion-renta" && <Scale className="h-5 w-5" />}
                    {feature.id === "tributar-ia" && <Bot className="h-5 w-5" />}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className={`text-sm font-extrabold ${isSelected ? "text-slate-900" : "text-slate-700"}`}>
                        {feature.title}
                      </h3>
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                        isSelected ? "bg-indigo-50 text-indigo-700" : "bg-slate-100 text-slate-500"
                      }`}>
                        {feature.badge}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {feature.shortDescription}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Sandbox (Right side - 7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden min-h-[580px] flex flex-col">
            
            {/* Sandbox Header */}
            <div className="bg-slate-900 px-6 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></div>
                <span className="text-xs font-bold text-slate-300 uppercase tracking-widest font-mono">
                  Sandbox de Demostración Activa • Colombia
                </span>
              </div>
              <span className="text-[10px] font-mono bg-slate-800 text-indigo-400 px-2 py-0.5 rounded border border-slate-700">
                12 Créditos / Ejecución
              </span>
            </div>

            {/* Sandbox Content Body */}
            <div className="p-6 flex-1 flex flex-col justify-between">
              
              {/* Feature Copy Description */}
              <div className="mb-6 border-b border-slate-100 pb-5">
                <p className="text-sm text-slate-600 leading-relaxed">
                  {activeFeature.description}
                </p>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="flex items-start gap-1.5">
                    <span className="text-rose-500 font-bold shrink-0">✕ Dolor:</span>
                    <span className="text-slate-500">{activeFeature.problem}</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="text-indigo-600 font-bold shrink-0">✓ Solución:</span>
                    <span className="text-slate-700 font-medium">{activeFeature.solution}</span>
                  </div>
                </div>
              </div>

              {/* 1. CONCILIACIÓN BANCARIA PLAYGROUND */}
              {selectedFeatureId === "conciliacion-bancaria" && (
                <div className="flex-1 flex flex-col justify-between">
                  {bankStep === "idle" && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="border border-dashed border-slate-200 rounded-2xl p-5 text-center bg-slate-50 flex flex-col items-center justify-center gap-2">
                          <UploadCloud className="h-8 w-8 text-slate-400" />
                          <span className="text-xs font-bold text-slate-700">Extracto Bancario</span>
                          <span className="text-[10px] text-slate-400">PDF o Excel Bancolombia</span>
                        </div>
                        <div className="border border-dashed border-slate-200 rounded-2xl p-5 text-center bg-slate-50 flex flex-col items-center justify-center gap-2">
                          <UploadCloud className="h-8 w-8 text-slate-400" />
                          <span className="text-xs font-bold text-slate-700">Libro Auxiliar</span>
                          <span className="text-[10px] text-slate-400">Cuentas PUC en Excel</span>
                        </div>
                      </div>
                      
                      <div className="rounded-xl bg-indigo-50 px-4 py-3 text-xs text-indigo-800 flex items-center gap-2">
                        <Info className="h-4 w-4 shrink-0" />
                        <span>Presiona el botón de abajo para cargar extracto de ejemplo y procesar.</span>
                      </div>

                      <button
                        onClick={handleRunBankConciliation}
                        className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-bold py-3.5 px-6 rounded-2xl shadow-lg shadow-indigo-600/10 hover:bg-indigo-700 transition-colors cursor-pointer"
                      >
                        <Play className="h-4.5 w-4.5" />
                        <span>Cargar Ejemplo y Conciliar con IA</span>
                      </button>
                    </div>
                  )}

                  {bankStep === "loading" && (
                    <div className="flex-1 flex flex-col items-center justify-center py-12 gap-4">
                      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600"></div>
                      <div className="text-center">
                        <p className="text-sm font-bold text-slate-800 animate-pulse">Analizando extracto Bancolombia...</p>
                        <p className="text-xs text-slate-400 mt-1">Estructurando transacciones e identificando 4x1000...</p>
                      </div>
                    </div>
                  )}

                  {bankStep === "done" && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded">
                          ✓ Cruce completado en 1.8s
                        </span>
                        <button 
                          onClick={() => setBankStep("idle")}
                          className="text-xs text-slate-400 hover:text-slate-600"
                        >
                          Reiniciar demo
                        </button>
                      </div>

                      <div className="space-y-4">
                        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Cruce de Partidas:</h4>
                        <div className="border border-slate-100 rounded-xl overflow-hidden text-xs">
                          <table className="w-full border-collapse">
                            <thead>
                              <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-100">
                                <th className="p-2 text-left">Extracto Bancario</th>
                                <th className="p-2 text-left">Libro Auxiliar</th>
                                <th className="p-2 text-right">Resultado</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                              {MockBankConciliationData.resultadoConciliado.emparejados.map((item, idx) => (
                                <tr key={idx}>
                                  <td className="p-2.5 text-slate-600 font-mono text-[10px]">{item.extractoItem}</td>
                                  <td className="p-2.5 text-slate-600 font-mono text-[10px]">{item.auxiliarItem}</td>
                                  <td className="p-2.5 text-right font-bold text-indigo-600">OK</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <h4 className="text-xs font-bold text-rose-800 uppercase tracking-wider flex items-center gap-1">
                          <AlertTriangle className="h-4 w-4 text-amber-500" />
                          <span>Diferencias Detectadas por la IA:</span>
                        </h4>
                        <div className="space-y-2">
                          {MockBankConciliationData.resultadoConciliado.diferencias.map((item, idx) => (
                            <div key={idx} className="bg-amber-50/60 border border-amber-100 rounded-xl p-3 text-xs flex justify-between items-center">
                              <div>
                                <span className="font-bold text-amber-900">{item.item}</span>
                                <p className="text-[10px] text-slate-500 mt-0.5">Sugerencia PUC: <code className="bg-white px-1 py-0.5 rounded border">{item.cuentaPUC}</code></p>
                              </div>
                              <span className="font-bold text-rose-700">{item.valor.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 })}</span>
                            </div>
                          ))}
                                 {/* Asiento contable sugerido */}
                        <div className="bg-slate-900 text-slate-100 p-4 rounded-xl font-mono text-[11px]">
                          <div className="flex justify-between border-b border-slate-800 pb-2 mb-2 font-bold text-indigo-400">
                            <span>Asiento de Ajuste Sugerido</span>
                            <span>Normativa Colombia</span>
                          </div>
                          {MockBankConciliationData.resultadoConciliado.asientoSugerido.map((asiento, idx) => (
                            <div key={idx} className="flex justify-between py-1">
                              <span>{asiento.codigo} • {asiento.cuenta}</span>
                              <div className="flex gap-4">
                                {asiento.debito > 0 && <span className="text-indigo-400">D: +${asiento.debito.toLocaleString()}</span>}
                                {asiento.credito > 0 && <span className="text-amber-400">C: -${asiento.credito.toLocaleString()}</span>}
                              </div>
                            </div>
                          ))}
                        </div>                    </div>
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={() => alert("Simulación: Descargando archivo conciliado Excel con macros.")}
                          className="flex-1 flex items-center justify-center gap-1.5 border border-slate-200 text-slate-700 text-xs font-bold py-2.5 px-4 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <Download className="h-4 w-4" />
                          <span>Descargar Excel Completo</span>
                        </button>
                        <a
                          href="https://tools.mcconsultorias.com.co/bank-recs"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-1 bg-indigo-600 text-white text-xs font-bold py-2.5 px-4 rounded-xl hover:bg-indigo-700 transition-colors"
                        >
                          <span>Probar con mis archivos</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 2. CONCILIACIÓN DIAN PLAYGROUND */}
              {selectedFeatureId === "dian-all" || selectedFeatureId === "conciliacion-dian" && (
                <div className="flex-1 flex flex-col justify-between">
                  {dianStep === "idle" && (
                    <div className="space-y-6">
                      <div className="rounded-2xl border border-slate-200 p-6 text-center bg-slate-50 flex flex-col items-center justify-center gap-4">
                        <div className="flex gap-2">
                          <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                            <FileText className="h-6 w-6" />
                          </div>
                          <div className="h-12 w-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                            <FileSpreadsheet className="h-6 w-6" />
                          </div>
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-700">Cruzar Reporte DIAN XML vs Libro Auxiliar Contable</h4>
                          <p className="text-[10px] text-slate-400 mt-1">Detecta facturas no contabilizadas por terceros y variaciones en IVA.</p>
                        </div>
                      </div>

                      <div className="rounded-xl bg-indigo-50 px-4 py-3 text-xs text-indigo-800 flex items-center gap-2">
                        <Info className="h-4 w-4 shrink-0" />
                        <span>Presiona el botón de abajo para simular la auditoría preventiva de la DIAN.</span>
                      </div>

                      <button
                        onClick={handleRunDianAudit}
                        className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-bold py-3.5 px-6 rounded-2xl shadow-lg shadow-indigo-600/10 hover:bg-indigo-700 transition-colors cursor-pointer"
                      >
                        <Play className="h-4.5 w-4.5" />
                        <span>Cruzar Datos de Ejemplo DIAN</span>
                      </button>
                    </div>
                  )}

                  {dianStep === "loading" && (
                    <div className="flex-1 flex flex-col items-center justify-center py-12 gap-4">
                      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600"></div>
                      <div className="text-center">
                        <p className="text-sm font-bold text-slate-800 animate-pulse">Cruzando reporte DIAN por NIT...</p>
                        <p className="text-xs text-slate-400 mt-1">Buscando facturas faltantes y revisando retenciones...</p>
                      </div>
                    </div>
                  )}

                  {dianStep === "done" && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded">
                          ✓ Auditoría terminada • 3 Proveedores analizados
                        </span>
                        <button 
                          onClick={() => setDianStep("idle")}
                          className="text-xs text-slate-400 hover:text-slate-600"
                        >
                          Reiniciar demo
                        </button>
                      </div>

                      <div className="space-y-3">
                        {MockDianAuditData.resultadoCruce.map((item, idx) => (
                          <div 
                            key={idx} 
                            className={`p-4 rounded-2xl border flex items-start gap-3.5 text-xs ${
                              item.estado === "OK" ? "bg-indigo-50/40 border-indigo-100" :
                              item.estado === "Revisar" ? "bg-amber-50/40 border-amber-100" :
                              "bg-rose-50/40 border-rose-100"
                            }`}
                          >
                            <span className={`h-6 w-6 rounded-full shrink-0 flex items-center justify-center font-bold text-[10px] ${
                              item.estado === "OK" ? "bg-indigo-100 text-indigo-800" :
                              item.estado === "Revisar" ? "bg-amber-100 text-amber-800" :
                              "bg-rose-100 text-rose-800"
                            }`}>
                              {item.estado === "OK" ? "✓" : "!"}
                            </span>
                            <div className="flex-1">
                              <div className="flex items-center justify-between font-bold">
                                <span className="text-slate-800">{item.empresa}</span>
                                <span className={
                                  item.estado === "OK" ? "text-indigo-700" :
                                  item.estado === "Revisar" ? "text-amber-700" : "text-rose-700"
                                }>
                                  {item.estado}
                                </span>
                              </div>
                              <p className="text-[10px] text-slate-500 font-mono mt-0.5">NIT: {item.nit}</p>
                              
                              <div className="mt-2 grid grid-cols-3 gap-1 font-mono text-[10px] bg-white p-2 rounded-lg border border-slate-100">
                                <div>
                                  <span className="text-slate-400 block">Reportado DIAN</span>
                                  <span className="font-bold text-slate-700">${item.valorDIAN.toLocaleString()}</span>
                                </div>
                                <div>
                                  <span className="text-slate-400 block">Tu Contabilidad</span>
                                  <span className="font-bold text-slate-700">${item.valorAuxiliar.toLocaleString()}</span>
                                </div>
                                <div>
                                  <span className="text-slate-400 block">Diferencia</span>
                                  <span className={`font-bold ${item.diferencia === 0 ? "text-slate-500" : "text-rose-600"}`}>
                                    ${item.diferencia.toLocaleString()}
                                  </span>
                                </div>
                              </div>
                              <p className="mt-2 text-xs text-slate-600 font-medium">
                                <span className="font-bold text-slate-700">Alerta de IA: </span>
                                {item.comentario}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex gap-3 mt-4">
                        <button
                          onClick={() => alert("Simulación: Descargando reporte de conciliación de IVA y retenciones en PDF.")}
                          className="flex-1 flex items-center justify-center gap-1.5 border border-slate-200 text-slate-700 text-xs font-bold py-2.5 px-4 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <Download className="h-4 w-4" />
                          <span>Descargar PDF de Auditoría</span>
                        </button>
                        <a
                          href="https://tools.mcconsultorias.com.co/conciliator"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-1 bg-indigo-600 text-white text-xs font-bold py-2.5 px-4 rounded-xl hover:bg-indigo-700 transition-colors"
                        >
                          <span>Auditar mis reportes DIAN</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 3. TABLEROS Y ANÁLISIS GERENCIAL PLAYGROUND */}
              {selectedFeatureId === "analisis-gerencial" && (
                <div className="flex-1 flex flex-col justify-between">
                  {gerencialStep === "idle" && (
                    <div className="space-y-6">
                      <div className="rounded-2xl border border-slate-200 p-6 text-center bg-slate-50 flex flex-col items-center justify-center gap-3">
                        <BarChart3 className="h-10 w-10 text-indigo-600" />
                        <div>
                          <h4 className="text-xs font-bold text-slate-700">Subir balance de comprobación</h4>
                          <p className="text-[10px] text-slate-400 mt-1">Crea reportes financieros e informes narrativos con ratios automáticamente.</p>
                        </div>
                      </div>

                      <button
                        onClick={handleRunGerencial}
                        className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-bold py-3.5 px-6 rounded-2xl shadow-lg shadow-indigo-600/10 hover:bg-indigo-700 transition-colors cursor-pointer"
                      >
                        <Play className="h-4.5 w-4.5" />
                        <span>Generar Informe de Junta (Ejemplo)</span>
                      </button>
                    </div>
                  )}

                  {gerencialStep === "loading" && (
                    <div className="flex-1 flex flex-col items-center justify-center py-12 gap-4">
                      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600"></div>
                      <div className="text-center">
                        <p className="text-sm font-bold text-slate-800 animate-pulse">Estructurando balance bajo NIIF...</p>
                        <p className="text-xs text-slate-400 mt-1">Calculando ratios de rentabilidad y redactando análisis de IA...</p>
                      </div>
                    </div>
                  )}

                  {gerencialStep === "done" && (
                    <div className="space-y-5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded">
                          ✓ Informe Gerencial Generado por IA
                        </span>
                        <button 
                          onClick={() => setGerencialStep("idle")}
                          className="text-xs text-slate-400 hover:text-slate-600"
                        >
                          Reiniciar demo
                        </button>
                      </div>

                      {/* Financial visual charts simulation */}
                      <div className="grid grid-cols-3 gap-3">
                        <div className="border border-slate-100 rounded-xl p-3 text-center bg-slate-50">
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Margen EBITDA</span>
                          <span className="text-base font-extrabold text-indigo-600 block mt-1">24.5%</span>
                          <span className="text-[9px] text-indigo-700 font-bold bg-indigo-50 px-1 py-0.5 rounded">+2.3% vs anterior</span>
                        </div>
                        <div className="border border-slate-100 rounded-xl p-3 text-center bg-slate-50">
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Liquidez Corriente</span>
                          <span className="text-base font-extrabold text-slate-800 block mt-1">1.82</span>
                          <span className="text-[9px] text-slate-500 font-bold bg-slate-100 px-1 py-0.5 rounded">Rango óptimo</span>
                        </div>
                        <div className="border border-slate-100 rounded-xl p-3 text-center bg-slate-50">
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Endeudamiento</span>
                          <span className="text-base font-extrabold text-amber-600 block mt-1">42.1%</span>
                          <span className="text-[9px] text-amber-700 font-bold bg-amber-50 px-1 py-0.5 rounded">Alerta moderada</span>
                        </div>
                      </div>

                      {/* AI generated report */}
                      <div className="bg-slate-900 rounded-2xl p-4 text-slate-100 space-y-3">
                        <div className="flex items-center gap-1.5 text-xs text-indigo-400 font-bold font-mono">
                          <Bot className="h-4 w-4" />
                          <span>ANÁLISIS FINANCIERO REDACTADO POR IA</span>
                        </div>
                        <div className="text-xs space-y-2 leading-relaxed text-slate-300">
                          <p>
                            La compañía presenta una **utilidad neta de $42.5M COP**, con un excelente comportamiento del margen bruto (41.2%), jalonado por la reducción de costos operativos en el departamento de distribución.
                          </p>
                          <ul className="list-disc pl-4 space-y-1 text-slate-300">
                            <li>⚠️ **Alerta de Caja:** A pesar del EBITDA saludable, la cartera superior a 60 días aumentó un 12%. Se sugiere revisar la política de recaudo para evitar tensiones de liquidez de fin de mes.</li>
                            <li>📊 **Eficiencia Fiscal:** Se identificó una acumulación inusual de saldo a favor de IVA. Se propone planear un cruce de saldos o compensación para liberar flujo de efectivo.</li>
                          </ul>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={() => alert("Descargando PDF interactivo de Junta Directiva con logos personalizables.")}
                          className="flex-1 flex items-center justify-center gap-1.5 border border-slate-200 text-slate-700 text-xs font-bold py-2.5 px-4 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <Download className="h-4 w-4" />
                          <span>Descargar PDF para Junta</span>
                        </button>
                        <a
                          href="https://tools.mcconsultorias.com.co/dashboards"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-1 bg-indigo-600 text-white text-xs font-bold py-2.5 px-4 rounded-xl hover:bg-indigo-700 transition-colors"
                        >
                          <span>Subir mis estados financieros</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 4. EXTRACTOR DE FACTURAS PLAYGROUND */}
              {selectedFeatureId === "extractor-facturas" && (
                <div className="flex-1 flex flex-col justify-between">
                  {extractorStep === "idle" && (
                    <div className="space-y-6">
                      <div className="border border-dashed border-slate-200 rounded-2xl p-6 text-center bg-slate-50 flex flex-col items-center justify-center gap-3">
                        <div className="h-14 w-14 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400">
                          <FileText className="h-7 w-7" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-slate-700 block">Sube una foto de factura de compra o ticket de caja menor</span>
                          <span className="text-[10px] text-slate-400 block mt-1">Formatos soportados: PDF, JPG, PNG, HEIC</span>
                        </div>
                      </div>

                      <button
                        onClick={handleRunExtractor}
                        className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-bold py-3.5 px-6 rounded-2xl shadow-lg shadow-indigo-600/10 hover:bg-indigo-700 transition-colors cursor-pointer"
                      >
                        <Play className="h-4.5 w-4.5" />
                        <span>Extraer Factura de Ejemplo con IA</span>
                      </button>
                    </div>
                  )}

                  {extractorStep === "loading" && (
                    <div className="flex-1 flex flex-col items-center justify-center py-12 gap-4">
                      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600"></div>
                      <div className="text-center">
                        <p className="text-sm font-bold text-slate-800 animate-pulse">Leyendo texto y estructurando ítems...</p>
                        <p className="text-xs text-slate-400 mt-1">Extrayendo CUFE, NIT del emisor e impuestos (IVA, ReteFuente)...</p>
                      </div>
                    </div>
                  )}

                  {extractorStep === "done" && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded">
                          ✓ Datos extraídos con éxito • Emisor validado
                        </span>
                        <button 
                          onClick={() => setExtractorStep("idle")}
                          className="text-xs text-slate-400 hover:text-slate-600"
                        >
                          Cargar otra foto
                        </button>
                      </div>

                      {/* Extracted Invoice Card */}
                      <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50/50 space-y-3 text-xs">
                        <div className="grid grid-cols-2 gap-3 pb-3 border-b border-slate-100">
                          <div>
                            <span className="text-[9px] text-slate-400 block uppercase font-bold">Emisor / Proveedor</span>
                            <span className="font-extrabold text-slate-800">{MockInvoiceExtractionData.facturaEjemplo.emisor}</span>
                            <span className="text-[10px] text-slate-500 block">NIT: {MockInvoiceExtractionData.facturaEjemplo.nit}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-[9px] text-slate-400 block uppercase font-bold">Nº Factura de Venta</span>
                            <span className="font-bold text-slate-800">{MockInvoiceExtractionData.facturaEjemplo.numeroFactura}</span>
                            <span className="text-[10px] text-slate-500 block">Fecha: {MockInvoiceExtractionData.facturaEjemplo.fecha}</span>
                          </div>
                        </div>

                        {/* CUFE */}
                        <div className="flex items-center justify-between bg-white px-3 py-1.5 rounded-lg border border-slate-100 font-mono text-[9px] text-slate-500 overflow-hidden">
                          <span className="truncate max-w-[80%]">CUFE: {MockInvoiceExtractionData.facturaEjemplo.cufe}</span>
                          <button 
                            onClick={() => handleCopyCufe(MockInvoiceExtractionData.facturaEjemplo.cufe)}
                            className="text-indigo-600 font-bold hover:text-indigo-700 shrink-0 flex items-center gap-0.5 cursor-pointer"
                          >
                            <Copy className="h-3 w-3" />
                            <span>{copiedCufe ? "Copiado!" : "Copiar"}</span>
                          </button>
                        </div>

                        {/* Items list */}
                        <div>
                          <span className="text-[9px] text-slate-400 block uppercase font-bold mb-1.5">Ítems Extraídos:</span>
                          <div className="space-y-1.5">
                            {MockInvoiceExtractionData.facturaEjemplo.items.map((item, idx) => (
                              <div key={idx} className="flex justify-between items-start bg-white p-2 rounded-lg border border-slate-100">
                                <div>
                                  <span className="font-bold text-slate-800 block text-[11px]">{item.descripcion}</span>
                                  <span className="text-[10px] text-slate-400">Cant: {item.cantidad} • Unit: ${item.valorUnitario.toLocaleString()}</span>
                                </div>
                                <span className="font-bold text-slate-700">${item.subtotal.toLocaleString()}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Totales */}
                        <div className="pt-3 border-t border-slate-100 flex flex-col gap-1.5 font-semibold text-slate-600 bg-white p-3 rounded-xl border border-slate-100">
                          <div className="flex justify-between text-[11px]">
                            <span>Subtotal</span>
                            <span>${MockInvoiceExtractionData.facturaEjemplo.totales.subtotal.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between text-[11px]">
                            <span>IVA General (19%)</span>
                            <span>+${MockInvoiceExtractionData.facturaEjemplo.totales.iva19.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between text-[11px] text-amber-700">
                            <span>Retención en la Fuente Sugerida (4%)</span>
                            <span>-${MockInvoiceExtractionData.facturaEjemplo.totales.retencionFuenteSugerida.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-1.5 border-t border-slate-100">
                            <span>Total Neto a Pagar</span>
                            <span className="text-indigo-600">${MockInvoiceExtractionData.facturaEjemplo.totales.totalPagar.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={() => alert("Descargando fila de integración Excel para Siigo contabilidad.")}
                          className="flex-1 flex items-center justify-center gap-1.5 border border-slate-200 text-slate-700 text-xs font-bold py-2.5 px-4 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <Download className="h-4 w-4" />
                          <span>Descargar Fila de Excel</span>
                        </button>
                        <a
                          href="https://tools.mcconsultorias.com.co/extractor"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-1 bg-indigo-600 text-white text-xs font-bold py-2.5 px-4 rounded-xl hover:bg-indigo-700 transition-colors"
                        >
                          <span>Extraer mis facturas gratis</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 5. DECLARACIÓN DE RENTA PLAYGROUND */}
              {selectedFeatureId === "declaracion-renta" && (
                <div className="flex-1 flex flex-col justify-between">
                  {rentaStep === "idle" && (
                    <div className="space-y-6">
                      <div className="border border-dashed border-slate-200 rounded-2xl p-6 text-center bg-slate-50 flex flex-col items-center justify-center gap-3">
                        <Scale className="h-10 w-10 text-indigo-600" />
                        <div>
                          <h4 className="text-xs font-bold text-slate-700">Borrador Rápido del Formulario 210</h4>
                          <p className="text-[10px] text-slate-400 mt-1">Extrae y calcula cédula general de personas naturales de sus soportes en minutos.</p>
                        </div>
                      </div>

                      <button
                        onClick={handleRunRenta}
                        className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-bold py-3.5 px-6 rounded-2xl shadow-lg shadow-indigo-600/10 hover:bg-indigo-700 transition-colors cursor-pointer"
                      >
                        <Play className="h-4.5 w-4.5" />
                        <span>Generar Declaración de Ejemplo</span>
                      </button>
                    </div>
                  )}

                  {rentaStep === "loading" && (
                    <div className="flex-1 flex flex-col items-center justify-center py-12 gap-4">
                      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600"></div>
                      <div className="text-center">
                        <p className="text-sm font-bold text-slate-800 animate-pulse">Leyendo certificados tributarios y extractos...</p>
                        <p className="text-xs text-slate-400 mt-1">Clasificando renta líquida y aplicando límites de rentas exentas...</p>
                      </div>
                    </div>
                  )}

                  {rentaStep === "done" && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded">
                          ✓ Proyección Formulario 210 completada
                        </span>
                        <button 
                          onClick={() => setRentaStep("idle")}
                          className="text-xs text-slate-400 hover:text-slate-600"
                        >
                          Reiniciar demo
                        </button>
                      </div>

                      {/* Formulario 210 Mockup */}
                      <div className="border border-slate-300 rounded-xl overflow-hidden text-xs bg-amber-50/10 font-mono">
                        <div className="bg-slate-900 text-amber-400 p-2 text-center text-[10px] font-bold tracking-widest border-b border-slate-800">
                          DIAN • FORMULARIO 210 (CEDULAR PERSONAS NATURALES)
                        </div>
                        <div className="p-3 space-y-1.5 divide-y divide-slate-100 bg-white">
                          <div className="flex justify-between py-1 text-[11px]">
                            <span className="text-slate-500">Casilla 32: Patrimonio Líquido</span>
                            <span className="font-bold text-slate-800">$185.400.000</span>
                          </div>
                          <div className="flex justify-between py-1 text-[11px] pt-1.5">
                            <span className="text-slate-500">Casilla 43: Ingresos brutos de rentas de trabajo</span>
                            <span className="font-bold text-slate-800">$72.000.000</span>
                          </div>
                          <div className="flex justify-between py-1 text-[11px] pt-1.5 text-indigo-700">
                            <span className="text-slate-500">Casilla 50: Rentas exentas y deducciones limitadas</span>
                            <span className="font-bold">-$28.800.000</span>
                          </div>
                          <div className="flex justify-between py-1 text-[11px] pt-1.5">
                            <span className="text-slate-500">Casilla 92: Renta líquida gravable de la cédula general</span>
                            <span className="font-bold text-slate-800">$43.200.000</span>
                          </div>
                          <div className="flex justify-between py-1 text-xs pt-1.5 text-slate-900 bg-slate-50 px-2 font-sans font-bold">
                            <span>Casilla 114: IMPUESTO NETO DE RENTA</span>
                            <span className="text-indigo-700 font-mono">$1.450.000</span>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-xl bg-amber-50 p-3 text-[11px] text-amber-800 flex items-start gap-1.5">
                        <Info className="h-4 w-4 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold">Optimización Aplicada:</span> Se calculó de forma automática el beneficio de renta exenta del 25% (Art. 206 numeral 10) y se aplicó el límite de las 1.340 UVTs anuales de forma estricta.
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={() => alert("Generando archivo borrador de renta.")}
                          className="flex-1 flex items-center justify-center gap-1.5 border border-slate-200 text-slate-700 text-xs font-bold py-2.5 px-4 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <Download className="h-4 w-4" />
                          <span>Descargar Borrador en Excel</span>
                        </button>
                        <a
                          href="https://renta.mcconsultorias.com.co"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-1 bg-indigo-600 text-white text-xs font-bold py-2.5 px-4 rounded-xl hover:bg-indigo-700 transition-colors"
                        >
                          <span>Declarar Personas Naturales</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 6. TRIBUTAR-IA (REAL CHAT BOT) PLAYGROUND */}
              {selectedFeatureId === "tributar-ia" && (
                <div className="flex-1 flex flex-col justify-between h-[450px]">
                  
                  {/* Chat Messages Frame */}
                  <div className="flex-1 overflow-y-auto bg-slate-50/70 rounded-2xl p-4 border border-slate-100 max-h-[290px] space-y-3 mb-4">
                    {chatMessages.map((msg) => (
                      <div 
                        key={msg.id}
                        className={`flex gap-2.5 max-w-[85%] ${
                          msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                        }`}
                      >
                        <div className={`h-7 w-7 rounded-lg flex items-center justify-center shrink-0 text-white ${
                          msg.role === "user" ? "bg-slate-700" : "bg-indigo-600"
                        }`}>
                          {msg.role === "user" ? <User className="h-4.5 w-4.5" /> : <Bot className="h-4.5 w-4.5" />}
                        </div>
                        <div className={`p-3 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap ${
                          msg.role === "user" 
                            ? "bg-slate-900 text-white rounded-tr-none" 
                            : "bg-white text-slate-800 border border-slate-100 shadow-sm rounded-tl-none"
                        }`}>
                          {msg.content.split("**").map((part, index) => {
                            if (index % 2 === 1) {
                              return <strong key={index} className="font-extrabold text-slate-900 bg-indigo-50 px-1 rounded">{part}</strong>;
                            }
                            return part;
                          })}
                        </div>
                      </div>
                    ))}

                    {chatLoading && (
                      <div className="flex gap-2.5 max-w-[85%]">
                        <div className="h-7 w-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center animate-pulse shrink-0">
                          <Bot className="h-4.5 w-4.5" />
                        </div>
                        <div className="bg-white text-slate-500 border border-slate-100 p-3 rounded-2xl text-xs rounded-tl-none flex items-center gap-2">
                          <div className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce"></div>
                          <div className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce delay-100"></div>
                          <div className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce delay-200"></div>
                        </div>
                      </div>
                    )}
                    <div ref={chatEndRef} />
                  </div>

                  {/* Quick-Prompt Toggles */}
                  <div className="mb-4">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Consultas tributarias rápidas:</span>
                    <div className="flex flex-wrap gap-1.5">
                      <button 
                        onClick={() => handleSendChatMessage("¿Cómo deduzco el 50% del 4x1000 según el artículo 115?")}
                        className="text-[10px] font-medium text-slate-700 bg-white border border-slate-200 px-2.5 py-1 rounded-full hover:bg-indigo-50 hover:border-indigo-500 hover:text-indigo-800 transition-all text-left truncate max-w-[220px] cursor-pointer"
                      >
                        ¿El 4x1000 es deducible?
                      </button>
                      <button 
                        onClick={() => handleSendChatMessage("¿Cuáles son las tarifas de retención por honorarios para personas jurídicas?")}
                        className="text-[10px] font-medium text-slate-700 bg-white border border-slate-200 px-2.5 py-1 rounded-full hover:bg-indigo-50 hover:border-indigo-500 hover:text-indigo-800 transition-all text-left truncate max-w-[220px] cursor-pointer"
                      >
                        Retención por honorarios
                      </button>
                      <button 
                        onClick={() => handleSendChatMessage("¿Cómo me ayuda el extractor en la auditoría preventiva de la DIAN?")}
                        className="text-[10px] font-medium text-slate-700 bg-white border border-slate-200 px-2.5 py-1 rounded-full hover:bg-indigo-50 hover:border-indigo-500 hover:text-indigo-800 transition-all text-left truncate max-w-[220px] cursor-pointer"
                      >
                        ¿Auditoría DIAN?
                      </button>
                    </div>
                  </div>

                  {/* Input form */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSendChatMessage()}
                      placeholder="Pregunta sobre el Estatuto Tributario colombiano..."
                      className="flex-1 bg-white border border-slate-200 px-4 py-2.5 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
                    />
                    <button
                      onClick={() => handleSendChatMessage()}
                      className="bg-indigo-600 text-white p-2.5 rounded-xl hover:bg-indigo-700 transition-all cursor-pointer shadow shadow-indigo-600/15 flex items-center justify-center shrink-0"
                    >
                      <Send className="h-4.5 w-4.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
