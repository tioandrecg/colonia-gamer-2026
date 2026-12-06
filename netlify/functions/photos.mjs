import crypto from "node:crypto";
import {
  getAppStore,
  jsonResponse,
  loadConfig,
  loadPhotosIndex,
  normalizePass,
  savePhotosIndex
} from "./_lib/store.mjs";

function resolveUploadRole(req, config, requestedCondoId) {
  const adminPass = normalizePass(req.headers.get("x-admin-password"));
  if (adminPass && adminPass === normalizePass(config.adminPassword)) {
    const condo = config.condos.find((c) => c.id === requestedCondoId) || config.condos[0];
    return { role: "admin", condoId: condo?.id };
  }

  const teacherPass = normalizePass(req.headers.get("x-teacher-password"));
  if (teacherPass) {
    const condo = config.condos.find((c) => normalizePass(c.teacherPassword) === teacherPass);
    if (condo) {
      return { role: "teacher", condoId: condo.id };
    }
  }

  return null;
}

function resolveReadCondoId(req, config) {
  const adminPass = normalizePass(req.headers.get("x-admin-password"));
  const url = new URL(req.url);
  const reqCondoId = url.searchParams.get("condoId");

  if (adminPass && adminPass === normalizePass(config.adminPassword)) {
    return reqCondoId || null;
  }

  const teacherPass = normalizePass(req.headers.get("x-teacher-password"));
  if (teacherPass) {
    const condo = config.condos.find((c) => normalizePass(c.teacherPassword) === teacherPass);
    if (condo) return condo.id;
  }

  const familyPass = normalizePass(req.headers.get("x-family-password"));
  if (familyPass) {
    const condo = config.condos.find((c) => normalizePass(c.familyPassword) === familyPass);
    if (condo) return condo.id;
  }

  return undefined;
}

export default async (req) => {
  try {
    const config = await loadConfig();

    if (req.method === "GET") {
      const condoId = resolveReadCondoId(req, config);
      if (condoId === undefined) {
        return jsonResponse({ error: "Acesso não autorizado." }, 401);
      }
      const all = await loadPhotosIndex();
      const photos = condoId ? all.filter((p) => p.condoId === condoId) : all;
      return jsonResponse({ photos });
    }

    if (req.method === "POST") {
      const body = await req.json();
      const { condoId: requestedCondoId, dayId, dayLabel, caption, dataBase64, mimeType, filename } = body || {};
      const auth = resolveUploadRole(req, config, requestedCondoId);
      if (!auth || !auth.condoId) {
        return jsonResponse({ error: "Permissão de professor ou admin necessária." }, 401);
      }

      if (!dayId || !dayLabel || !dataBase64) {
        return jsonResponse({ error: "Dados da foto incompletos." }, 400);
      }

      const cleanBase64 = String(dataBase64).replace(/^data:[^;]+;base64,/, "");
      const buffer = Buffer.from(cleanBase64, "base64");
      if (!buffer.length) {
        return jsonResponse({ error: "Imagem inválida ou vazia." }, 400);
      }

      const id = crypto.randomUUID();
      const safeMime = typeof mimeType === "string" && mimeType.startsWith("image/") ? mimeType : "image/jpeg";
      const safeFilename = typeof filename === "string" && filename.trim()
        ? filename.trim().replace(/[^a-zA-Z0-9._-]/g, "_")
        : `colonia-${auth.condoId}-${id.slice(0, 6)}.jpg`;

      const store = getAppStore();
      await store.set(`photo-data:${id}`, buffer, {
        metadata: { mimeType: safeMime, filename: safeFilename }
      });

      const entry = {
        id,
        condoId: auth.condoId,
        dayId: String(dayId),
        dayLabel: String(dayLabel),
        caption: String(caption || "").trim(),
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
      const url = new URL(req.url);
      const id = url.searchParams.get("id");
      if (!id) {
        return jsonResponse({ error: "ID da foto não informado." }, 400);
      }

      const current = await loadPhotosIndex();
      const target = current.find((item) => item.id === id);
      if (!target) {
        return jsonResponse({ error: "Foto não encontrada." }, 404);
      }

      const auth = resolveUploadRole(req, config, target.condoId);
      if (!auth || (auth.role === "teacher" && auth.condoId !== target.condoId)) {
        return jsonResponse({ error: "Sem permissão para excluir esta foto." }, 401);
      }

      const store = getAppStore();
      await store.delete(`photo-data:${id}`);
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
