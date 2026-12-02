import { jsonResponse, loadConfig, loadPhotosIndex, normalizePass } from "./_lib/store.mjs";

export default async (req) => {
  if (req.method !== "POST") {
    return jsonResponse({ error: "Método não permitido" }, 405);
  }

  try {
    const body = await req.json();
    const inputPass = normalizePass(body?.password);
    const config = await loadConfig();
    const expectedPass = normalizePass(config.familyPassword);

    if (!inputPass || inputPass !== expectedPass) {
      return jsonResponse({ ok: false, error: "Senha incorreta. Tente novamente." }, 401);
    }

    const photos = await loadPhotosIndex();
    return jsonResponse({
      ok: true,
      photos,
      logistics: config.logistics,
      teams: config.teams,
      schedule: config.schedule,
      notices: config.notices
    });
  } catch (err) {
    console.error("Erro em /api/verify-family:", err);
    return jsonResponse({ error: "Erro ao validar senha da família." }, 500);
  }
};
