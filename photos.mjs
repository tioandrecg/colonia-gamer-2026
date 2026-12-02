import crypto from "node:crypto";
import {
  getAppStore,
  jsonResponse,
  loadConfig,
  loadPhotosIndex,
  normalizePass,
  savePhotosIndex
} from "./_lib/store.mjs";

function isAdminAuthorized(req, config) {
  const adminPass = normalizePass(req.headers.get("x-admin-password"));
  return Boolean(adminPass && adminPass === normalizePass(config.adminPassword));
}

function isFamilyOrAdminAuthorized(req, config) {
  if (isAdminAuthorized(req, config)) return true;
  const familyPass = normalizePass(req.headers.get("x-family-password"));
  return Boolean(familyPass && familyPass === normalizePass(config.familyPassword));
}

export default async (req) => {
  try {
    const config = await loadConfig();

    if (req.method === "GET") {
      if (!isFamilyOrAdminAuthorized(req, config)) {
        return jsonResponse({ error: "Acesso não autorizado." }, 401);
      }
      const photos = await loadPhotosIndex();
      return jsonResponse({ photos });
    }

    if (req.method === "POST") {
      if (!isAdminAuthorized(req, config)) {
        return jsonResponse({ error: "Acesso administrativo necessário." }, 401);
      }

      const body = await req.json();
      const { dayId, dayLabel, dataBase64, mimeType, filename } = body || {};

      if (!dayId || !dayLabel || !dataBase64) {
        return jsonResponse({ error: "Dados da foto incompletos." }, 400);
      }

      const cleanBase64 = String(dataBase64).replace(/^data:[^;]+;base64,/, "");
      const buffer = Buffer.from(cleanBase64, "base64");
      if (!buffer.length) {
        return jsonResponse({ error: "Imagem inválida ou vazia." }, 400);
      }

      const id = crypto.randomUUID();
      const safeMime = typeof mimeType === "string" && mimeType.startsWith("image/")
        ? mimeType
        : "image/jpeg";
      const safeFilename = typeof filename === "string" && filename.trim()
        ? filename.trim().replace(/[^a-zA-Z0-9._-]/g, "_")
        : `colonia-gamer-${id.slice(0, 8)}.jpg`;

      const store = getAppStore();
      await store.set(`photo-data:${id}`, buffer, {
        metadata: {
          mimeType: safeMime,
          filename: safeFilename
        }
      });

      const entry = {
        id,
        dayId: String(dayId),
        dayLabel: String(dayLabel),
        mimeType: safeMime,
        filename: safeFilename,
        size: buffer.length,
        createdAt: new Date().toISOString()
      };

      const current = await loadPhotosIndex();
      const updated = [entry, ...current];
      await savePhotosIndex(updated);

      return jsonResponse({ ok: true, photo: entry }, 201);
    }

    if (req.method === "DELETE") {
      if (!isAdminAuthorized(req, config)) {
        return jsonResponse({ error: "Acesso administrativo necessário." }, 401);
      }

      const url = new URL(req.url);
      const id = url.searchParams.get("id");
      if (!id) {
        return jsonResponse({ error: "ID da foto não informado." }, 400);
      }

      const store = getAppStore();
      await store.delete(`photo-data:${id}`);

      const current = await loadPhotosIndex();
      const updated = current.filter((item) => item.id !== id);
      await savePhotosIndex(updated);

      return jsonResponse({ ok: true, deletedId: id });
    }

    return jsonResponse({ error: "Método não permitido" }, 405);
  } catch (err) {
    console.error("Erro em /api/photos:", err);
    return jsonResponse({ error: "Erro ao processar fotos no servidor." }, 500);
  }
};
