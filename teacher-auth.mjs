import {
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
    const headerPass = normalizePass(req.headers.get("x-teacher-password"));
    const inputPass = normalizePass(body?.password || headerPass);

    const config = await loadConfig();
    const idx = config.condos.findIndex((c) => normalizePass(c.teacherPassword) === inputPass);

    if (!inputPass || idx === -1) {
      return jsonResponse({ ok: false, error: "Senha de professor inválida." }, 401);
    }

    const condo = config.condos[idx];

    if (body?.action === "login") {
      const allPhotos = await loadPhotosIndex();
      const photos = allPhotos.filter((p) => p.condoId === condo.id);
      const safeCondo = { ...condo };
      delete safeCondo.teacherPassword;
      return jsonResponse({ ok: true, condo: safeCondo, photos });
    }

    if (body?.action === "save_attendance") {
      if (Array.isArray(body.children)) {
        config.condos[idx].children = body.children;
      }
      if (body.attendance && typeof body.attendance === "object") {
        config.condos[idx].attendance = body.attendance;
      }
      await saveConfig(config);
      return jsonResponse({
        ok: true,
        children: config.condos[idx].children,
        attendance: config.condos[idx].attendance
      });
    }

    if (body?.action === "save_notices" && Array.isArray(body.notices)) {
      config.condos[idx].notices = body.notices;
      await saveConfig(config);
      return jsonResponse({ ok: true, notices: config.condos[idx].notices });
    }

    if (body?.action === "mark_note_seen" && body.noteId) {
      config.condos[idx].parentNotes = (config.condos[idx].parentNotes || []).map((n) =>
        n.id === body.noteId ? { ...n, seen: true } : n
      );
      await saveConfig(config);
      return jsonResponse({ ok: true, parentNotes: config.condos[idx].parentNotes });
    }

    return jsonResponse({ error: "Ação inválida." }, 400);
  } catch (err) {
    console.error("Erro em /api/teacher-auth:", err);
    return jsonResponse({ error: "Erro no acesso do professor." }, 500);
  }
};
