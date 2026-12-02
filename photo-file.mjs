import { getAppStore, jsonResponse } from "./_lib/store.mjs";

export default async (req) => {
  if (req.method !== "GET") {
    return jsonResponse({ error: "Método não permitido" }, 405);
  }

  try {
    const url = new URL(req.url);
    const id = url.searchParams.get("id");
    const download = url.searchParams.get("download") === "1";

    if (!id) {
      return jsonResponse({ error: "ID da foto não informado." }, 400);
    }

    const store = getAppStore();
    const result = await store.getWithMetadata(`photo-data:${id}`, { type: "arrayBuffer" });

    if (!result || !result.data) {
      return new Response("Foto não encontrada", { status: 404 });
    }

    const mimeType = result.metadata?.mimeType || "image/jpeg";
    const filename = result.metadata?.filename || `colonia-gamer-${id.slice(0, 8)}.jpg`;

    const headers = {
      "Content-Type": mimeType,
      "Cache-Control": "public, max-age=31536000, immutable"
    };

    if (download) {
      headers["Content-Disposition"] = `attachment; filename="${filename}"`;
    }

    return new Response(result.data, { status: 200, headers });
  } catch (err) {
    console.error("Erro em /api/photo-file:", err);
    return new Response("Erro ao carregar foto", { status: 500 });
  }
};
