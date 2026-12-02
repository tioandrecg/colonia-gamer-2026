import { jsonResponse, loadConfig } from "./_lib/store.mjs";

export default async (req) => {
  if (req.method !== "GET") {
    return jsonResponse({ error: "Método não permitido" }, 405);
  }

  try {
    const config = await loadConfig();
    return jsonResponse({
      whatsappNumber: config.whatsappNumber,
      whatsappDisplay: config.whatsappDisplay,
      instagram: config.instagram,
      generalArtUrl: config.generalArtUrl,
      condosSummary: config.condos.map((c) => ({
        id: c.id,
        name: c.name,
        dates: c.dates,
        hours: c.hours
      }))
    });
  } catch (err) {
    console.error("Erro em /api/state:", err);
    return jsonResponse({ error: "Erro ao carregar dados públicos." }, 500);
  }
};
