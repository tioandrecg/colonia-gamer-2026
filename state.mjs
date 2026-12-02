import { jsonResponse, loadConfig } from "./_lib/store.mjs";

export default async (req) => {
  if (req.method !== "GET") {
    return jsonResponse({ error: "Método não permitido" }, 405);
  }

  try {
    const config = await loadConfig();
    return jsonResponse({
      logistics: config.logistics,
      teams: config.teams,
      schedule: config.schedule,
      notices: config.notices
    });
  } catch (err) {
    console.error("Erro em /api/state:", err);
    return jsonResponse({ error: "Erro ao carregar dados públicos." }, 500);
  }
};
