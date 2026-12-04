import { jsonResponse, loadConfig, normalizePass, saveConfig } from "./_lib/store.mjs";

export default async (req) => {
  if (req.method !== "POST") {
    return jsonResponse({ error: "Método não permitido" }, 405);
  }

  try {
    const body = await req.json();
    const pass = normalizePass(req.headers.get("x-family-password") || body?.password);
    const childName = String(body?.childName || "").trim();
    const message = String(body?.message || "").trim();

    if (!pass) {
      return jsonResponse({ error: "Senha do condomínio necessária." }, 401);
    }
    if (!message) {
      return jsonResponse({ error: "Escreva o recado antes de enviar." }, 400);
    }

    const config = await loadConfig();
    const idx = config.condos.findIndex((c) => normalizePass(c.familyPassword) === pass);
    if (idx === -1) {
      return jsonResponse({ error: "Condomínio não encontrado." }, 401);
    }

    const dateStr = new Date().toLocaleString("pt-BR", {
      timeZone: "America/Campo_Grande",
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });

    const note = {
      id: "rec-" + Date.now(),
      childName: childName || "Família",
      message,
      seen: false,
      dateStr,
      createdAt: new Date().toISOString()
    };

    config.condos[idx].parentNotes = [note, ...(config.condos[idx].parentNotes || [])];
    await saveConfig(config);

    return jsonResponse({ ok: true, note, parentNotes: config.condos[idx].parentNotes });
  } catch (err) {
    console.error("Erro em /api/family-note:", err);
    return jsonResponse({ error: "Erro ao enviar recado para os professores." }, 500);
  }
};
