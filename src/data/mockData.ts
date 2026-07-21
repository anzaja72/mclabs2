import { Feature, CreditPackage, FAQItem } from "../types";

export const ColombianFeatures: Feature[] = [
  {
    id: "conciliacion-bancaria",
    title: "Conciliación Bancaria Automática",
    badge: "Más Utilizada",
    shortDescription: "Cruza extractos de bancos nacionales contra tu libro auxiliar y propone asientos de ajuste PUC.",
    description: "Sube el extracto bancario en PDF o Excel de cualquier banco colombiano (Bancolombia, Davivienda, Bogotá, etc.) y el libro auxiliar contable. La IA lee el documento, concilia las partidas, aísla notas débito/crédito, identifica el 4x1000 y te propone los asientos de ajuste.",
    problem: "Puntear a mano cientos de transacciones bancarias, comisiones e IVA en un libro Excel eterno.",
    solution: "La IA lee el extracto, empareja descripciones complejas o referencias de transferencias bancarias por algoritmos fonéticos y de fechas, identificando desajustes al instante.",
    benefit: "Reducción de 5 horas de trabajo aburrido a un clic. Exportación en Excel lista para subir a Siigo o World Office."
  },
  {
    id: "conciliacion-dian",
    title: "Conciliación DIAN (Auditoría)",
    badge: "Seguridad Fiscal",
    shortDescription: "Cruza facturas electrónicas de la DIAN contra tu contabilidad para evitar sanciones.",
    description: "Cruza el reporte de facturación electrónica XML emitido por la DIAN contra tu auxiliar contable por NIT. Detecta al instante facturas de proveedores no registradas, duplicidades o discrepancias en retenciones e IVA.",
    problem: "Sanciones de la DIAN por diferencias entre el reporte de facturación electrónica y lo declarado en IVA y Retención.",
    solution: "Auditoría preventiva que cruza NIT por NIT y CUFE por CUFE, emitiendo alertas tipo semáforo sobre discrepancias críticas.",
    benefit: "Dormir tranquilo. Mitiga el 100% del riesgo de auditorías sorpresa de la DIAN."
  },
  {
    id: "analisis-gerencial",
    title: "Tableros y Análisis Gerencial",
    badge: "Valor Agregado",
    shortDescription: "Cierres contables automáticos transformados en un informe visual y narrativo para la junta.",
    description: "Transforma tu balance de comprobación o libro auxiliar en estados financieros interactivos (Balance General y Estado de Resultados bajo NIIF), complementados con un informe narrativo redactado por IA explicando ratios de rentabilidad, EBITDA y alertas.",
    problem: "Presentar informes fríos en Excel que los clientes de la pyme o los directivos de la junta no entienden.",
    solution: "Generación visual e instantánea de estados financieros estructurados con análisis gerencial comprensible redactado automáticamente por un analista financiero virtual.",
    benefit: "Posiciona tu perfil como asesor estratégico de la empresa, no solo un digitador de cuentas."
  },
  {
    id: "extractor-facturas",
    title: "Extractor Inteligente de Facturas",
    badge: "Cero Digitación",
    shortDescription: "Extrae emisor, NIT, CUFE, ítems e impuestos de fotos o PDFs sin digitar una sola línea.",
    description: "Sube facturas físicas, fotos tomadas con el celular (HEIC, JPG) o PDFs. La IA extrae de forma estructurada los datos del emisor, NIT, número, fecha, ítems individuales, tarifas de IVA, retenciones sugeridas y CUFE.",
    problem: "Pasar horas digitando facturas de compra y cajas menores al software contable de una en una.",
    solution: "Lectura inteligente de documentos (OCR + IA semántica) que reconoce estructuras no estándar y las convierte en filas de Excel estructuradas.",
    benefit: "Ahorra el 90% del tiempo de digitación. Erradica errores de dedo en NITs o valores."
  },
  {
    id: "declaracion-renta",
    title: "Declaración de Renta Naturales",
    badge: "Formulario 210",
    shortDescription: "Genera el borrador del Formulario 210 a partir de certificados y soportes de renta.",
    description: "Carga extractos, certificados tributarios de bancos, certificados de retención y el reporte de terceros DIAN. El sistema los procesa, clasifica los ingresos por cédulas (general, pensiones, dividendos) y proyecta el Formulario 210.",
    problem: "Consolidar decenas de PDF de soportes anuales, extractos bancarios y rentas de capital de forma manual.",
    solution: "Clasificación automática en la cédula correspondiente bajo el régimen tributario de Colombia, optimizando deducciones permitidas.",
    benefit: "Elabora declaraciones de renta impecables 5 veces más rápido."
  },
  {
    id: "tributar-ia",
    title: "Tributar-IA (Agente Fiscal)",
    badge: "Consultor 24/7",
    shortDescription: "Tu experto en el Estatuto Tributario colombiano para resolver dudas complejas en segundos.",
    description: "Un sofisticado sistema de agentes de inteligencia artificial entrenado con la normatividad tributaria colombiana, conceptos DIAN, convenios de doble tributación y sentencias del Consejo de Estado.",
    problem: "Tardar horas buscando conceptos DIAN o interpretaciones del Estatuto Tributario para resolver un caso complejo.",
    solution: "Respuestas técnicas inmediatas, fundamentadas con artículos específicos de la ley colombiana y análisis de contingencias.",
    benefit: "Tener un experto tributario al alcance de tu mano, reduciendo drásticamente el riesgo de un mal asesoramiento."
  }
];

export const CreditPackages: CreditPackage[] = [
  {
    name: "Prueba Gratuita",
    credits: 30,
    priceCOP: 0,
    pricePerCredit: 0,
    extraBonus: "Créditos de Bienvenida",
    isPopular: false,
    idealFor: "Explorar las herramientas"
  },
  {
    name: "MC Pack 100",
    credits: 100,
    priceCOP: 100000,
    pricePerCredit: 1000,
    extraBonus: "Tarifa estándar",
    isPopular: false,
    idealFor: "Contadores independientes"
  },
  {
    name: "MC Pack 200",
    credits: 250, // 200 + 25% extra = 250
    priceCOP: 200000,
    pricePerCredit: 800,
    extraBonus: "+25% créditos extra gratis",
    isPopular: true,
    idealFor: "Pequeñas firmas de contabilidad"
  },
  {
    name: "MC Pack 500",
    credits: 715, // 500 + 43% extra = 715
    priceCOP: 500000,
    pricePerCredit: 699,
    extraBonus: "+43% créditos extra gratis",
    isPopular: false,
    idealFor: "Firms y Outsourcings medianos"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "¿Mis datos y los de mis clientes están seguros?",
    answer: "Totalmente seguro. MC Labs cuenta con un Escudo de Privacidad avanzado. Antes de enviar cualquier documento a los procesadores de IA, anonimizamos datos altamente sensibles (como cédulas específicas o nombres completos de personas naturales) y los reemplazamos con tokens seguros. Además, nunca guardamos la información para entrenar modelos públicos; tus datos son privados y se eliminan de la sesión activa tras el procesamiento."
  },
  {
    question: "¿Qué formatos de archivo soporta la plataforma?",
    answer: "Soportamos todos los formatos reales colombianos. Leemos archivos de Excel y PDF exportados directamente de Siigo, Alegra, World Office, Helisa y otros. Adicionalmente, el extractor de facturas soporta PDFs originales, escaneos e incluso fotos tomadas directamente desde celulares con formatos modernos como HEIC de iPhone o JPG."
  },
  {
    question: "¿Cuánto tiempo duran los créditos que compro?",
    answer: "Todos los paquetes de créditos adquiridos en MC Labs tienen una vigencia extendida de 12 meses exactos a partir del momento de la compra. Si compras otro paquete dentro de la vigencia, el saldo restante se acumula."
  },
  {
    question: "¿Cómo funciona la garantía de devolución de créditos?",
    answer: "Tenemos una política estricta de cero frustración contable. Si subes un documento ilegible, o el proceso de IA falla en la conciliación o extracción por errores del archivo, el sistema detecta automáticamente el error y reintegra los créditos descontados a tu saldo de inmediato. Cero riesgo financiero."
  },
  {
    question: "¿Tienen soporte directo si tengo dudas con un archivo?",
    answer: "Sí, claro. MC Labs es respaldado por un equipo de soporte técnico y contable con amplia experiencia colombiana. Si tienes problemas de lectura con un formato contable particular o necesitas asesoría para estructurar tus auxiliares, puedes abrir un ticket de soporte directo desde la plataforma para recibir ayuda en minutos."
  },
  {
    question: "¿Cómo se consumen los créditos en la plataforma?",
    answer: "Los consumos son claros y basados puramente en uso: Procesar una conciliación bancaria completa, auditar un mes de facturación de la DIAN o generar un tablero gerencial cuesta 12 créditos. Extraer la información estructurada por ítems de una factura de compra cuesta 1 crédito."
  }
];

// Rich datasets for interactive simulators
export const MockBankConciliationData = {
  extracto: [
    { fecha: "05/07/2026", descripcion: "TRANSFERENCIA RECIBIDA PSE - APARTAMENTOS SAS", valor: 2450000, tipo: "Credito" },
    { fecha: "08/07/2026", descripcion: "COBRO COMISION PORTAL EMPRESARIAL", valor: -18500, tipo: "Debito" },
    { fecha: "08/07/2026", descripcion: "COBRO G.M.F. 4X1000 AUTOMATICO", valor: -9800, tipo: "Debito" },
    { fecha: "12/07/2026", descripcion: "RETIRO CAJERO ELECTRONICO", valor: -400000, tipo: "Debito" },
    { fecha: "15/07/2026", descripcion: "CONSIGNACION RECAUDO LOCAL 102", valor: 1200000, tipo: "Credito" },
  ],
  libroAuxiliar: [
    { fecha: "05/07/2026", descripcion: "Recibo de Caja - PSE Recaudo Apartamento 402", valor: 2450000, documento: "RC-104", cuenta: "110505" },
    { fecha: "12/07/2026", descripcion: "Retiro para caja menor - Egreso 205", valor: -400000, documento: "CE-205", cuenta: "111005" },
    { fecha: "15/07/2026", descripcion: "Recibo de Caja - Deposito Local 102", valor: 1200000, documento: "RC-105", cuenta: "110505" },
  ],
  resultadoConciliado: {
    emparejados: [
      { extractoItem: "PSE - APARTAMENTOS SAS ($2.450.000)", auxiliarItem: "RC-104 ($2.450.000)", estado: "OK", observacion: "Cruza al 100%" },
      { extractoItem: "RETIRO CAJERO ELECTRONICO (-$400.000)", auxiliarItem: "CE-205 (-$400.000)", estado: "OK", observacion: "Cruza al 100%" },
      { extractoItem: "CONSIGNACION RECAUDO LOCAL 102 ($1.200.000)", auxiliarItem: "RC-105 ($1.200.000)", estado: "OK", observacion: "Cruza al 100%" },
    ],
    diferencias: [
      { item: "COBRO COMISION PORTAL EMPRESARIAL", valor: -18500, tipo: "Extracto sin contabilizar", estado: "Alerta", cuentaPUC: "530515 (Comisiones Bancarias)" },
      { item: "COBRO G.M.F. 4X1000 AUTOMATICO", valor: -9800, tipo: "GMF por causar (Deducible 50%)", estado: "Alerta", cuentaPUC: "511595 (GMF - 50% Deducible / 50% No Deducible)" }
    ],
    asientoSugerido: [
      { codigo: "530515", cuenta: "Gastos Financieros - Comisiones", debito: 18500, credito: 0 },
      { codigo: "511595", cuenta: "Impuestos - Gravamen Mov. Financiero (50% Deducible)", debito: 4900, debitoNoDeducible: 4900, credito: 0 },
      { codigo: "111005", cuenta: "Bancos Nacionales (Bancolombia)", debito: 0, credito: 28300 }
    ]
  }
};

export const MockDianAuditData = {
  reporteDIAN: [
    { nit: "900.123.456-7", razonSocial: "PROVEEDORA COLOMBIANA S.A.S.", facturasCount: 4, subtotal: 15400000, iva: 2926000, retencion: 539000 },
    { nit: "860.555.222-1", razonSocial: "ENERGIA DE COLOMBIA ESP", facturasCount: 1, subtotal: 1850000, iva: 351500, retencion: 0 },
    { nit: "901.888.777-4", razonSocial: "SUMINISTROS DE OFICINA LTDA", facturasCount: 2, subtotal: 620000, iva: 117800, retencion: 24800 },
  ],
  resultadoCruce: [
    { 
      nit: "900.123.456-7", 
      empresa: "PROVEEDORA COLOMBIANA S.A.S.", 
      valorDIAN: 18326000, 
      valorAuxiliar: 18326000, 
      diferencia: 0, 
      estado: "OK", 
      comentario: "Cruza perfectamente con tus registros de compras." 
    },
    { 
      nit: "860.555.222-1", 
      empresa: "ENERGIA DE COLOMBIA ESP", 
      valorDIAN: 2201500, 
      valorAuxiliar: 0, 
      diferencia: -2201500, 
      estado: "Critico", 
      comentario: "Factura emitida por el proveedor de energía no ha sido causada en tu libro auxiliar contable." 
    },
    { 
      nit: "901.888.777-4", 
      empresa: "SUMINISTROS DE OFICINA LTDA", 
      valorDIAN: 737800, 
      valorAuxiliar: 713000, 
      diferencia: -24800, 
      estado: "Revisar", 
      comentario: "Diferencia de $24.800: Olvidaste registrar la retención en la fuente del 4% en el pasivo auxiliar." 
    }
  ]
};

export const MockInvoiceExtractionData = {
  facturaEjemplo: {
    emisor: "TECNOLOGIAS DE COLOMBIA S.A.S.",
    nit: "900.987.654-3",
    numeroFactura: "SETT-1823",
    fecha: "20/07/2026",
    cufe: "4b92b3a1a9e8d47b0e12d34a56c78e90f23a45bc12de34fa56789abc012def34",
    items: [
      { descripcion: "Licenciamiento Servidores Cloud Pro - Periodo Julio", cantidad: 1, valorUnitario: 3500000, subtotal: 3500000, iva: 665000 },
      { descripcion: "Soporte Técnico Especializado e Infraestructura", cantidad: 4, valorUnitario: 120000, subtotal: 480000, iva: 91200 }
    ],
    totales: {
      subtotal: 3980000,
      iva19: 756200,
      retencionFuenteSugerida: 159200, // 4% sobre servicios
      totalPagar: 4736200
    }
  }
};
