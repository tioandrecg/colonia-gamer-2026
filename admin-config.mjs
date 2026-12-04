import crypto from "node:crypto";
import {
  getAppStore,
  jsonResponse,
  loadConfig,
  loadPhotosIndex,
  normalizePass,
  saveConfig
} from "./_lib/store.mjs";

export default async (req) => {
  if (req.method !== "POST") {
    return jsonResponse({ error: "Método não permitido" }, 405);
  }

  try {
    const body = await req.json();
    const headerPass = normalizePass(req.headers.get("x-admin-password"));
    const bodyPass = normalizePass(body?.adminPassword || headerPass);

    const config = await loadConfig();
    if (!bodyPass || bodyPass !== normalizePass(config.adminPassword)) {
      return jsonResponse({ ok: false, error: "Senha administrativa incorreta." }, 401);
    }

    if (body?.action === "login") {
      const photos = await loadPhotosIndex();
      return jsonResponse({ ok: true, config, photos });
    }

    if (body?.action === "save_condo" && body.condo && body.condo.id) {
      const idx = config.condos.findIndex((c) => c.id === body.condo.id);
      if (idx >= 0) {
        config.condos[idx] = { ...config.condos[idx], ...body.condo };
      } else {
        config.condos.push(body.condo);
      }
      await saveConfig(config);
      return jsonResponse({ ok: true, config });
    }

    if (body?.action === "delete_condo" && body.condoId) {
      config.condos = config.condos.filter((c) => c.id !== body.condoId);
      await saveConfig(config);
      return jsonResponse({ ok: true, config });
    }

    if (body?.action === "upload_art" && body.dataBase64) {
      const cleanBase64 = String(body.dataBase64).replace(/^data:[^;]+;base64,/, "");
      const buffer = Buffer.from(cleanBase64, "base64");
      if (!buffer.length) {
        return jsonResponse({ error: "Imagem inválida." }, 400);
      }
      const id = "art-" + crypto.randomUUID();
      const store = getAppStore();
      await store.set(`photo-data:${id}`, buffer, {
        metadata: { mimeType: "image/jpeg", filename: `${id}.jpg` }
      });
      const url = `/api/photo-file?id=${encodeURIComponent(id)}`;

      if (body.target === "general") {
        config.generalArtUrl = url;
      } else if (body.condoId) {
        const idx = config.condos.findIndex((c) => c.id === body.condoId);
        if (idx >= 0) config.condos[idx].artUrl = url;
      }
      await saveConfig(config);
      return jsonResponse({ ok: true, url, config });
    }

    if (typeof body?.newAdminPassword === "string" && body.newAdminPassword.trim().length >= 4) {
      config.adminPassword = body.newAdminPassword.trim().toUpperCase();
      await saveConfig(config);
      return jsonResponse({ ok: true });
    }

    return jsonResponse({ error: "Ação administrativa inválida." }, 400);
  } catch (err) {
    console.error("Erro em /api/admin-config:", err);
    return jsonResponse({ error: "Erro ao salvar configurações." }, 500);
  }
};
