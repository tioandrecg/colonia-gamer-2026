import {
  jsonResponse,
  loadConfig,
  loadPhotosIndex,
  normalizePass,
  saveConfig
} from "./_lib/store.mjs";

export default async (req) => {
  try {
    const config = await loadConfig();
    const headerPass = normalizePass(req.headers.get("x-admin-password"));

    if (req.method === "GET") {
      if (!headerPass || headerPass !== normalizePass(config.adminPassword)) {
        return jsonResponse({ error: "Senha administrativa inválida." }, 401);
      }
      const photos = await loadPhotosIndex();
      return jsonResponse({
        ok: true,
        familyPassword: config.familyPassword,
        logistics: config.logistics,
        teams: config.teams,
        schedule: config.schedule,
        notices: config.notices,
        photos
      });
    }

    if (req.method === "POST") {
      const body = await req.json();
      const bodyPass = normalizePass(body?.adminPassword || headerPass);

      if (!bodyPass || bodyPass !== normalizePass(config.adminPassword)) {
        return jsonResponse({ ok: false, error: "Senha administrativa incorreta." }, 401);
      }

      if (body?.action === "login") {
        const photos = await loadPhotosIndex();
        return jsonResponse({
          ok: true,
          familyPassword: config.familyPassword,
          logistics: config.logistics,
          teams: config.teams,
          schedule: config.schedule,
          notices: config.notices,
          photos
        });
      }

      const nextConfig = { ...config };

      if (typeof body?.familyPassword === "string" && body.familyPassword.trim()) {
        nextConfig.familyPassword = body.familyPassword.trim().toUpperCase();
      }

      if (typeof body?.newAdminPassword === "string" && body.newAdminPassword.trim().length >= 4) {
        nextConfig.adminPassword = body.newAdminPassword.trim().toUpperCase();
      }

      if (body?.logistics && typeof body.logistics === "object") {
        nextConfig.logistics = {
          ...nextConfig.logistics,
          ...body.logistics
        };
      }

      if (Array.isArray(body?.teams)) {
        nextConfig.teams = body.teams;
      }

      if (Array.isArray(body?.notices)) {
        nextConfig.notices = body.notices;
      }

      if (Array.isArray(body?.schedule)) {
        nextConfig.schedule = body.schedule;
      }

      await saveConfig(nextConfig);

      return jsonResponse({
        ok: true,
        familyPassword: nextConfig.familyPassword,
        logistics: nextConfig.logistics,
        teams: nextConfig.teams,
        schedule: nextConfig.schedule,
        notices: nextConfig.notices
      });
    }

    return jsonResponse({ error: "Método não permitido" }, 405);
  } catch (err) {
    console.error("Erro em /api/admin-config:", err);
    return jsonResponse({ error: "Erro ao salvar configurações." }, 500);
  }
};
