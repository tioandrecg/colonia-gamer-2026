import { getStore } from "@netlify/blobs";

const STORE_NAME = "colonia-ferias-2026-v2";
const CONFIG_KEY = "app-config-v2";
const PHOTOS_INDEX_KEY = "photos-index-v2";

const WORKSHOPS_DEFAULT = [
  "Escultura com jornal e cola",
  "Pintura das esculturas",
  "Pulseirinhas",
  "Balangandã",
  "Massinha caseira"
];

export const DEFAULT_CONFIG = {
  adminPassword: process.env.ADMIN_PASSWORD || "TIOANDRE2026",
  whatsappNumber: "5567992693987",
  whatsappDisplay: "(67) 99269-3987",
  instagram: "@tioandrecg",
  generalArtUrl: "/artes/aqua-verao-geral.jpg",
  condos: [
    {
      id: "square-07",
      name: "Square (07 a 11/12)",
      dates: "7 a 11 de dezembro",
      hours: "13h30 às 17h30",
      turmasInfo: "Turma única – a partir de 4 anos (3 anos acompanhada)",
      pricing: "Semana: R$ 180 • Diária: R$ 70",
      teachers: "Tio André e Equipe",
      artUrl: "/artes/square-07-11-dez.jpg",
      familyPassword: "SQUARE07",
      teacherPassword: "PROFSQUARE07",
      workshops: WORKSHOPS_DEFAULT,
      schedule: [
        {
          id: "dia-1",
          dateLabel: "Dia 1 • Seg 07/12",
          t1Title: "Tower of Hell",
          t1Desc: "Parkour e obstáculos",
          t2Title: "",
          t2Desc: "",
          checklist: ["Garrafinha de água identificada", "Tênis fechado confortável", "Lanche para compartilhar"]
        },
        {
          id: "dia-2",
          dateLabel: "Dia 2 • Ter 08/12",
          t1Title: "Futebol de Sabão",
          t1Desc: "Desafios, jogos e competição",
          t2Title: "",
          t2Desc: "",
          checklist: ["Roupa de banho / troca extra", "Toalha", "Chinelo", "Protetor solar"]
        },
        {
          id: "dia-3",
          dateLabel: "Dia 3 • Qua 09/12",
          t1Title: "Conquista do Território",
          t1Desc: "Bandeirinha, queimada e desafios",
          t2Title: "",
          t2Desc: "",
          checklist: ["Garrafinha de água", "Protetor solar", "Boné ou viseira"]
        },
        {
          id: "dia-4",
          dateLabel: "Dia 4 • Qui 10/12",
          t1Title: "Copa dos Games",
          t1Desc: "Futebol, vôlei e minitorneios",
          t2Title: "",
          t2Desc: "",
          checklist: ["Tênis confortável", "Garrafinha de água", "Lanche coletivo"]
        },
        {
          id: "dia-5",
          dateLabel: "Dia 5 • Sex 11/12",
          t1Title: "Brawl Stars",
          t1Desc: "Nerf aquática e minibrincadeiras com água",
          t2Title: "",
          t2Desc: "",
          checklist: ["Roupa que possa molhar", "Toalha e troca de roupa", "Chinelo", "Protetor solar"]
        }
      ],
      notices: [
        {
          id: "aviso-sq07",
          title: "Lanche coletivo & Hidratação",
          message: "Cada criança leva um lanche para compartilhar e uma garrafinha de água identificada.",
          createdAt: "2026-12-01T12:00:00.000Z"
        }
      ],
      children: [],
      attendance: {}
    },
    {
      id: "square-14",
      name: "Square (14 a 18/12)",
      dates: "14 a 18 de dezembro",
      hours: "13h30 às 17h30",
      turmasInfo: "2 turmas: Turma 1 (4 a 6 anos) e Turma 2 (a partir de 7 anos)",
      pricing: "Semana: R$ 180 • Diária: R$ 70",
      teachers: "Tio André e Equipe",
      artUrl: "/artes/square-14-18-dez.jpg",
      familyPassword: "SQUARE14",
      teacherPassword: "PROFSQUARE14",
      workshops: WORKSHOPS_DEFAULT,
      schedule: [
        {
          id: "dia-1",
          dateLabel: "Dia 1 • Seg 14/12",
          t1Title: "Circuitos e Movimento",
          t1Desc: "Cones, bambolês, chão é lava, equilíbrio e pequenos obstáculos",
          t2Title: "Tower of Hell",
          t2Desc: "Parkour e obstáculos",
          checklist: ["Garrafinha de água", "Tênis confortável", "Lanche coletivo"]
        },
        {
          id: "dia-2",
          dateLabel: "Dia 2 • Ter 15/12",
          t1Title: "Futebol de Sabão",
          t1Desc: "Escorrega, chutes ao gol, corridinhas e diversão com água",
          t2Title: "Futebol de Sabão",
          t2Desc: "Desafios, jogos e competição",
          checklist: ["Roupa de banho / troca extra", "Toalha", "Chinelo", "Protetor solar"]
        },
        {
          id: "dia-3",
          dateLabel: "Dia 3 • Qua 16/12",
          t1Title: "Caça ao Tesouro",
          t1Desc: "Pistas coloridas, busca de objetos, bandeirinhas e minidesafios",
          t2Title: "Conquista do Território",
          t2Desc: "Bandeirinha, queimada e desafios",
          checklist: ["Garrafinha de água", "Protetor solar", "Boné"]
        },
        {
          id: "dia-4",
          dateLabel: "Dia 4 • Qui 17/12",
          t1Title: "Mini Olimpíadas",
          t1Desc: "Corridas curtas, arremessos, circuito com bola e desafios em equipe",
          t2Title: "Copa dos Games",
          t2Desc: "Futebol, vôlei e minitorneios",
          checklist: ["Tênis fechado", "Garrafinha de água", "Lanche coletivo"]
        },
        {
          id: "dia-5",
          dateLabel: "Dia 5 • Sex 18/12",
          t1Title: "Festival das Brincadeiras",
          t1Desc: "Dança, estátua, caça às cores e gincanas cooperativas",
          t2Title: "Brawl Stars",
          t2Desc: "Nerf aquática e minibrincadeiras com água",
          checklist: ["Troca de roupa e toalha", "Chinelo", "Protetor solar"]
        }
      ],
      notices: [
        {
          id: "aviso-sq14",
          title: "Bem-vindos ao Square (14 a 18/12)!",
          message: "Lanche coletivo todos os dias. Crianças de 3 anos participam acompanhadas de um responsável.",
          createdAt: "2026-12-01T12:00:00.000Z"
        }
      ],
      children: [],
      attendance: {}
    },
    {
      id: "terras-do-golf",
      name: "Terras do Golf (14 a 18/12)",
      dates: "14 a 18 de dezembro",
      hours: "13h30 às 17h30",
      turmasInfo: "2 turmas: Turma 1 (4 a 6 anos) e Turma 2 (a partir de 7 anos)",
      pricing: "Semana: R$ 180 • Diária: R$ 70",
      teachers: "Tio André e Equipe",
      artUrl: "/artes/terras-do-golf-14-18-dez.jpg",
      familyPassword: "GOLF14",
      teacherPassword: "PROFGOLF",
      workshops: WORKSHOPS_DEFAULT,
      schedule: [
        {
          id: "dia-1",
          dateLabel: "Dia 1 • Seg 14/12",
          t1Title: "Futebol de Sabão",
          t1Desc: "Escorrega, chutes ao gol, corridinhas e diversão com água",
          t2Title: "Futebol de Sabão",
          t2Desc: "Desafios, jogos e competição",
          checklist: ["Roupa de banho / troca extra", "Toalha", "Chinelo", "Protetor solar"]
        },
        {
          id: "dia-2",
          dateLabel: "Dia 2 • Ter 15/12",
          t1Title: "Circuitos e Movimento",
          t1Desc: "Cones, bambolês, chão é lava, equilíbrio e pequenos obstáculos",
          t2Title: "Tower of Hell",
          t2Desc: "Parkour e obstáculos",
          checklist: ["Tênis confortável", "Garrafinha de água", "Lanche coletivo"]
        },
        {
          id: "dia-3",
          dateLabel: "Dia 3 • Qua 16/12",
          t1Title: "Caça ao Tesouro",
          t1Desc: "Pistas coloridas, busca de objetos, bandeirinhas e minidesafios",
          t2Title: "Conquista do Território",
          t2Desc: "Bandeirinha, queimada e desafios",
          checklist: ["Garrafinha de água", "Protetor solar", "Boné"]
        },
        {
          id: "dia-4",
          dateLabel: "Dia 4 • Qui 17/12",
          t1Title: "Mini Olimpíadas",
          t1Desc: "Corridas curtas, arremessos, circuito com bola e desafios em equipe",
          t2Title: "Copa dos Games",
          t2Desc: "Futebol, vôlei e minitorneios",
          checklist: ["Tênis fechado", "Garrafinha de água", "Lanche coletivo"]
        },
        {
          id: "dia-5",
          dateLabel: "Dia 5 • Sex 18/12",
          t1Title: "Festival das Brincadeiras",
          t1Desc: "Dança, estátua, caça às cores e gincanas cooperativas",
          t2Title: "Brawl Stars",
          t2Desc: "Nerf aquática e minibrincadeiras com água",
          checklist: ["Troca de roupa e toalha", "Chinelo", "Protetor solar"]
        }
      ],
      notices: [
        {
          id: "aviso-golf",
          title: "Dia 1 já começa com Futebol de Sabão!",
          message: "Na segunda-feira (14/12), enviar roupa que possa molhar, toalha, chinelo e troca de roupa.",
          createdAt: "2026-12-01T12:00:00.000Z"
        }
      ],
      children: [],
      attendance: {}
    },
    {
      id: "damha-3",
      name: "Damha 3 (14 a 18/12)",
      dates: "14 a 18 de dezembro",
      hours: "13h30 às 17h30",
      turmasInfo: "2 turmas: Turma 1 (4 a 6 anos) e Turma 2 (a partir de 7 anos)",
      pricing: "Semana: R$ 180 • Diária: R$ 70",
      teachers: "Tio André e Equipe",
      artUrl: "/artes/damha-3-14-18-dez.jpg",
      familyPassword: "DAMHA3",
      teacherPassword: "PROFDAMHA3",
      workshops: WORKSHOPS_DEFAULT,
      schedule: [
        {
          id: "dia-1",
          dateLabel: "Dia 1 • Seg 14/12",
          t1Title: "Circuitos e Movimento",
          t1Desc: "Cones, bambolês, chão é lava, equilíbrio e pequenos obstáculos",
          t2Title: "Tower of Hell",
          t2Desc: "Parkour e obstáculos",
          checklist: ["Garrafinha de água", "Tênis confortável", "Lanche coletivo"]
        },
        {
          id: "dia-2",
          dateLabel: "Dia 2 • Ter 15/12",
          t1Title: "Caça ao Tesouro",
          t1Desc: "Pistas coloridas, busca de objetos, bandeirinhas e minidesafios",
          t2Title: "Conquista do Território",
          t2Desc: "Bandeirinha, queimada e desafios",
          checklist: ["Garrafinha de água", "Protetor solar", "Boné"]
        },
        {
          id: "dia-3",
          dateLabel: "Dia 3 • Qua 16/12",
          t1Title: "Futebol de Sabão",
          t1Desc: "Escorrega, chutes ao gol, corridinhas e diversão com água",
          t2Title: "Futebol de Sabão",
          t2Desc: "Desafios, jogos e competição",
          checklist: ["Roupa de banho / troca extra", "Toalha", "Chinelo", "Protetor solar"]
        },
        {
          id: "dia-4",
          dateLabel: "Dia 4 • Qui 17/12",
          t1Title: "Mini Olimpíadas",
          t1Desc: "Corridas curtas, arremessos, circuito com bola e desafios em equipe",
          t2Title: "Copa dos Games",
          t2Desc: "Futebol, vôlei e minitorneios",
          checklist: ["Tênis fechado", "Garrafinha de água", "Lanche coletivo"]
        },
        {
          id: "dia-5",
          dateLabel: "Dia 5 • Sex 18/12",
          t1Title: "Festival das Brincadeiras",
          t1Desc: "Dança, estátua, caça às cores e gincanas cooperativas",
          t2Title: "Brawl Stars",
          t2Desc: "Nerf aquática e minibrincadeiras com água",
          checklist: ["Troca de roupa e toalha", "Chinelo", "Protetor solar"]
        }
      ],
      notices: [
        {
          id: "aviso-damha3",
          title: "Bem-vindos ao Damha 3!",
          message: "Lanche coletivo diário. Enviar garrafinha identificada e protetor solar.",
          createdAt: "2026-12-01T12:00:00.000Z"
        }
      ],
      children: [],
      attendance: {}
    },
    {
      id: "villas-damha",
      name: "Villas Damha (14 a 18/12)",
      dates: "14 a 18 de dezembro",
      hours: "13h30 às 17h30",
      turmasInfo: "2 turmas: Turma 1 (4 a 6 anos) e Turma 2 (a partir de 7 anos)",
      pricing: "Semana: R$ 180 • Diária: R$ 70",
      teachers: "Tio André e Equipe",
      artUrl: "/artes/villas-damha-14-18-dez.jpg",
      familyPassword: "VILLAS14",
      teacherPassword: "PROFVILLAS",
      workshops: WORKSHOPS_DEFAULT,
      schedule: [
        {
          id: "dia-1",
          dateLabel: "Dia 1 • Seg 14/12",
          t1Title: "Circuitos e Movimento",
          t1Desc: "Cones, bambolês, chão é lava, equilíbrio e pequenos obstáculos",
          t2Title: "Tower of Hell",
          t2Desc: "Parkour e obstáculos",
          checklist: ["Garrafinha de água", "Tênis confortável", "Lanche coletivo"]
        },
        {
          id: "dia-2",
          dateLabel: "Dia 2 • Ter 15/12",
          t1Title: "Caça ao Tesouro",
          t1Desc: "Pistas coloridas, busca de objetos, bandeirinhas e minidesafios",
          t2Title: "Conquista do Território",
          t2Desc: "Bandeirinha, queimada e desafios",
          checklist: ["Garrafinha de água", "Protetor solar", "Boné"]
        },
        {
          id: "dia-3",
          dateLabel: "Dia 3 • Qua 16/12",
          t1Title: "Mini Olimpíadas",
          t1Desc: "Corridas curtas, arremessos, circuito com bola e desafios em equipe",
          t2Title: "Copa dos Games",
          t2Desc: "Futebol, vôlei e minitorneios",
          checklist: ["Tênis fechado", "Garrafinha de água", "Lanche coletivo"]
        },
        {
          id: "dia-4",
          dateLabel: "Dia 4 • Qui 17/12",
          t1Title: "Futebol de Sabão",
          t1Desc: "Escorrega, chutes ao gol, corridinhas e diversão com água",
          t2Title: "Futebol de Sabão",
          t2Desc: "Desafios, jogos e competição",
          checklist: ["Roupa de banho / troca extra", "Toalha", "Chinelo", "Protetor solar"]
        },
        {
          id: "dia-5",
          dateLabel: "Dia 5 • Sex 18/12",
          t1Title: "Festival das Brincadeiras",
          t1Desc: "Dança, estátua, caça às cores e gincanas cooperativas",
          t2Title: "Brawl Stars",
          t2Desc: "Nerf aquática e minibrincadeiras com água",
          checklist: ["Troca de roupa e toalha", "Chinelo", "Protetor solar"]
        }
      ],
      notices: [
        {
          id: "aviso-villas",
          title: "Bem-vindos ao Villas Damha!",
          message: "Lanche coletivo diário. Enviar garrafinha identificada e protetor solar.",
          createdAt: "2026-12-01T12:00:00.000Z"
        }
      ],
      children: [],
      attendance: {}
    }
  ]
};

export function getAppStore() {
  return getStore({ name: STORE_NAME, consistency: "strong" });
}

export async function loadConfig() {
  const store = getAppStore();
  const saved = await store.get(CONFIG_KEY, { type: "json" });
  if (!saved || !Array.isArray(saved.condos)) {
    await store.setJSON(CONFIG_KEY, DEFAULT_CONFIG);
    return structuredClone(DEFAULT_CONFIG);
  }
  return {
    ...DEFAULT_CONFIG,
    ...saved,
    condos: saved.condos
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
