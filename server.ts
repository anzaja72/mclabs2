import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    console.warn("GEMINI_API_KEY is not configured or has placeholder value.");
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Tributar-IA Chatbot endpoint
app.post("/api/tributar-ia", async (req, res) => {
  const { message, history } = req.body;

  if (!message) {
    res.status(400).json({ error: "El mensaje es requerido" });
    return;
  }

  try {
    const client = getGeminiClient();
    
    // System instruction for Colombian tax AI
    const systemInstruction = `Eres "Tributar-IA", un consultor fiscal experto entrenado en el Estatuto Tributario colombiano, las Normas Internacionales de Información Financiera (NIIF), el Plan Único de Cuentas (PUC) y las directrices de la DIAN. 
Responde de manera profesional, estructurada, precisa y amigable para un contador o empresario colombiano. 
Donde sea posible, menciona artículos específicos del Estatuto Tributario de Colombia (por ejemplo, Art. 115, Art. 210, deducciones, retención en la fuente, el gravamen a los movimientos financieros - 4x1000).
Tu tono debe ser técnico pero digerible, inspirando confianza técnica y demostrando el poder de la IA calibrada para Colombia.
Usa viñetas para estructurar respuestas complejas.`;

    if (client) {
      // Map history to parts if present
      const contents: any[] = [];
      if (history && Array.isArray(history)) {
        for (const chatTurn of history) {
          contents.push({
            role: chatTurn.role === "user" ? "user" : "model",
            parts: [{ text: chatTurn.content }]
          });
        }
      }
      
      contents.push({
        role: "user",
        parts: [{ text: message }]
      });

      const response = await client.models.generateContent({
        model: "gemini-3.6-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const text = response.text || "No se pudo generar una respuesta.";
      res.json({ response: text, isDemo: false });
    } else {
      // Fallback answers when API key is missing (provides a wonderful user experience instead of a blank error)
      const lowercaseMsg = message.toLowerCase();
      let responseText = "";

      if (lowercaseMsg.includes("4x1000") || lowercaseMsg.includes("gmf") || lowercaseMsg.includes("gravamen")) {
        responseText = `### Tratamiento del GMF (4x1000) en Colombia 🇨🇴

De acuerdo con el **Artículo 115 del Estatuto Tributario colombiano**, el Gravamen a los Movimientos Financieros (GMF) es **deducible en un 50%** en la declaración de renta de las personas jurídicas y naturales, independientemente de que tenga o no relación de causalidad con la actividad productora de renta.

**Puntos Clave para tu contabilidad:**
1. **Deducibilidad parcial:** Solo puedes tomar como deducción el **50%** de lo efectivamente pagado en el año gravable. El otro 50% se registra como un gasto no deducible.
2. **Requisito de soporte:** Debe estar debidamente certificado por la entidad financiera correspondiente (Extracto bancario donde se desglose el valor cobrado).
3. **Registro Contable (PUC):**
   * **Débito:** Cuenta de gastos por impuestos \`511595\` (Otros - GMF) por el 100%.
   * **Cierre Fiscal:** Al cierre, el 50% se lleva como diferencia fiscal de gasto deducible y el otro 50% como gasto no deducible en la conciliación fiscal (Formulario 2516).

*(Nota: Esta respuesta fue generada por el motor de demostración de Tributar-IA, ya que la clave de API de Gemini no está configurada en la plataforma).*`;
      } else if (lowercaseMsg.includes("retencion") || lowercaseMsg.includes("retefuente") || lowercaseMsg.includes("honorarios")) {
        responseText = `### Retención en la Fuente por Honorarios y Servicios (Año 2026) 🇨🇴

La retención en la fuente a título de impuesto sobre la renta para honorarios y servicios varía según el perfil del perceptor de los ingresos y si cumple o no con la declaración de la subcategoría de servicios personales.

**Tarifas de Retención Aplicables:**
1. **Honorarios (Personas Jurídicas):** La tarifa general es del **11%** del valor del pago o abono en cuenta.
2. **Honorarios (Personas Naturales):**
   * **Tarifa del 10%:** Si el beneficiario del pago no ha contratado o vinculado dos (2) o más trabajadores o contratistas asociados a la actividad por un término igual o superior a noventa (90) días continuos o discontinuos en el año gravable.
   * **Tarifa del 11%:** Si el beneficiario ha contratado a 2 o más personas bajo las condiciones anteriores, o si opta expresamente por la tarifa del 11%.
3. **Servicios Generales:** La tarifa es del **4%** para personas jurídicas y del **6%** para personas naturales no declarantes.

**Soporte Contable:** Debe emitirse el certificado de retenciones anual y contabilizar en la cuenta PUC \`236515\` (Retención por Honorarios) o \`135515\` (Anticipo de Impuestos - ReteFuente) según corresponda.

*(Nota: Esta respuesta fue generada por el motor de demostración de Tributar-IA, ya que la clave de API de Gemini no está configurada en la plataforma).*`;
      } else if (lowercaseMsg.includes("iva") || lowercaseMsg.includes("factura") || lowercaseMsg.includes("electrónica")) {
        responseText = `### Facturación Electrónica e IVA en Colombia 🇨🇴

En Colombia, el sistema de facturación electrónica es administrado por la DIAN bajo el **Estatuto Tributario (Artículos 615 a 618-3)**. Cualquier diferencia entre la facturación reportada a la DIAN y el libro auxiliar contable genera un alto riesgo de fiscalización inmediata.

**Aspectos Críticos de Auditoría Preventiva con MC Labs:**
1. **Validación de CUFE:** Cada factura de venta o compra debe contar con su correspondiente Código Único de Factura Electrónica (CUFE) validado ante la DIAN.
2. **Eventos de Aceptación:** Para deducir costos y gastos, el adquirente debe realizar el acuse de recibo y la aceptación de los bienes/servicios (Tres eventos obligatorios de la Resolución 000085 de 2022).
3. **Cruce de Cifras (Auxiliar vs. Reporte XML):** MC Labs automatiza este cruce comparando el XML recibido directamente de la DIAN con la cuenta de IVA generado (\`240805\`) e IVA descontable (\`240810\`) de tu software contable.

*(Nota: Esta respuesta fue generada por el motor de demostración de Tributar-IA, ya que la clave de API de Gemini no está configurada en la plataforma).*`;
      } else {
        responseText = `### Consultoría Fiscal Tributar-IA 🇨🇴

¡Hola! Soy **Tributar-IA**, tu consultor tributario especializado. He recibido tu consulta: *"${message}"*.

Como consultor fiscal experto entrenado en la normativa contable y tributaria de Colombia, puedo ayudarte con:
* **Estatuto Tributario (ET):** Deducciones, renta líquida gravable, retenciones en la fuente, GMF, IVA, e impuesto de industria y comercio (ICA).
* **PUC y NIIF:** Dinámicas contables de cuentas bajo estándares internacionales de información financiera.
* **Cierres y Conciliaciones:** Auditorías preventivas de medios magnéticos y conciliación fiscal (Formato 2516).

**Ejemplo de consulta técnica que puedes hacerme:**
* *"¿Cómo deduzco el 50% del 4x1000 según el artículo 115?"*
* *"¿Cuáles son las tarifas de retención por honorarios para personas jurídicas?"*
* *"¿Cómo audito el IVA generado reportado a la DIAN contra mi Siigo?"*

*(Nota: Esta respuesta fue generada por el motor de demostración de Tributar-IA. Configura la clave GEMINI_API_KEY en la pestaña Secrets para obtener acceso completo a las consultas inteligentes en tiempo real sobre cualquier tema).*`;
      }

      res.json({ response: responseText, isDemo: true });
    }
  } catch (error: any) {
    console.error("Error in Tributar-IA handler:", error);
    res.status(500).json({ error: error.message || "Error interno del servidor" });
  }
});

// Start the Vite server or serve built resources
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
