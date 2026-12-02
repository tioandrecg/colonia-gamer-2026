import { getStore } from "@netlify/blobs";

const STORE_NAME = "colonia-gamer-2026";
const CONFIG_KEY = "app-config";
const PHOTOS_INDEX_KEY = "photos-index";

export const DEFAULT_CONFIG = {
  familyPassword: process.env.FAMILY_PASSWORD || "GAMER2026",
  adminPassword: process.env.ADMIN_PASSWORD || "TIOANDRE2026",
  logistics: {
    hours: "08h00 às 17h00",
    locationName: "Espaço Colônia Gamer 2026",
    mapsUrl: "",
    whatsappNumber: ""
  },
  teams: [
    { id: "mario", name: "Time Mario", emoji: "🍄", color: "#ef4444", points: 120 },
    { id: "sonic", name: "Time Sonic", emoji: "⚡", color: "#3b82f6", points: 115 },
    { id: "minecraft", name: "Time Minecraft", emoji: "🧱", color: "#10b981", points: 130 },
    { id: "pokemon", name: "Time Pokémon", emoji: "⭐", color: "#f59e0b", points: 110 }
  ],
  schedule: [
    {
      id: "dia-1",
      dateLabel: "Dia 1 • Segunda",
      theme: "Boas-vindas & Missão Mario Kart",
      details: "Circuito motor, gincana das cores e desafios em equipe.",
      checklist: ["Garrafinha de água identificada", "Protetor solar", "Tênis confortável"]
    },
    {
      id: "dia-2",
      dateLabel: "Dia 2 • Terça",
      theme: "Mundo Minecraft & Construção",
      details: "Caça aos blocos, construção cooperativa e jogos ao ar livre.",
      checklist: ["Garrafinha de água", "Boné ou viseira", "Lanche leve"]
    },
    {
      id: "dia-3",
      dateLabel: "Dia 3 • Quarta",
      theme: "Super-Heróis & Just Dance",
      details: "Treino de agilidade, dança interativa e campeonato de equipes.",
      checklist: ["Roupa leve para movimentação", "Garrafinha de água", "Camiseta do time (opcional)"]
    },
    {
      id: "dia-4",
      dateLabel: "Dia 4 • Quinta",
      theme: "Torneio Pokémon & Dia da Água",
      details: "Brincadeiras refrescantes, captura de bandeira e oficina criativa.",
      checklist: ["Roupa de banho / troca extra", "Toalha", "Chinelo", "Protetor solar"]
    },
    {
      id: "dia-5",
      dateLabel: "Dia 5 • Sexta",
      theme: "Grande Final & Premiação",
      details: "Copa Colônia Gamer, medalhas de participação e festa de encerramento.",
      checklist: ["Garrafinha de água", "Tênis fechado", "Muita energia para a final!"]
    }
  ],
  notices: [
    {
      id: "aviso-inicial",
      title: "Bem-vindos à Colônia Gamer 2026!",
      message: "Lembrete: enviar garrafinha de água identificada, protetor solar e roupas leves para as atividades.",
      createdAt: "2026-01-01T12:00:00.000Z"
    }
  ]
};

export function getAppStore() {
  return getStore({ name: STORE_NAME, consistency: "strong" });
}

export async function loadConfig() {
  const store = getAppStore();
  const saved = await store.get(CONFIG_KEY, { type: "json" });
  if (!saved) {
    await store.setJSON(CONFIG_KEY, DEFAULT_CONFIG);
    return structuredClone(DEFAULT_CONFIG);
  }
  return {
    ...DEFAULT_CONFIG,
    ...saved,
    logistics: { ...DEFAULT_CONFIG.logistics, ...(saved.logistics || {}) },
    teams: Array.isArray(saved.teams) ? saved.teams : DEFAULT_CONFIG.teams,
    schedule: Array.isArray(saved.schedule) ? saved.schedule : DEFAULT_CONFIG.schedule,
    notices: Array.isArray(saved.notices) ? saved.notices : DEFAULT_CONFIG.notices
  };
}

export async function saveConfig(nextConfig) {
  const store = getAppStore();
  await store.setJSON(CONFIG_KEY, nextConfig);
  return nextConfig;
}

export async function loadPhotosIndex() {
  const store = getAppStore();
  const list = await store.get(PHOTOS_INDEX_KEY, { type: "json" });
  return Array.isArray(list) ? list : [];
}

export async function savePhotosIndex(list) {
  const store = getAppStore();
  await store.setJSON(PHOTOS_INDEX_KEY, list);
  return list;
}

export function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

export function normalizePass(value) {
  return String(value || "").trim().toUpperCase();
}
