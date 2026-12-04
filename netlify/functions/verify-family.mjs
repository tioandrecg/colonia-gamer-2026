import { jsonResponse, loadConfig, loadPhotosIndex, normalizePass } from "./_lib/store.mjs";

export default async (req) => {
  if (req.method !== "POST") {
    return jsonResponse({ error: "Método não permitido" }, 405);
  }

  try {
    const body = await req.json();
    const inputPass = normalizePass(body?.password);
    const config = await loadConfig();

    const condo = config.condos.find((c) => normalizePass(c.familyPassword) === inputPass);
    if (!inputPass || !condo) {
      return jsonResponse({ ok: false, error: "Senha não encontrada. Confira com o Tio André no WhatsApp." }, 401);
    }

    const allPhotos = await loadPhotosIndex();
    const condoPhotos = allPhotos.filter((p) => p.condoId === condo.id);

    // Ocultar senhas, relatórios internos e dados médicos/telefones privados das crianças
    const safeCondo = {
      ...condo,
      children: (condo.children || []).map((ch) => ({
        id: ch.id,
        name: ch.name,
        age: ch.age,
        paid: ch.paid
      }))
    };
    delete safeCondo.familyPassword;
    delete safeCondo.teacherPassword;
    delete safeCondo.dailyLogs;
    delete safeCondo.finalReport;
    delete safeCondo.parentNotes;

    return jsonResponse({
      ok: true,
      condo: safeCondo,
      photos: condoPhotos
    });
  } catch (err) {
    console.error("Erro em /api/verify-family:", err);
    return jsonResponse({ error: "Erro ao validar senha da família." }, 500);
  }
};
