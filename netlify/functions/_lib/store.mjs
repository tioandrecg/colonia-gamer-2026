import { getStore } from "@netlify/blobs";

const STORE_NAME = "colonia-ferias-2026-v2";
const CONFIG_KEY = "app-config-v8";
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
  registrationFormUrl: "https://forms.gle/HxA6mE6DTLXHiB668",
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
      familyPassword: "SQUARE26",
      teacherPassword: "PROFSQUARE26",
      showChildrenToFamilies: true,
      workshops: WORKSHOPS_DEFAULT,
      schedule: [
              {
                      "id": "dia-1",
                      "dateLabel": "Dia 1 • Seg 07/12",
                      "t1Title": "Tower of Hell",
                      "t1Desc": "Circuito radical de parkour, equilíbrio, saltos e travessia de obstáculos seguros em equipe",
                      "t2Title": "",
                      "t2Desc": "",
                      "checklist": [
                              "Garrafinha de água identificada",
                              "Tênis fechado confortável",
                              "Lanche para compartilhar"
                      ],
                      "workshop": "Escultura com jornal e cola"
              },
              {
                      "id": "dia-2",
                      "dateLabel": "Dia 2 • Ter 08/12",
                      "t1Title": "Futebol de Sabão",
                      "t1Desc": "Muita diversão no campo inflável com escorregador, chutes ao gol e brincadeiras com água",
                      "t2Title": "",
                      "t2Desc": "",
                      "checklist": [
                              "Roupa de banho / troca extra",
                              "Toalha",
                              "Chinelo",
                              "Protetor solar"
                      ],
                      "workshop": "Pintura das esculturas"
              },
              {
                      "id": "dia-3",
                      "dateLabel": "Dia 3 • Qua 09/12",
                      "t1Title": "Conquista do Território",
                      "t1Desc": "Jogos estratégicos ao ar livre com bandeirinha, queimada e desafios em equipe",
                      "t2Title": "",
                      "t2Desc": "",
                      "checklist": [
                              "Garrafinha de água",
                              "Protetor solar",
                              "Boné ou viseira"
                      ],
                      "workshop": "Pulseirinhas"
              },
              {
                      "id": "dia-4",
                      "dateLabel": "Dia 4 • Qui 10/12",
                      "t1Title": "Copa dos Games",
                      "t1Desc": "Minitorneios animados de futebol, vôlei e desafios esportivos em equipe",
                      "t2Title": "",
                      "t2Desc": "",
                      "checklist": [
                              "Tênis confortável",
                              "Garrafinha de água",
                              "Lanche coletivo"
                      ],
                      "workshop": "Balangandã"
              },
              {
                      "id": "dia-5",
                      "dateLabel": "Dia 5 • Sex 11/12",
                      "t1Title": "Brawl Stars",
                      "t1Desc": "Batalha recreativa com Nerf aquática, alvos e minibrincadeiras refrescantes com água",
                      "t2Title": "",
                      "t2Desc": "",
                      "checklist": [
                              "Roupa que possa molhar",
                              "Toalha e troca de roupa",
                              "Chinelo",
                              "Protetor solar"
                      ],
                      "workshop": "Massinha caseira"
              }
      ],
      notices: [
              {
                      "id": "aviso-square-07-geral",
                      "title": "📌 Informações Gerais — Square (07 a 11/12)",
                      "message": "Todos os dias: enviar garrafinha de água identificada, lanche para compartilhar e protetor solar já aplicado antes de sair de casa.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-square-07-dia-1",
                      "title": "🎒 Dia 1 • Seg 07/12 — O que trazer",
                      "message": "Hoje tem Tower of Hell! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche coletivo.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-square-07-dia-2",
                      "title": "🎒 Dia 2 • Ter 08/12 — O que trazer",
                      "message": "Hoje tem Futebol de Sabão! Enviar roupa de banho ou que possa molhar, toalha, chinelo, troca de roupa seca e protetor solar.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-square-07-dia-3",
                      "title": "🎒 Dia 3 • Qua 09/12 — O que trazer",
                      "message": "Hoje tem Conquista do Território! Enviar tênis confortável, boné ou viseira, protetor solar e garrafinha de água identificada.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-square-07-dia-4",
                      "title": "🎒 Dia 4 • Qui 10/12 — O que trazer",
                      "message": "Hoje tem Copa dos Games! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche coletivo.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-square-07-dia-5",
                      "title": "🎒 Dia 5 • Sex 11/12 — O que trazer",
                      "message": "Hoje tem Brawl Stars! Enviar roupa de banho ou que possa molhar, toalha, chinelo, troca de roupa seca e protetor solar.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              }
      ],
      children: [
              {
                      "id": "sq07-1",
                      "name": "Alice Abranti Tieppo",
                      "age": "11 anos",
                      "paid": false,
                      "responsible": "Camila Ferreira Abranti",
                      "phone": "WhatsApp: 67984353637 | Emergência: 67 8155-0821 - Bruna",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Convidado • Participação: Semana(s) completa(s) • Semanas: Semana 2 — 07/12 a 11/12 • Foto/Vídeo: Autorizo • Apoio/Obs: chamando-a para ajudar"
              },
              {
                      "id": "sq07-2",
                      "name": "Beatriz Mello de Andrade",
                      "age": "12 anos",
                      "paid": false,
                      "responsible": "Marcella Pamponet Mello de Andrade",
                      "phone": "WhatsApp: (67)9 9983-0608 | Emergência: (67) 9 9983-0608",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Convidado • Participação: Semana(s) completa(s) • Semanas: Semana 2 — 07/12 a 11/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "sq07-3",
                      "name": "Catarina Damiani",
                      "age": "3 anos",
                      "paid": false,
                      "responsible": "Caroline Schutz",
                      "phone": "WhatsApp: 67981551626 | Emergência: 67992462722",
                      "authorizedPickup": "Edna | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Não",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Participação: Semana(s) completa(s) • Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo"
              },
              {
                      "id": "sq07-4",
                      "name": "Catarina Silveira Becegato",
                      "age": "8 anos",
                      "paid": false,
                      "responsible": "Luciana Silveira",
                      "phone": "WhatsApp: 67 9 8111-9889 | Emergência: 67 9 8112-0220",
                      "authorizedPickup": "Luciana | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "sq07-5",
                      "name": "Eduardo Salum de Paula",
                      "age": "6 anos",
                      "paid": false,
                      "responsible": "Nabila Yasmin Salum",
                      "phone": "WhatsApp: 67 98150-2845 | Emergência: 67984742716",
                      "authorizedPickup": "Allen Rodrigues 67984742716 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Convidado • Participação: Semana(s) completa(s) • Semanas: Semana 2 — 07/12 a 11/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "sq07-6",
                      "name": "Isadora Muritiba Rosa",
                      "age": "9 anos",
                      "paid": false,
                      "responsible": "Aretha Larissa Muritiba",
                      "phone": "WhatsApp: 67992972498 | Emergência: (67)99297-2498",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Não",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Semanas: Semana 2 — 07/12 a 11/12 • Foto/Vídeo: Autorizo • Apoio/Obs: ."
              },
              {
                      "id": "sq07-7",
                      "name": "João Felipe de Souza Haas",
                      "age": "7 anos",
                      "paid": false,
                      "responsible": "Adriana Haas",
                      "phone": "WhatsApp: 67 98118-6017 | Emergência: 67981694757",
                      "authorizedPickup": "Ilania pruinelli | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Rinite alérgica",
                      "restrictions": "",
                      "notes": "Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "sq07-8",
                      "name": "João Pedro Arima Moreno",
                      "age": "6 anos",
                      "paid": false,
                      "responsible": "Flavia Arima",
                      "phone": "WhatsApp: 67991150000 | Emergência: Frederico 67 996635854",
                      "authorizedPickup": "Flavia 67 991150000 Frederico 67 996635854 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Semanas: Semana 2 — 07/12 a 11/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ele sempre brinca sem problemas."
              },
              {
                      "id": "sq07-9",
                      "name": "Luísa Bagatini",
                      "age": "7 anos",
                      "paid": false,
                      "responsible": "Isabela Ennis Albieri",
                      "phone": "WhatsApp: 67999598601 | Emergência: 67992852491",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "sq07-10",
                      "name": "Luiza Marques Barzotto",
                      "age": "11 anos",
                      "paid": false,
                      "responsible": "Bruna Ceci Marques Barzotto",
                      "phone": "WhatsApp: 67981550821 | Emergência: Luiz 99236-7806",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Não",
                      "restrictions": "",
                      "notes": "Semanas: Semana 2 — 07/12 a 11/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "sq07-11",
                      "name": "Maria Eduarda Candeloro",
                      "age": "11 anos",
                      "paid": false,
                      "responsible": "Roberta Fonseca Candeloro",
                      "phone": "WhatsApp: 16992076337 | Emergência: André - esposo 67 99875-9600",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo"
              },
              {
                      "id": "sq07-12",
                      "name": "Maria Elvira Albieri Loureiro",
                      "age": "6 anos",
                      "paid": false,
                      "responsible": "Graziela Albieri",
                      "phone": "WhatsApp: 67999334633 | Emergência: 67- 981154355",
                      "authorizedPickup": "67999154355 Elton ou Isabela | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Não",
                      "restrictions": "",
                      "notes": "Vínculo: Convidado • Participação: Semana(s) completa(s) • Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "sq07-13",
                      "name": "Rafaela Bagatini",
                      "age": "9 anos",
                      "paid": false,
                      "responsible": "Isabela Ennis Albieri",
                      "phone": "WhatsApp: 67999598601 | Emergência: 679992852491",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              }
      ],
      attendance: {},
      parentNotes: []
    },
    {
      id: "square-14",
      name: "Square (14 a 18/12)",
      dates: "14 a 18 de dezembro",
      hours: "13h30 às 17h30",
      turmasInfo: "2 turmas: Turma A (até 6 anos) e Turma B (a partir de 7 anos)",
      pricing: "Semana: R$ 180 • Diária: R$ 70",
      teachers: "Tio André e Equipe",
      artUrl: "/artes/square-14-18-dez.jpg",
      familyPassword: "SQUARE1426",
      teacherPassword: "PROFSQUARE1426",
      showChildrenToFamilies: true,
      workshops: WORKSHOPS_DEFAULT,
      schedule: [
              {
                      "id": "dia-1",
                      "dateLabel": "Dia 1 • Seg 14/12",
                      "t1Title": "Circuitos e Movimento",
                      "t1Desc": "Percursos lúdicos com cones, bambolês, chão é lava, equilíbrio e pequenos obstáculos",
                      "t2Title": "Tower of Hell",
                      "t2Desc": "Circuito radical de parkour, equilíbrio, saltos e travessia de obstáculos seguros em equipe",
                      "checklist": [
                              "Garrafinha de água",
                              "Tênis confortável",
                              "Lanche coletivo"
                      ],
                      "workshop": "Escultura com jornal e cola"
              },
              {
                      "id": "dia-2",
                      "dateLabel": "Dia 2 • Ter 15/12",
                      "t1Title": "Futebol de Sabão",
                      "t1Desc": "Muita diversão no campo inflável com escorregador, chutes ao gol e brincadeiras com água",
                      "t2Title": "Futebol de Sabão",
                      "t2Desc": "Muita diversão no campo inflável com escorregador, chutes ao gol e brincadeiras com água",
                      "checklist": [
                              "Roupa de banho / troca extra",
                              "Toalha",
                              "Chinelo",
                              "Protetor solar"
                      ],
                      "workshop": "Pintura das esculturas"
              },
              {
                      "id": "dia-3",
                      "dateLabel": "Dia 3 • Qua 16/12",
                      "t1Title": "Caça ao Tesouro",
                      "t1Desc": "Exploração com pistas coloridas, busca de objetos escondidos, bandeirinhas e minidesafios",
                      "t2Title": "Conquista do Território",
                      "t2Desc": "Jogos estratégicos ao ar livre com bandeirinha, queimada e desafios em equipe",
                      "checklist": [
                              "Garrafinha de água",
                              "Protetor solar",
                              "Boné"
                      ],
                      "workshop": "Pulseirinhas"
              },
              {
                      "id": "dia-4",
                      "dateLabel": "Dia 4 • Qui 17/12",
                      "t1Title": "Mini Olimpíadas",
                      "t1Desc": "Corridas curtas, arremessos, circuito com bola e brincadeiras cooperativas em equipe",
                      "t2Title": "Copa dos Games",
                      "t2Desc": "Minitorneios animados de futebol, vôlei e desafios esportivos em equipe",
                      "checklist": [
                              "Tênis fechado",
                              "Garrafinha de água",
                              "Lanche coletivo"
                      ],
                      "workshop": "Balangandã"
              },
              {
                      "id": "dia-5",
                      "dateLabel": "Dia 5 • Sex 18/12",
                      "t1Title": "Festival das Brincadeiras",
                      "t1Desc": "Brincadeiras musicais, dança, estátua, caça às cores e gincanas cooperativas",
                      "t2Title": "Brawl Stars",
                      "t2Desc": "Batalha recreativa com Nerf aquática, alvos e minibrincadeiras refrescantes com água",
                      "checklist": [
                              "Troca de roupa e toalha",
                              "Chinelo",
                              "Protetor solar"
                      ],
                      "workshop": "Massinha caseira"
              }
      ],
      notices: [
              {
                      "id": "aviso-square-14-geral",
                      "title": "📌 Informações Gerais — Square (14 a 18/12)",
                      "message": "Todos os dias: enviar garrafinha de água identificada, lanche para compartilhar e protetor solar já aplicado antes de sair de casa.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-square-14-dia-1",
                      "title": "🎒 Dia 1 • Seg 14/12 — O que trazer",
                      "message": "Hoje tem Circuitos e Movimento / Tower of Hell! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche coletivo.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-square-14-dia-2",
                      "title": "🎒 Dia 2 • Ter 15/12 — O que trazer",
                      "message": "Hoje tem Futebol de Sabão! Enviar roupa de banho ou que possa molhar, toalha, chinelo, troca de roupa seca e protetor solar.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-square-14-dia-3",
                      "title": "🎒 Dia 3 • Qua 16/12 — O que trazer",
                      "message": "Hoje tem Caça ao Tesouro / Conquista do Território! Enviar tênis confortável, boné ou viseira, protetor solar e garrafinha de água identificada.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-square-14-dia-4",
                      "title": "🎒 Dia 4 • Qui 17/12 — O que trazer",
                      "message": "Hoje tem Mini Olimpíadas / Copa dos Games! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche coletivo.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-square-14-dia-5",
                      "title": "🎒 Dia 5 • Sex 18/12 — O que trazer",
                      "message": "Hoje tem Festival das Brincadeiras / Brawl Stars! Enviar roupa de banho ou que possa molhar, toalha, chinelo, troca de roupa seca e protetor solar.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              }
      ],
      children: [
              {
                      "id": "sq14-3",
                      "name": "Catarina Damiani",
                      "age": "3 anos",
                      "paid": false,
                      "responsible": "Caroline Schutz",
                      "phone": "WhatsApp: 67981551626 | Emergência: 67992462722",
                      "authorizedPickup": "Edna | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Não",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Participação: Semana(s) completa(s) • Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo"
              },
              {
                      "id": "sq14-4",
                      "name": "Catarina Silveira Becegato",
                      "age": "8 anos",
                      "paid": false,
                      "responsible": "Luciana Silveira",
                      "phone": "WhatsApp: 67 9 8111-9889 | Emergência: 67 9 8112-0220",
                      "authorizedPickup": "Luciana | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "sq14-7",
                      "name": "João Felipe de Souza Haas",
                      "age": "7 anos",
                      "paid": false,
                      "responsible": "Adriana Haas",
                      "phone": "WhatsApp: 67 98118-6017 | Emergência: 67981694757",
                      "authorizedPickup": "Ilania pruinelli | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Rinite alérgica",
                      "restrictions": "",
                      "notes": "Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "sq14-9",
                      "name": "Luísa Bagatini",
                      "age": "7 anos",
                      "paid": false,
                      "responsible": "Isabela Ennis Albieri",
                      "phone": "WhatsApp: 67999598601 | Emergência: 67992852491",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "sq14-11",
                      "name": "Maria Eduarda Candeloro",
                      "age": "11 anos",
                      "paid": false,
                      "responsible": "Roberta Fonseca Candeloro",
                      "phone": "WhatsApp: 16992076337 | Emergência: André - esposo 67 99875-9600",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo"
              },
              {
                      "id": "sq14-12",
                      "name": "Maria Elvira Albieri Loureiro",
                      "age": "6 anos",
                      "paid": false,
                      "responsible": "Graziela Albieri",
                      "phone": "WhatsApp: 67999334633 | Emergência: 67- 981154355",
                      "authorizedPickup": "67999154355 Elton ou Isabela | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Não",
                      "restrictions": "",
                      "notes": "Vínculo: Convidado • Participação: Semana(s) completa(s) • Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "sq14-13",
                      "name": "Rafaela Bagatini",
                      "age": "9 anos",
                      "paid": false,
                      "responsible": "Isabela Ennis Albieri",
                      "phone": "WhatsApp: 67999598601 | Emergência: 679992852491",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              }
      ],
      attendance: {},
      parentNotes: []
    },
    {
      id: "terras-do-golf",
      name: "Terras do Golf (14 a 18/12)",
      dates: "14 a 18 de dezembro",
      hours: "13h30 às 17h30",
      turmasInfo: "2 turmas: Turma A (até 6 anos) e Turma B (a partir de 7 anos)",
      pricing: "Semana: R$ 180 • Diária: R$ 70",
      teachers: "Tio André e Equipe",
      artUrl: "/artes/terras-do-golf-14-18-dez.jpg",
      familyPassword: "GOLF26",
      teacherPassword: "PROFGOLF26",
      showChildrenToFamilies: true,
      workshops: WORKSHOPS_DEFAULT,
      schedule: [
              {
                      "id": "dia-1",
                      "dateLabel": "Dia 1 • Seg 14/12",
                      "t1Title": "Futebol de Sabão",
                      "t1Desc": "Muita diversão no campo inflável com escorregador, chutes ao gol e brincadeiras com água",
                      "t2Title": "Futebol de Sabão",
                      "t2Desc": "Muita diversão no campo inflável com escorregador, chutes ao gol e brincadeiras com água",
                      "checklist": [
                              "Roupa de banho / troca extra",
                              "Toalha",
                              "Chinelo",
                              "Protetor solar"
                      ],
                      "workshop": "Escultura com jornal e cola"
              },
              {
                      "id": "dia-2",
                      "dateLabel": "Dia 2 • Ter 15/12",
                      "t1Title": "Circuitos e Movimento",
                      "t1Desc": "Percursos lúdicos com cones, bambolês, chão é lava, equilíbrio e pequenos obstáculos",
                      "t2Title": "Tower of Hell",
                      "t2Desc": "Circuito radical de parkour, equilíbrio, saltos e travessia de obstáculos seguros em equipe",
                      "checklist": [
                              "Tênis confortável",
                              "Garrafinha de água",
                              "Lanche coletivo"
                      ],
                      "workshop": "Pintura das esculturas"
              },
              {
                      "id": "dia-3",
                      "dateLabel": "Dia 3 • Qua 16/12",
                      "t1Title": "Caça ao Tesouro",
                      "t1Desc": "Exploração com pistas coloridas, busca de objetos escondidos, bandeirinhas e minidesafios",
                      "t2Title": "Conquista do Território",
                      "t2Desc": "Jogos estratégicos ao ar livre com bandeirinha, queimada e desafios em equipe",
                      "checklist": [
                              "Garrafinha de água",
                              "Protetor solar",
                              "Boné"
                      ],
                      "workshop": "Pulseirinhas"
              },
              {
                      "id": "dia-4",
                      "dateLabel": "Dia 4 • Qui 17/12",
                      "t1Title": "Mini Olimpíadas",
                      "t1Desc": "Corridas curtas, arremessos, circuito com bola e brincadeiras cooperativas em equipe",
                      "t2Title": "Copa dos Games",
                      "t2Desc": "Minitorneios animados de futebol, vôlei e desafios esportivos em equipe",
                      "checklist": [
                              "Tênis fechado",
                              "Garrafinha de água",
                              "Lanche coletivo"
                      ],
                      "workshop": "Balangandã"
              },
              {
                      "id": "dia-5",
                      "dateLabel": "Dia 5 • Sex 18/12",
                      "t1Title": "Festival das Brincadeiras",
                      "t1Desc": "Brincadeiras musicais, dança, estátua, caça às cores e gincanas cooperativas",
                      "t2Title": "Brawl Stars",
                      "t2Desc": "Batalha recreativa com Nerf aquática, alvos e minibrincadeiras refrescantes com água",
                      "checklist": [
                              "Troca de roupa e toalha",
                              "Chinelo",
                              "Protetor solar"
                      ],
                      "workshop": "Massinha caseira"
              }
      ],
      notices: [
              {
                      "id": "aviso-terras-do-golf-geral",
                      "title": "📌 Informações Gerais — Terras do Golf (14 a 18/12)",
                      "message": "Todos os dias: enviar garrafinha de água identificada, lanche para compartilhar e protetor solar já aplicado antes de sair de casa.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-terras-do-golf-dia-1",
                      "title": "🎒 Dia 1 • Seg 14/12 — O que trazer",
                      "message": "Hoje tem Futebol de Sabão! Enviar roupa de banho ou que possa molhar, toalha, chinelo, troca de roupa seca e protetor solar.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-terras-do-golf-dia-2",
                      "title": "🎒 Dia 2 • Ter 15/12 — O que trazer",
                      "message": "Hoje tem Circuitos e Movimento / Tower of Hell! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche coletivo.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-terras-do-golf-dia-3",
                      "title": "🎒 Dia 3 • Qua 16/12 — O que trazer",
                      "message": "Hoje tem Caça ao Tesouro / Conquista do Território! Enviar tênis confortável, boné ou viseira, protetor solar e garrafinha de água identificada.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-terras-do-golf-dia-4",
                      "title": "🎒 Dia 4 • Qui 17/12 — O que trazer",
                      "message": "Hoje tem Mini Olimpíadas / Copa dos Games! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche coletivo.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-terras-do-golf-dia-5",
                      "title": "🎒 Dia 5 • Sex 18/12 — O que trazer",
                      "message": "Hoje tem Festival das Brincadeiras / Brawl Stars! Enviar roupa de banho ou que possa molhar, toalha, chinelo, troca de roupa seca e protetor solar.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              }
      ],
      children: [
              {
                      "id": "golf-1",
                      "name": "Joaquim Tuluche Dal Magro",
                      "age": "5 anos",
                      "paid": false,
                      "responsible": "Liva Helena Ferreira Tuluche Dal Magro",
                      "phone": "WhatsApp: (67) 99855-8081 | Emergência: (67) 98447-4233",
                      "authorizedPickup": "Fabrícia Ferreira Tuluche (67) 98447-4233 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Não",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "golf-2",
                      "name": "Miguel Tuluche Dal Magro",
                      "age": "8 anos",
                      "paid": false,
                      "responsible": "Liva Helena Ferreira Tuluche Dal Magro",
                      "phone": "WhatsApp: 6799855881 | Emergência: (67) 98447-4233",
                      "authorizedPickup": "Fabricia Ferreira Tuluche - (67) 98447-4233 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Não",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "golf-3",
                      "name": "Vida Flores Fernandes",
                      "age": "3 anos",
                      "paid": false,
                      "responsible": "Jussara Fernandes",
                      "phone": "WhatsApp: 67999830706 | Emergência: 67998727272",
                      "authorizedPickup": "Jussara Fernandes | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Participação: Diária — 14/12/2026 • Semanas: Semana 1 — 30/11 a 04/12, Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              }
      ],
      attendance: {},
      parentNotes: []
    },
    {
      id: "damha-3",
      name: "Damha 3 (14 a 18/12)",
      dates: "14 a 18 de dezembro",
      hours: "13h30 às 17h30",
      turmasInfo: "2 turmas: Turma A (até 6 anos) e Turma B (a partir de 7 anos)",
      pricing: "Semana: R$ 180 • Diária: R$ 70",
      teachers: "Tio André e Equipe",
      artUrl: "/artes/damha-3-14-18-dez.jpg",
      familyPassword: "DAMHA326",
      teacherPassword: "PROFDAMHA326",
      showChildrenToFamilies: true,
      workshops: WORKSHOPS_DEFAULT,
      schedule: [
              {
                      "id": "dia-1",
                      "dateLabel": "Dia 1 • Seg 14/12",
                      "t1Title": "Circuitos e Movimento",
                      "t1Desc": "Percursos lúdicos com cones, bambolês, chão é lava, equilíbrio e pequenos obstáculos",
                      "t2Title": "Tower of Hell",
                      "t2Desc": "Circuito radical de parkour, equilíbrio, saltos e travessia de obstáculos seguros em equipe",
                      "checklist": [
                              "Garrafinha de água",
                              "Tênis confortável",
                              "Lanche coletivo"
                      ],
                      "workshop": "Escultura com jornal e cola"
              },
              {
                      "id": "dia-2",
                      "dateLabel": "Dia 2 • Ter 15/12",
                      "t1Title": "Caça ao Tesouro",
                      "t1Desc": "Exploração com pistas coloridas, busca de objetos escondidos, bandeirinhas e minidesafios",
                      "t2Title": "Conquista do Território",
                      "t2Desc": "Jogos estratégicos ao ar livre com bandeirinha, queimada e desafios em equipe",
                      "checklist": [
                              "Garrafinha de água",
                              "Protetor solar",
                              "Boné"
                      ],
                      "workshop": "Pintura das esculturas"
              },
              {
                      "id": "dia-3",
                      "dateLabel": "Dia 3 • Qua 16/12",
                      "t1Title": "Futebol de Sabão",
                      "t1Desc": "Muita diversão no campo inflável com escorregador, chutes ao gol e brincadeiras com água",
                      "t2Title": "Futebol de Sabão",
                      "t2Desc": "Muita diversão no campo inflável com escorregador, chutes ao gol e brincadeiras com água",
                      "checklist": [
                              "Roupa de banho / troca extra",
                              "Toalha",
                              "Chinelo",
                              "Protetor solar"
                      ],
                      "workshop": "Pulseirinhas"
              },
              {
                      "id": "dia-4",
                      "dateLabel": "Dia 4 • Qui 17/12",
                      "t1Title": "Mini Olimpíadas",
                      "t1Desc": "Corridas curtas, arremessos, circuito com bola e brincadeiras cooperativas em equipe",
                      "t2Title": "Copa dos Games",
                      "t2Desc": "Minitorneios animados de futebol, vôlei e desafios esportivos em equipe",
                      "checklist": [
                              "Tênis fechado",
                              "Garrafinha de água",
                              "Lanche coletivo"
                      ],
                      "workshop": "Balangandã"
              },
              {
                      "id": "dia-5",
                      "dateLabel": "Dia 5 • Sex 18/12",
                      "t1Title": "Festival das Brincadeiras",
                      "t1Desc": "Brincadeiras musicais, dança, estátua, caça às cores e gincanas cooperativas",
                      "t2Title": "Brawl Stars",
                      "t2Desc": "Batalha recreativa com Nerf aquática, alvos e minibrincadeiras refrescantes com água",
                      "checklist": [
                              "Troca de roupa e toalha",
                              "Chinelo",
                              "Protetor solar"
                      ],
                      "workshop": "Massinha caseira"
              }
      ],
      notices: [
              {
                      "id": "aviso-damha-3-geral",
                      "title": "📌 Informações Gerais — Damha 3 (14 a 18/12)",
                      "message": "Todos os dias: enviar garrafinha de água identificada, lanche para compartilhar e protetor solar já aplicado antes de sair de casa.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-damha-3-dia-1",
                      "title": "🎒 Dia 1 • Seg 14/12 — O que trazer",
                      "message": "Hoje tem Circuitos e Movimento / Tower of Hell! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche coletivo.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-damha-3-dia-2",
                      "title": "🎒 Dia 2 • Ter 15/12 — O que trazer",
                      "message": "Hoje tem Caça ao Tesouro / Conquista do Território! Enviar tênis confortável, boné ou viseira, protetor solar e garrafinha de água identificada.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-damha-3-dia-3",
                      "title": "🎒 Dia 3 • Qua 16/12 — O que trazer",
                      "message": "Hoje tem Futebol de Sabão! Enviar roupa de banho ou que possa molhar, toalha, chinelo, troca de roupa seca e protetor solar.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-damha-3-dia-4",
                      "title": "🎒 Dia 4 • Qui 17/12 — O que trazer",
                      "message": "Hoje tem Mini Olimpíadas / Copa dos Games! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche coletivo.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-damha-3-dia-5",
                      "title": "🎒 Dia 5 • Sex 18/12 — O que trazer",
                      "message": "Hoje tem Festival das Brincadeiras / Brawl Stars! Enviar roupa de banho ou que possa molhar, toalha, chinelo, troca de roupa seca e protetor solar.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              }
      ],
      children: [
              {
                      "id": "damha3-1",
                      "name": "Antonia Mattiello",
                      "age": "7 anos",
                      "paid": false,
                      "responsible": "Maria Antônia Brito",
                      "phone": "WhatsApp: 67992855596 | Emergência: 67992855596",
                      "authorizedPickup": "Isabella moraes 67992855596 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Não",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Participação: Semana(s) completa(s) • Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Não"
              },
              {
                      "id": "damha3-2",
                      "name": "Gabriela Helena Asato Penteado",
                      "age": "7 anos",
                      "paid": false,
                      "responsible": "Claudia Asato da Silva Penteado",
                      "phone": "WhatsApp: 67 99202-2232 | Emergência: Carlos Alberto 67 99202.2232",
                      "authorizedPickup": "Claudia 67 99202-2232 e Carlos Alberto 67999629727 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Gosta de oficinas e brincadeiras com água"
              },
              {
                      "id": "damha3-3",
                      "name": "Giovanna V Oliveira",
                      "age": "7 anos",
                      "paid": false,
                      "responsible": "Bruna Vicari",
                      "phone": "WhatsApp: 67981225550 | Emergência: Bruna 67981225550",
                      "authorizedPickup": "Andréia. Bruna. André. Mari. 981225550 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Que a professora no início fique perto. Pra ela se soltar."
              },
              {
                      "id": "damha3-4",
                      "name": "Lila Senarezi Carbone",
                      "age": "5 anos",
                      "paid": false,
                      "responsible": "Flávia Portela Senarezi",
                      "phone": "WhatsApp: (67) 981160006 | Emergência: Erick (67) 98402-7069",
                      "authorizedPickup": "Flávia Portela Senarezi 67 98116-0006, Erick Capeleti Carbone (67) 98402-7069 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Não.",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Participação: Diária — 14/12/2026 • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "damha3-5",
                      "name": "Lucas Mesquita",
                      "age": "8 anos",
                      "paid": false,
                      "responsible": "Keila Mesquita",
                      "phone": "WhatsApp: 67992003357 | Emergência: 67984035420",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "damha3-6",
                      "name": "Luísa Mesquita",
                      "age": "11 anos",
                      "paid": false,
                      "responsible": "Keila Mesquita",
                      "phone": "WhatsApp: 67992003357 | Emergência: 67984035420",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "damha3-7",
                      "name": "Martim Senarezi Carbone",
                      "age": "8 anos",
                      "paid": false,
                      "responsible": "Flávia Portela Senarezi",
                      "phone": "WhatsApp: 67 981160006 | Emergência: Erick 67 98402-7069",
                      "authorizedPickup": "Flávia Portela Senarezi 67 98116-0006, Erick Capeleti Carbobe 67 98402-7069 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Não",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Participação: Diária — 14/12/2026 • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "damha3-8",
                      "name": "Melissa Toyokawa Monteiro Tavares",
                      "age": "5 anos",
                      "paid": false,
                      "responsible": "Thaiane Toyokawa Monteiro Tavares",
                      "phone": "WhatsApp: (18) 981514717 | Emergência: Marcos Tavares 18 996892526",
                      "authorizedPickup": "Aline 67 99349-8766, Maria 67 99215-8497, Mamae Thaiane 18 98151-4717, Papai Marcos 18 99689-2526, Gisele 67 9116-6895 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "damha3-9",
                      "name": "Paola Rocha",
                      "age": "9 anos",
                      "paid": false,
                      "responsible": "Débora Mendes Aguirre Rocha",
                      "phone": "WhatsApp: 67996323066 | Emergência: Deiwides 67 999828713",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "damha3-10",
                      "name": "Rafaela Guedes",
                      "age": "6 anos",
                      "paid": false,
                      "responsible": "Claudia Guedes",
                      "phone": "WhatsApp: 67-99271-0545 | Emergência: 67-99282-0545. Eduardo Guedes (pai)",
                      "authorizedPickup": "Bianca e Moisés (tios) - 67- 98162-0104 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Não",
                      "restrictions": "",
                      "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo • Apoio/Obs: A princípio Rafa só precisa de uma ajuda de uma adulto para começar a ficar a vontade com as outras crianças."
              },
              {
                      "id": "damha3-11",
                      "name": "Rafaella Alvarenga",
                      "age": "4 anos",
                      "paid": false,
                      "responsible": "Izabella Alvarenga",
                      "phone": "WhatsApp: 67 9 96864512 | Emergência: Henrique 68 9 98385112 Pai",
                      "authorizedPickup": "Henrique 67 9 98385112 Pai | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Será a primeira vez dela na colônia."
              },
              {
                      "id": "damha3-12",
                      "name": "Vinícius Alvarenga",
                      "age": "6 anos",
                      "paid": false,
                      "responsible": "Izabella Alvarenga",
                      "phone": "WhatsApp: 67996864512 | Emergência: Henrique 67 9 98385112 (Pai)",
                      "authorizedPickup": "Henrique 67 9 98385112 Pai | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ele gosta de tudo, não tem problema em participar."
              }
      ],
      attendance: {},
      parentNotes: []
    },
    {
      id: "villas-damha",
      name: "Villas Damha (14 a 18/12)",
      dates: "14 a 18 de dezembro",
      hours: "13h30 às 17h30",
      turmasInfo: "2 turmas: Turma A (até 6 anos) e Turma B (a partir de 7 anos)",
      pricing: "Semana: R$ 180 • Diária: R$ 70",
      teachers: "Tio André e Equipe",
      artUrl: "/artes/villas-damha-14-18-dez.jpg",
      familyPassword: "VILLAS26",
      teacherPassword: "PROFVILLAS26",
      showChildrenToFamilies: true,
      workshops: WORKSHOPS_DEFAULT,
      schedule: [
              {
                      "id": "dia-1",
                      "dateLabel": "Dia 1 • Seg 14/12",
                      "t1Title": "Circuitos e Movimento",
                      "t1Desc": "Percursos lúdicos com cones, bambolês, chão é lava, equilíbrio e pequenos obstáculos",
                      "t2Title": "Tower of Hell",
                      "t2Desc": "Circuito radical de parkour, equilíbrio, saltos e travessia de obstáculos seguros em equipe",
                      "checklist": [
                              "Garrafinha de água",
                              "Tênis confortável",
                              "Lanche coletivo"
                      ],
                      "workshop": "Escultura com jornal e cola"
              },
              {
                      "id": "dia-2",
                      "dateLabel": "Dia 2 • Ter 15/12",
                      "t1Title": "Caça ao Tesouro",
                      "t1Desc": "Exploração com pistas coloridas, busca de objetos escondidos, bandeirinhas e minidesafios",
                      "t2Title": "Conquista do Território",
                      "t2Desc": "Jogos estratégicos ao ar livre com bandeirinha, queimada e desafios em equipe",
                      "checklist": [
                              "Garrafinha de água",
                              "Protetor solar",
                              "Boné"
                      ],
                      "workshop": "Pintura das esculturas"
              },
              {
                      "id": "dia-3",
                      "dateLabel": "Dia 3 • Qua 16/12",
                      "t1Title": "Mini Olimpíadas",
                      "t1Desc": "Corridas curtas, arremessos, circuito com bola e brincadeiras cooperativas em equipe",
                      "t2Title": "Copa dos Games",
                      "t2Desc": "Minitorneios animados de futebol, vôlei e desafios esportivos em equipe",
                      "checklist": [
                              "Tênis fechado",
                              "Garrafinha de água",
                              "Lanche coletivo"
                      ],
                      "workshop": "Pulseirinhas"
              },
              {
                      "id": "dia-4",
                      "dateLabel": "Dia 4 • Qui 17/12",
                      "t1Title": "Futebol de Sabão",
                      "t1Desc": "Muita diversão no campo inflável com escorregador, chutes ao gol e brincadeiras com água",
                      "t2Title": "Futebol de Sabão",
                      "t2Desc": "Muita diversão no campo inflável com escorregador, chutes ao gol e brincadeiras com água",
                      "checklist": [
                              "Roupa de banho / troca extra",
                              "Toalha",
                              "Chinelo",
                              "Protetor solar"
                      ],
                      "workshop": "Balangandã"
              },
              {
                      "id": "dia-5",
                      "dateLabel": "Dia 5 • Sex 18/12",
                      "t1Title": "Festival das Brincadeiras",
                      "t1Desc": "Brincadeiras musicais, dança, estátua, caça às cores e gincanas cooperativas",
                      "t2Title": "Brawl Stars",
                      "t2Desc": "Batalha recreativa com Nerf aquática, alvos e minibrincadeiras refrescantes com água",
                      "checklist": [
                              "Troca de roupa e toalha",
                              "Chinelo",
                              "Protetor solar"
                      ],
                      "workshop": "Massinha caseira"
              }
      ],
      notices: [
              {
                      "id": "aviso-villas-damha-geral",
                      "title": "📌 Informações Gerais — Villas Damha (14 a 18/12)",
                      "message": "Todos os dias: enviar garrafinha de água identificada, lanche para compartilhar e protetor solar já aplicado antes de sair de casa.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-villas-damha-dia-1",
                      "title": "🎒 Dia 1 • Seg 14/12 — O que trazer",
                      "message": "Hoje tem Circuitos e Movimento / Tower of Hell! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche coletivo.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-villas-damha-dia-2",
                      "title": "🎒 Dia 2 • Ter 15/12 — O que trazer",
                      "message": "Hoje tem Caça ao Tesouro / Conquista do Território! Enviar tênis confortável, boné ou viseira, protetor solar e garrafinha de água identificada.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-villas-damha-dia-3",
                      "title": "🎒 Dia 3 • Qua 16/12 — O que trazer",
                      "message": "Hoje tem Mini Olimpíadas / Copa dos Games! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche coletivo.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-villas-damha-dia-4",
                      "title": "🎒 Dia 4 • Qui 17/12 — O que trazer",
                      "message": "Hoje tem Futebol de Sabão! Enviar roupa de banho ou que possa molhar, toalha, chinelo, troca de roupa seca e protetor solar.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-villas-damha-dia-5",
                      "title": "🎒 Dia 5 • Sex 18/12 — O que trazer",
                      "message": "Hoje tem Festival das Brincadeiras / Brawl Stars! Enviar roupa de banho ou que possa molhar, toalha, chinelo, troca de roupa seca e protetor solar.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              }
      ],
      children: [
              {
                      "id": "villas-1",
                      "name": "Aline Hinata Mascarenhas Yamada",
                      "age": "3 anos",
                      "paid": false,
                      "responsible": "Mariana Lima Mascarenhas Moreira",
                      "phone": "WhatsApp: (67)999827989 | Emergência: Renato Hideki Yamada (16)997797241",
                      "authorizedPickup": "Mariana Lima Mascarenhas Moreira (67)999827989, Renato Hideki Yamada (16)997797241, Luís Henrique Mascarenhas Moreira (67)999817430 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Convidado • Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Eu, o pai ou o avô estaremos presentes, pois ela tem 3 anos, então qualquer coisa conversamos com ela."
              },
              {
                      "id": "villas-2",
                      "name": "Anna Luísa Coimbra Foizer",
                      "age": "7 anos",
                      "paid": false,
                      "responsible": "Isadora Coimbra Foizer",
                      "phone": "WhatsApp: 67999851030 | Emergência: 67996676161 - Guilherme (Pai) / 67 99186-5923 Diana (Babá)",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Tranquila"
              },
              {
                      "id": "villas-3",
                      "name": "Ariel Rigo de Castro",
                      "age": "4 anos",
                      "paid": false,
                      "responsible": "Alice Rigo",
                      "phone": "WhatsApp: (22)999748928 | Emergência: (22)999395217",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ela sempre participa"
              },
              {
                      "id": "villas-4",
                      "name": "Betina Menezes Dias Maciel",
                      "age": "8 anos",
                      "paid": false,
                      "responsible": "Jaquelyne Menezes Dias Maciel",
                      "phone": "WhatsApp: 67992333944 | Emergência: 67996400077",
                      "authorizedPickup": "Izarina lina de menezes dias | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "villas-5",
                      "name": "Davi Poiato Vieira",
                      "age": "9 anos",
                      "paid": false,
                      "responsible": "Michelle Christine Ferreira",
                      "phone": "WhatsApp: 67999559292 | Emergência: 67992999292",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "villas-6",
                      "name": "Fernanda Nogueira Valeriano",
                      "age": "8 anos",
                      "paid": false,
                      "responsible": "Fabiana Oliveira Nogueira Valeriano",
                      "phone": "WhatsApp: 67981537700 | Emergência: Luis Fernando - 67 999500180",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Não",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: A Fernanda se beneficia de um ambiente acolhedor, com incentivo à interação com outras crianças e orientações claras sobre as brincadeiras. É importante respeitar seu tempo de adaptação, incentivando sua participação de forma natural, sem pressioná-la."
              },
              {
                      "id": "villas-7",
                      "name": "Francisco Coelho Oliveira Lopes",
                      "age": "10 anos",
                      "paid": false,
                      "responsible": "Paula Coelho Oliveira Lopes",
                      "phone": "WhatsApp: 67999123847 | Emergência: 67992638484",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Não",
                      "restrictions": "",
                      "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "villas-8",
                      "name": "Gabriel Pohl Mendonça",
                      "age": "11 anos",
                      "paid": false,
                      "responsible": "Ingridy Julie Pohl Mendonça",
                      "phone": "WhatsApp: 67 996139780 | Emergência: 67996756753",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Não",
                      "restrictions": "",
                      "notes": "Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "villas-9",
                      "name": "Isabela Araújo Escrivano",
                      "age": "12 anos",
                      "paid": false,
                      "responsible": "Juliana Alves Porfirio",
                      "phone": "WhatsApp: 67992837887 | Emergência: Daniel (pai) 67 9 9299-2083",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "villas-10",
                      "name": "João Bernardo Bertola Pimentel",
                      "age": "4 anos",
                      "paid": false,
                      "responsible": "Daniele Rodrigues Bertola",
                      "phone": "WhatsApp: 67981264545 | Emergência: 67981130300",
                      "authorizedPickup": "Dona Jô ou Elson | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Não",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ele gosta de ajudar os prof. E fantasia muito."
              },
              {
                      "id": "villas-11",
                      "name": "João Guilherme Coimbra Foizer",
                      "age": "4 anos",
                      "paid": false,
                      "responsible": "Isadora Coimbra Foizer",
                      "phone": "WhatsApp: 67999851030 | Emergência: 67996676161 - Guilherme (Pai) / 67 99186-5923 Diana (Babá)",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Se estiver chato, ligar para a Babá"
              },
              {
                      "id": "villas-12",
                      "name": "João Miguel da Silva Andrade",
                      "age": "5 anos",
                      "paid": false,
                      "responsible": "Daiane Cristina da Silva Andrade",
                      "phone": "WhatsApp: (67)996057461 | Emergência: Lúcio (67)998108274",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "villas-13",
                      "name": "José Henrique da Silva Andrade",
                      "age": "5 anos",
                      "paid": false,
                      "responsible": "Daiane Cristina da Silva Andrade",
                      "phone": "WhatsApp: (67)996057461 | Emergência: Lúcio (67)998108274",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "villas-14",
                      "name": "Laura Ramos Engel",
                      "age": "5 anos",
                      "paid": false,
                      "responsible": "Ana Carolina Ramos de Almeida",
                      "phone": "WhatsApp: 67999844794 | Emergência: Lucas (67)999065686",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Não",
                      "restrictions": "",
                      "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo • Apoio/Obs: Ter amigos conhecidos proximo"
              },
              {
                      "id": "villas-15",
                      "name": "Lucas Correia Caminha",
                      "age": "7 anos",
                      "paid": false,
                      "responsible": "Luciana Junqueira Tavares Correia Caminha",
                      "phone": "WhatsApp: 67981274900 | Emergência: Fabio (pai) 6799973786",
                      "authorizedPickup": "Luciana 67981274900 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo • Apoio/Obs: Não"
              },
              {
                      "id": "villas-16",
                      "name": "Lucas Reis Pereira",
                      "age": "8 anos",
                      "paid": false,
                      "responsible": "Monique Reis Pereira",
                      "phone": "WhatsApp: 47992711292 | Emergência: 47991911863",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Não",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Participação: Diária — 14/12/2026 • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo • Apoio/Obs: Conversa e alegria"
              },
              {
                      "id": "villas-17",
                      "name": "Maria Helena da Silva Andrade",
                      "age": "8 anos",
                      "paid": false,
                      "responsible": "Daiane Cristina da Silva Andrade",
                      "phone": "WhatsApp: (67) 996057461 | Emergência: Lúcio (67)998108274",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "villas-18",
                      "name": "Miguel Macedo de Rezende",
                      "age": "8 anos",
                      "paid": false,
                      "responsible": "Miss Lenne Tresl Macedo de Rezende",
                      "phone": "WhatsApp: 67996859315 | Emergência: 67999856670",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Não",
                      "restrictions": "",
                      "notes": "Apoio/Obs: Só chamar que ele vai"
              },
              {
                      "id": "villas-19",
                      "name": "Pedro Henrique Weis Rosa",
                      "age": "8 anos",
                      "paid": false,
                      "responsible": "Claudia Weis Cintra Rosa",
                      "phone": "WhatsApp: 67996157897 | Emergência: 67 999818238",
                      "authorizedPickup": "Claudia, Ricardo, Teresinha. | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Não",
                      "restrictions": "",
                      "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Não tem necessidade"
              },
              {
                      "id": "villas-20",
                      "name": "Pedro José Soares Brigatto",
                      "age": "8 anos",
                      "paid": false,
                      "responsible": "Manuella Maria Soares Brigatto",
                      "phone": "WhatsApp: 19997621112 | Emergência: Luis Felipe (pai) 19999099134",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Nao",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Participação: Semana(s) completa(s) • Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "villas-21",
                      "name": "Rafael Cardoso",
                      "age": "9 anos",
                      "paid": false,
                      "responsible": "Michelle Christine Ferreira",
                      "phone": "WhatsApp: 67999559292 | Emergência: 67992999292",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Convidado • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "villas-22",
                      "name": "Rafael Spessatto Clivatti",
                      "age": "7 anos",
                      "paid": false,
                      "responsible": "Camila Spessatto",
                      "phone": "WhatsApp: 67996436056 | Emergência: 67992382013",
                      "authorizedPickup": "67996436056 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "villas-23",
                      "name": "Sofia Sobral Chierici",
                      "age": "6 anos",
                      "paid": false,
                      "responsible": "Carla Sobral da Silva",
                      "phone": "WhatsApp: 21988386951 | Emergência: Everton - 67 9640 6449",
                      "authorizedPickup": "Carla Sobral da Silva: 21988386951 / Everton Chieirici da Silva: 67 96406449 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Na verdade, como a Sofia tem quase 7 anos, se possível, gostaria que a equipe avaliasse as brincadeiras das 2 faixas etárias e a ajudasse a escolher a brincadeira que se enquadre melhor para ela, a cada brincadeira nova. É possível? Muito obrigada!"
              },
              {
                      "id": "villas-24",
                      "name": "Vicente Menezes Dias Maciel",
                      "age": "5 anos",
                      "paid": false,
                      "responsible": "Jaquelyne Menezes Dias Maciel",
                      "phone": "WhatsApp: 67992333944 | Emergência: 67996400077",
                      "authorizedPickup": "Izarina lina de menezes dias 67992041628 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              }
      ],
      attendance: {},
      parentNotes: []
    },
    {
      id: "acqua-verano",
      name: "Acqua Verano (14 a 18/12)",
      dates: "14 a 18 de dezembro",
      hours: "13h30 às 17h30",
      turmasInfo: "2 turmas: Turma A (até 6 anos) e Turma B (a partir de 7 anos)",
      pricing: "Semana: R$ 180 • Diária: R$ 70",
      teachers: "Tio André e Equipe",
      artUrl: "/artes/aqua-verao-geral.jpg",
      familyPassword: "ACQUA26",
      teacherPassword: "PROFACQUA26",
      showChildrenToFamilies: true,
      workshops: WORKSHOPS_DEFAULT,
      schedule: [
              {
                      "id": "dia-1",
                      "dateLabel": "Dia 1 • Seg 14/12",
                      "t1Title": "Circuitos e Movimento",
                      "t1Desc": "Percursos lúdicos com cones, bambolês, chão é lava, equilíbrio e pequenos obstáculos",
                      "t2Title": "Tower of Hell",
                      "t2Desc": "Circuito radical de parkour, equilíbrio, saltos e travessia de obstáculos seguros em equipe",
                      "checklist": [
                              "Garrafinha de água",
                              "Tênis confortável",
                              "Lanche coletivo"
                      ],
                      "workshop": "Escultura com jornal e cola"
              },
              {
                      "id": "dia-2",
                      "dateLabel": "Dia 2 • Ter 15/12",
                      "t1Title": "Caça ao Tesouro",
                      "t1Desc": "Exploração com pistas coloridas, busca de objetos escondidos, bandeirinhas e minidesafios",
                      "t2Title": "Conquista do Território",
                      "t2Desc": "Jogos estratégicos ao ar livre com bandeirinha, queimada e desafios em equipe",
                      "checklist": [
                              "Garrafinha de água",
                              "Protetor solar",
                              "Boné"
                      ],
                      "workshop": "Pintura das esculturas"
              },
              {
                      "id": "dia-3",
                      "dateLabel": "Dia 3 • Qua 16/12",
                      "t1Title": "Mini Olimpíadas",
                      "t1Desc": "Corridas curtas, arremessos, circuito com bola e brincadeiras cooperativas em equipe",
                      "t2Title": "Copa dos Games",
                      "t2Desc": "Minitorneios animados de futebol, vôlei e desafios esportivos em equipe",
                      "checklist": [
                              "Tênis fechado",
                              "Garrafinha de água",
                              "Lanche coletivo"
                      ],
                      "workshop": "Pulseirinhas"
              },
              {
                      "id": "dia-4",
                      "dateLabel": "Dia 4 • Qui 17/12",
                      "t1Title": "Futebol de Sabão",
                      "t1Desc": "Muita diversão no campo inflável com escorregador, chutes ao gol e brincadeiras com água",
                      "t2Title": "Futebol de Sabão",
                      "t2Desc": "Muita diversão no campo inflável com escorregador, chutes ao gol e brincadeiras com água",
                      "checklist": [
                              "Roupa de banho / troca extra",
                              "Toalha",
                              "Chinelo",
                              "Protetor solar"
                      ],
                      "workshop": "Balangandã"
              },
              {
                      "id": "dia-5",
                      "dateLabel": "Dia 5 • Sex 18/12",
                      "t1Title": "Festival das Brincadeiras",
                      "t1Desc": "Brincadeiras musicais, dança, estátua, caça às cores e gincanas cooperativas",
                      "t2Title": "Brawl Stars",
                      "t2Desc": "Batalha recreativa com Nerf aquática, alvos e minibrincadeiras refrescantes com água",
                      "checklist": [
                              "Troca de roupa e toalha",
                              "Chinelo",
                              "Protetor solar"
                      ],
                      "workshop": "Massinha caseira"
              }
      ],
      notices: [
              {
                      "id": "aviso-acqua-verano-geral",
                      "title": "📌 Informações Gerais — Acqua Verano (14 a 18/12)",
                      "message": "Todos os dias: enviar garrafinha de água identificada, lanche para compartilhar e protetor solar já aplicado antes de sair de casa.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-acqua-verano-dia-1",
                      "title": "🎒 Dia 1 • Seg 14/12 — O que trazer",
                      "message": "Hoje tem Circuitos e Movimento / Tower of Hell! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche coletivo.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-acqua-verano-dia-2",
                      "title": "🎒 Dia 2 • Ter 15/12 — O que trazer",
                      "message": "Hoje tem Caça ao Tesouro / Conquista do Território! Enviar tênis confortável, boné ou viseira, protetor solar e garrafinha de água identificada.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-acqua-verano-dia-3",
                      "title": "🎒 Dia 3 • Qua 16/12 — O que trazer",
                      "message": "Hoje tem Mini Olimpíadas / Copa dos Games! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche coletivo.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-acqua-verano-dia-4",
                      "title": "🎒 Dia 4 • Qui 17/12 — O que trazer",
                      "message": "Hoje tem Futebol de Sabão! Enviar roupa de banho ou que possa molhar, toalha, chinelo, troca de roupa seca e protetor solar.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-acqua-verano-dia-5",
                      "title": "🎒 Dia 5 • Sex 18/12 — O que trazer",
                      "message": "Hoje tem Festival das Brincadeiras / Brawl Stars! Enviar roupa de banho ou que possa molhar, toalha, chinelo, troca de roupa seca e protetor solar.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              }
      ],
      children: [
              {
                      "id": "acqua-1",
                      "name": "Alexandre Brandão de Almeida Moreno",
                      "age": "11 anos",
                      "paid": false,
                      "responsible": "Viviane Aparecida Lino de Almeida Moreno",
                      "phone": "WhatsApp: 67992674487 | Emergência: 67992279059",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "acqua-2",
                      "name": "Alice Duarte",
                      "age": "7 anos",
                      "paid": false,
                      "responsible": "Carol",
                      "phone": "WhatsApp: 67992638930 | Emergência: 67992892233",
                      "authorizedPickup": "67992638930 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Nao",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "acqua-3",
                      "name": "Bento Costa Folhes",
                      "age": "8 anos",
                      "paid": false,
                      "responsible": "Camila Figueiredo",
                      "phone": "WhatsApp: 67999206578 | Emergência: 67984072120",
                      "authorizedPickup": "67999206578 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Não",
                      "restrictions": "",
                      "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "acqua-4",
                      "name": "Carlos Eduardo Chimenes dos Santos",
                      "age": "12 anos",
                      "paid": false,
                      "responsible": "Carla Romero Chimenes",
                      "phone": "WhatsApp: 48992171525 | Emergência: 6796036639",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Não",
                      "restrictions": "",
                      "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "acqua-5",
                      "name": "Clara Mafra Soler",
                      "age": "11 anos",
                      "paid": false,
                      "responsible": "Alain Nara da Silva",
                      "phone": "WhatsApp: 67 982120888 | Emergência: 67 981885522 Bruna",
                      "authorizedPickup": "67 982120888 Nara | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Nao",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo"
              },
              {
                      "id": "acqua-6",
                      "name": "Elisa Hikari São Pedro Watanabe",
                      "age": "5 anos",
                      "paid": false,
                      "responsible": "Karoline São Pedro",
                      "phone": "WhatsApp: 71 9 8247-6846 | Emergência: 71 98247-6846",
                      "authorizedPickup": "Karoline São Pedro 98247-6846 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "acqua-7",
                      "name": "Eva Maria Garcia Ayres",
                      "age": "4 anos",
                      "paid": false,
                      "responsible": "Natassha Pinheiro Garcia Ayres",
                      "phone": "WhatsApp: (67)998538963 | Emergência: Frederico - Pai da Eva (67)998680686",
                      "authorizedPickup": "Frederico pai ou Natassha mãe | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ela gosta de tudo"
              },
              {
                      "id": "acqua-8",
                      "name": "Giovana Prado Vargas",
                      "age": "6 anos",
                      "paid": false,
                      "responsible": "Daniela Prado",
                      "phone": "WhatsApp: 67 99290-9569 | Emergência: 67 99579369",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Ovo",
                      "restrictions": "",
                      "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "acqua-9",
                      "name": "Guilherme Wahl Salinas",
                      "age": "6 anos",
                      "paid": false,
                      "responsible": "Flavia Figueiredo",
                      "phone": "WhatsApp: 67 9 9822-7042 | Emergência: 67 9 9103-9701 Fernanda",
                      "authorizedPickup": "Flavia Figueiredo 67 99822-7042 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Convidado • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ele participa, e é mto competitivo"
              },
              {
                      "id": "acqua-10",
                      "name": "Isabela Figueiredo Wahl",
                      "age": "4 anos",
                      "paid": false,
                      "responsible": "Flavia Maria Figueiredo Ferreira",
                      "phone": "WhatsApp: 67998227042 | Emergência: Camila 67999206578",
                      "authorizedPickup": "Flávia Figueiredo- 67998227042 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "acqua-11",
                      "name": "João Henrique de Oliveira Cavassa",
                      "age": "4 anos",
                      "paid": false,
                      "responsible": "Jessica Michelina de Oliveira",
                      "phone": "WhatsApp: 67 99224-3595 | Emergência: 67 99213-0455 - Mario Batista Avô",
                      "authorizedPickup": "Jessica Michelina de Oliveira 67 99224-3595, Mario Batista de Oliveira 67 99213-0455, Maria Valdineth de Oliveira 67 9227-7685 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Alergia a ibuprofeno",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ele costuma se enturmar fácil e participa bem de tudo, especialmente quando envolve movimento (correr/brincar livre)"
              },
              {
                      "id": "acqua-12",
                      "name": "José Barbosa Blans",
                      "age": "3 anos",
                      "paid": false,
                      "responsible": "Rafaeli Cardoso Barbosa",
                      "phone": "WhatsApp: (67)98136-4438 | Emergência: (67) 99248-1433 Rosangela (avó)",
                      "authorizedPickup": "Raphaela Freitas Pereira (67) 99814-7356 Como ele tem 3 anos ela vai acompanhar as atividades | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ele participa bem"
              },
              {
                      "id": "acqua-13",
                      "name": "Julia Mattos dos Reis",
                      "age": "9 anos",
                      "paid": false,
                      "responsible": "Patricia Mattos Duarte",
                      "phone": "WhatsApp: 67981460594 | Emergência: Odair Reis 67981233280",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Intolerância à lactose e alergia de amendoim e castanhas.",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "acqua-14",
                      "name": "Laura Prata Gonçalves",
                      "age": "5 anos",
                      "paid": false,
                      "responsible": "Marcelle Prata",
                      "phone": "WhatsApp: 67998830752 | Emergência: 679988004404",
                      "authorizedPickup": "67998830752 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Não, mas tem diabetes tipo 1",
                      "restrictions": "",
                      "notes": "Vínculo: Morador • Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "acqua-15",
                      "name": "Lucas Figueiredo Metz",
                      "age": "7 anos",
                      "paid": false,
                      "responsible": "Camila Figueiredo Ferreira",
                      "phone": "WhatsApp: 67999206578 | Emergência: Frederico 67 981090885",
                      "authorizedPickup": "Camila Figueiredo Ferreira 67999206578, Frederico Soares Metz 67981090885, Flávia Figueiredo Ferreira 67998227042 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Não",
                      "restrictions": "",
                      "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              },
              {
                      "id": "acqua-16",
                      "name": "Lucas Lemos Navarros Filho",
                      "age": "8 anos",
                      "paid": false,
                      "responsible": "Ana Paula Pereira Navarros",
                      "phone": "WhatsApp: 67996554011 | Emergência: Camila 67 99920-6578",
                      "authorizedPickup": "Camila 67 99920-6578 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Luquinhas é tranquilo. Gosta muito de brincar com os amiguinhos."
              },
              {
                      "id": "acqua-17",
                      "name": "Maria Eduarda Ferreira Garcia",
                      "age": "7 anos",
                      "paid": false,
                      "responsible": "Aline Ferreira da Silva Santos",
                      "phone": "WhatsApp: 67991020295 | Emergência: 67998456312",
                      "authorizedPickup": "67991020295 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Não",
                      "restrictions": "",
                      "notes": "Vínculo: Convidado • Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Apresentar para os colegas"
              },
              {
                      "id": "acqua-18",
                      "name": "Maria Leite Costa",
                      "age": "4 anos",
                      "paid": false,
                      "responsible": "Nathália Albuquerque Leite Costa",
                      "phone": "WhatsApp: (67) 91160248 | Emergência: José Sávio (pai) (61) 982486787",
                      "authorizedPickup": "Nathália Albuquerque Leite | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "nenhuma",
                      "restrictions": "",
                      "notes": "Vínculo: Convidado • Participação: Diária — 16/12/2026 • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Encorajar ela, segurança."
              },
              {
                      "id": "acqua-19",
                      "name": "Mariana Barbosa Blans",
                      "age": "7 anos",
                      "paid": false,
                      "responsible": "Rafaeli Cardoso Barbosa",
                      "phone": "WhatsApp: (67)98136-4438 | Emergência: (67)99248-1433 Rosangela (avó)",
                      "authorizedPickup": "Raphaela Freitas Pereira (67) 99814-7356 | Saída: A criança deve aguardar uma pessoa autorizada para buscá-la.",
                      "medications": "",
                      "allergies": "Nenhuma",
                      "restrictions": "",
                      "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ela é uma criança sensível mas ela participa bem"
              },
              {
                      "id": "acqua-20",
                      "name": "Marina Prado Vargas",
                      "age": "9 anos",
                      "paid": false,
                      "responsible": "Daniela Prado",
                      "phone": "WhatsApp: 67992909569 | Emergência: 67 99578369",
                      "authorizedPickup": "Saída: Autorizo a criança a voltar sozinha para casa dentro do condomínio.",
                      "medications": "",
                      "allergies": "Ovo",
                      "restrictions": "",
                      "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
              }
      ],
      attendance: {},
      parentNotes: []
    },
    {
      id: "setvillage-2",
      name: "Setvillage 2",
      dates: "A definir / Dezembro",
      hours: "13h30 às 17h30",
      turmasInfo: "2 turmas: Turma A (até 6 anos) e Turma B (a partir de 7 anos)",
      pricing: "Semana: R$ 180 • Diária: R$ 70",
      teachers: "Tio André e Equipe",
      artUrl: "/artes/aqua-verao-geral.jpg",
      familyPassword: "SETVILLAGE26",
      teacherPassword: "PROFSET26",
      showChildrenToFamilies: true,
      workshops: WORKSHOPS_DEFAULT,
      schedule: [
              {
                      "id": "dia-1",
                      "dateLabel": "Dia 1 • Seg",
                      "t1Title": "Circuitos e Movimento",
                      "t1Desc": "Percursos lúdicos com cones, bambolês, chão é lava, equilíbrio e pequenos obstáculos",
                      "t2Title": "Tower of Hell",
                      "t2Desc": "Circuito radical de parkour, equilíbrio, saltos e travessia de obstáculos seguros em equipe",
                      "checklist": [
                              "Garrafinha de água",
                              "Tênis confortável",
                              "Lanche coletivo"
                      ],
                      "workshop": "Escultura com jornal e cola"
              },
              {
                      "id": "dia-2",
                      "dateLabel": "Dia 2 • Ter",
                      "t1Title": "Caça ao Tesouro",
                      "t1Desc": "Exploração com pistas coloridas, busca de objetos escondidos, bandeirinhas e minidesafios",
                      "t2Title": "Conquista do Território",
                      "t2Desc": "Jogos estratégicos ao ar livre com bandeirinha, queimada e desafios em equipe",
                      "checklist": [
                              "Garrafinha de água",
                              "Protetor solar",
                              "Boné"
                      ],
                      "workshop": "Pintura das esculturas"
              },
              {
                      "id": "dia-3",
                      "dateLabel": "Dia 3 • Qua",
                      "t1Title": "Mini Olimpíadas",
                      "t1Desc": "Corridas curtas, arremessos, circuito com bola e brincadeiras cooperativas em equipe",
                      "t2Title": "Copa dos Games",
                      "t2Desc": "Minitorneios animados de futebol, vôlei e desafios esportivos em equipe",
                      "checklist": [
                              "Tênis fechado",
                              "Garrafinha de água",
                              "Lanche coletivo"
                      ],
                      "workshop": "Pulseirinhas"
              },
              {
                      "id": "dia-4",
                      "dateLabel": "Dia 4 • Qui",
                      "t1Title": "Futebol de Sabão",
                      "t1Desc": "Muita diversão no campo inflável com escorregador, chutes ao gol e brincadeiras com água",
                      "t2Title": "Futebol de Sabão",
                      "t2Desc": "Muita diversão no campo inflável com escorregador, chutes ao gol e brincadeiras com água",
                      "checklist": [
                              "Roupa de banho / troca extra",
                              "Toalha",
                              "Chinelo",
                              "Protetor solar"
                      ],
                      "workshop": "Balangandã"
              },
              {
                      "id": "dia-5",
                      "dateLabel": "Dia 5 • Sex",
                      "t1Title": "Festival das Brincadeiras",
                      "t1Desc": "Brincadeiras musicais, dança, estátua, caça às cores e gincanas cooperativas",
                      "t2Title": "Brawl Stars",
                      "t2Desc": "Batalha recreativa com Nerf aquática, alvos e minibrincadeiras refrescantes com água",
                      "checklist": [
                              "Troca de roupa e toalha",
                              "Chinelo",
                              "Protetor solar"
                      ],
                      "workshop": "Massinha caseira"
              }
      ],
      notices: [
              {
                      "id": "aviso-setvillage-2-geral",
                      "title": "📌 Informações Gerais — Setvillage 2",
                      "message": "Todos os dias: enviar garrafinha de água identificada, lanche para compartilhar e protetor solar já aplicado antes de sair de casa.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-setvillage-2-dia-1",
                      "title": "🎒 Dia 1 • Seg — O que trazer",
                      "message": "Hoje tem Circuitos e Movimento / Tower of Hell! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche coletivo.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-setvillage-2-dia-2",
                      "title": "🎒 Dia 2 • Ter — O que trazer",
                      "message": "Hoje tem Caça ao Tesouro / Conquista do Território! Enviar tênis confortável, boné ou viseira, protetor solar e garrafinha de água identificada.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-setvillage-2-dia-3",
                      "title": "🎒 Dia 3 • Qua — O que trazer",
                      "message": "Hoje tem Mini Olimpíadas / Copa dos Games! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche coletivo.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-setvillage-2-dia-4",
                      "title": "🎒 Dia 4 • Qui — O que trazer",
                      "message": "Hoje tem Futebol de Sabão! Enviar roupa de banho ou que possa molhar, toalha, chinelo, troca de roupa seca e protetor solar.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              },
              {
                      "id": "aviso-setvillage-2-dia-5",
                      "title": "🎒 Dia 5 • Sex — O que trazer",
                      "message": "Hoje tem Festival das Brincadeiras / Brawl Stars! Enviar roupa de banho ou que possa molhar, toalha, chinelo, troca de roupa seca e protetor solar.",
                      "createdAt": "2026-12-04T12:00:00.000Z"
              }
      ],
      children: [],
      attendance: {},
      parentNotes: []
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
    condos: saved.condos.map((c) => ({
      showChildrenToFamilies: true,
      parentNotes: [],
      dailyLogs: {},
      finalReport: {},
      children: [],
      attendance: {},
      ...c
    }))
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
