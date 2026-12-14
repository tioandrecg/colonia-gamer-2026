import { jsonResponse, loadConfig, normalizePass, saveConfig } from "./_lib/store.mjs";

function norm(v) {
  return String(v || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function matchCondoIndexes(condos, rawCondo, rawWeeks) {
  const txt = norm(rawCondo);
  const wks = norm(rawWeeks);
  if (!txt) return [];

  if (txt.includes("square")) {
    const idxs = [];
    if (wks.includes("07/12") || wks.includes("7/12") || txt.includes("07")) {
      const i07 = condos.findIndex((c) => c.id === "square-07");
      if (i07 >= 0) idxs.push(i07);
    }
    if (wks.includes("14/12") || txt.includes("14")) {
      const i14 = condos.findIndex((c) => c.id === "square-14");
      if (i14 >= 0) idxs.push(i14);
    }
    if (idxs.length > 0) return idxs;
    const fallback = condos.findIndex((c) => c.id === "square-14" || c.id === "square-07");
    return fallback >= 0 ? [fallback] : [];
  }

  if (txt.includes("golf")) {
    const i = condos.findIndex((c) => c.id.includes("golf"));
    return i >= 0 ? [i] : [];
  }
  if (txt.includes("villas")) {
    const i = condos.findIndex((c) => c.id.includes("villas"));
    return i >= 0 ? [i] : [];
  }
  if (txt.includes("damha 3") || txt.includes("damha3")) {
    const i = condos.findIndex((c) => c.id.includes("damha-3"));
    return i >= 0 ? [i] : [];
  }
  if (txt.includes("acqua") || txt.includes("aqua")) {
    const i = condos.findIndex((c) => c.id.includes("acqua"));
    return i >= 0 ? [i] : [];
  }
  if (txt.includes("setvillage") || txt.includes("set village")) {
    const i = condos.findIndex((c) => c.id.includes("setvillage"));
    return i >= 0 ? [i] : [];
  }
  if (txt.includes("grand")) {
    const i = condos.findIndex((c) => c.id.includes("grand"));
    return i >= 0 ? [i] : [];
  }

  for (let i = 0; i < condos.length; i++) {
    const nameNorm = norm(condos[i].name);
    if (nameNorm === txt || txt.includes(nameNorm) || nameNorm.includes(txt)) {
      return [i];
    }
  }

  return [];
}

export default async (req) => {
  if (req.method !== "POST") {
    return jsonResponse({ error: "Método não permitido" }, 405);
  }

  try {
    const body = await req.json();
    const config = await loadConfig();
    const secret = normalizePass(req.headers.get("x-sync-secret") || body?.secret);

    if (!secret || secret !== normalizePass(config.adminPassword)) {
      return jsonResponse({ ok: false, error: "Chave de sincronização inválida." }, 401);
    }

    const items = Array.isArray(body?.items) ? body.items : [body];
    let added = 0;
    let updated = 0;

    for (const item of items) {
      const childName = String(item?.childName || "").trim();
      if (!childName) continue;

      const condoIdxs = matchCondoIndexes(config.condos, item?.condoName || item?.condoId, item?.weeks || item?.semanas);
      if (!condoIdxs.length) continue;

      for (const condoIdx of condoIdxs) {
        const condo = config.condos[condoIdx];
        condo.children = condo.children || [];

        const existingIdx = condo.children.findIndex(
          (c) => c.name.trim().toLowerCase() === childName.toLowerCase()
        );

        const record = {
          id: existingIdx >= 0 ? condo.children[existingIdx].id : `cri-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          name: childName,
          age: String(item?.age || "").trim(),
          paid: item?.paid !== undefined ? Boolean(item.paid) : (existingIdx >= 0 ? condo.children[existingIdx].paid : false),
          responsible: String(item?.responsible || "").trim(),
          phone: String(item?.phone || "").trim(),
          authorizedPickup: String(item?.authorizedPickup || "").trim(),
          medications: String(item?.medications || "").trim(),
          allergies: String(item?.allergies || "").trim(),
          restrictions: String(item?.restrictions || "").trim(),
          notes: String(item?.notes || "").trim()
        };

        if (existingIdx >= 0) {
          condo.children[existingIdx] = { ...condo.children[existingIdx], ...record };
          updated++;
        } else {
          condo.children.push(record);
          added++;
        }
      }
    }

    for (const condo of config.condos) {
      if (Array.isArray(condo.children)) {
        condo.children.sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "pt-BR", { sensitivity: "base" }));
      }
    }

    await saveConfig(config);
    return jsonResponse({ ok: true, added, updated });
  } catch (err) {
    console.error("Erro em /api/sync-sheets:", err);
    return jsonResponse({ error: "Erro ao sincronizar inscrição da planilha." }, 500);
  }
};
