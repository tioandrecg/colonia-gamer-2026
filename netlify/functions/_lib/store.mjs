import { getStore } from "@netlify/blobs";

const STORE_NAME = "colonia-ferias-2026-v2";
const CONFIG_KEY = "app-config-v13";
const PHOTOS_INDEX_KEY = "photos-index-v2";

export const DEFAULT_CONFIG = {
  "adminPassword": process.env.ADMIN_PASSWORD || "TIOANDRE2026",
  "whatsappNumber": "5567992693987",
  "whatsappDisplay": "(67) 99269-3987",
  "instagram": "@tioandrecg",
  "registrationFormUrl": "https://forms.gle/HxA6mE6DTLXHiB668",
  "generalArtUrl": "/artes/aqua-verao-geral.jpg",
  "condos": [
    {
      "id": "square-07",
      "name": "Square (07 a 11/12)",
      "dates": "7 a 11 de dezembro",
      "hours": "13h30 às 17h30",
      "turmasInfo": "Turma única – a partir de 4 anos (3 anos acompanhada)",
      "pricing": "Semana: R$ 180 • Diária: R$ 70",
      "teachers": "Larissa Rocha",
      "artUrl": "/artes/square-07-11-dez.jpg",
      "familyPassword": "SQUARE26",
      "teacherPassword": "PROFSQUARE26",
      "showChildrenToFamilies": true,
      "workshops": [
        "Escultura com jornal e cola",
        "Pintura das esculturas",
        "Pulseirinhas",
        "Balangandã",
        "Massinha caseira"
      ],
      "schedule": [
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
      "notices": [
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
      "children": [
        {
          "id": "sq07-1",
          "name": "Alice Abranti Tieppo",
          "age": "11 anos",
          "paid": true,
          "responsible": "Camila Ferreira Abranti",
          "phone": "WhatsApp: 67984353637 | Emergência: 67 8155-0821 - Bruna",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 2 — 07/12 a 11/12 • Foto/Vídeo: Autorizo • Apoio/Obs: chamando-a para ajudar"
        },
        {
          "id": "sq07-2",
          "name": "Beatriz Mello de Andrade",
          "age": "12 anos",
          "paid": true,
          "responsible": "Marcella Pamponet Mello de Andrade",
          "phone": "WhatsApp: (67)9 9983-0608 | Emergência: (67) 9 9983-0608",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 2 — 07/12 a 11/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "sq07-3",
          "name": "Catarina Damiani",
          "age": "3 anos",
          "paid": true,
          "responsible": "Caroline Schutz",
          "phone": "WhatsApp: 67981551626 | Emergência: 67992462722",
          "authorizedPickup": "Edna",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Diárias 09, 10 e 11/12 — pagas. Semana completa de 14 a 18/12 — pendente. • Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo"
        },
        {
          "id": "sq07-4",
          "name": "Catarina Silveira Becegato",
          "age": "8 anos",
          "paid": true,
          "responsible": "Luciana Silveira",
          "phone": "WhatsApp: 67 9 8111-9889 | Emergência: 67 9 8112-0220",
          "authorizedPickup": "Luciana",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "sq07-5",
          "name": "Eduardo Salum de Paula",
          "age": "6 anos",
          "paid": true,
          "responsible": "Nabila Yasmin Salum",
          "phone": "WhatsApp: 67 98150-2845 | Emergência: 67984742716",
          "authorizedPickup": "Allen Rodrigues 67984742716",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 2 — 07/12 a 11/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "sq07-6",
          "name": "Eduardo Toledo Vercelino",
          "age": "7 anos",
          "paid": true,
          "responsible": "Mariana toledo",
          "phone": "WhatsApp: 67984526752 | Emergência: 67999835113",
          "authorizedPickup": "Mariana Toledo ou Thiago Vercelino 6798452-6752",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Diária — 10/12/2026 • Semanas: Semana 2 — 07/12 a 11/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "sq07-7",
          "name": "Isadora Muritiba Rosa",
          "age": "9 anos",
          "paid": true,
          "responsible": "Aretha Larissa Muritiba",
          "phone": "WhatsApp: 67992972498 | Emergência: (67)99297-2498",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Semanas: Semana 2 — 07/12 a 11/12 • Foto/Vídeo: Autorizo • Apoio/Obs: ."
        },
        {
          "id": "sq07-8",
          "name": "João Felipe de Souza Haas",
          "age": "7 anos",
          "paid": true,
          "responsible": "Adriana Haas",
          "phone": "WhatsApp: 67 98118-6017 | Emergência: 67981694757",
          "authorizedPickup": "Ilania pruinelli",
          "medications": "",
          "allergies": "Rinite alérgica",
          "restrictions": "",
          "notes": "Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "sq07-9",
          "name": "João Pedro Arima Moreno",
          "age": "6 anos",
          "paid": true,
          "responsible": "Flavia Arima",
          "phone": "WhatsApp: 67991150000 | Emergência: Frederico 67 996635854",
          "authorizedPickup": "Flavia 67 991150000 Frederico 67 996635854",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 2 — 07/12 a 11/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ele sempre brinca sem problemas."
        },
        {
          "id": "sq07-10",
          "name": "Luiza Marques Barzotto",
          "age": "11 anos",
          "paid": true,
          "responsible": "Bruna Ceci Marques Barzotto",
          "phone": "WhatsApp: 67981550821 | Emergência: Luiz 99236-7806",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Semanas: Semana 2 — 07/12 a 11/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "sq07-11",
          "name": "Luísa Bagatini",
          "age": "8 anos",
          "paid": true,
          "responsible": "Isabela Ennis Albieri",
          "phone": "WhatsApp: 67999598601 | Emergência: 67992852491",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "sq07-12",
          "name": "Maria Eduarda Candeloro",
          "age": "11 anos",
          "paid": true,
          "responsible": "Roberta Fonseca Candeloro",
          "phone": "WhatsApp: 16992076337 | Emergência: André - esposo 67 99875-9600",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo"
        },
        {
          "id": "sq07-13",
          "name": "Maria Elvira Albieri Loureiro",
          "age": "6 anos",
          "paid": true,
          "responsible": "Graziela Albieri",
          "phone": "WhatsApp: 67999334633 | Emergência: 67- 981154355",
          "authorizedPickup": "67999154355 Elton ou Isabela",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "sq07-14",
          "name": "Pietra",
          "age": "3 anos",
          "paid": true,
          "responsible": "Ana Mayra Pavelecini Tochetto",
          "phone": "",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "",
          "restrictions": "",
          "notes": "Participação: Diária — 08/12/2026. Com a mãe. Registro pelo WhatsApp. • Semanas: Semana 2 — 07/12 a 11/12"
        },
        {
          "id": "sq07-15",
          "name": "Rafaela Bagatini",
          "age": "9 anos",
          "paid": true,
          "responsible": "Isabela Ennis Albieri",
          "phone": "WhatsApp: 67999598601 | Emergência: 679992852491",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        }
      ],
      "attendance": {},
      "parentNotes": []
    },
    {
      "id": "square-14",
      "name": "Square (14 a 18/12)",
      "dates": "14 a 18 de dezembro",
      "hours": "13h30 às 17h30",
      "turmasInfo": "Turma única – a partir de 4 anos (3 anos acompanhada)",
      "pricing": "Semana: R$ 180 • Diária: R$ 70",
      "teachers": "Larissa Rocha",
      "artUrl": "/artes/square-14-18-dez.jpg",
      "familyPassword": "SQUARE1426",
      "teacherPassword": "PROFSQUARE1426",
      "showChildrenToFamilies": true,
      "workshops": [
        "Desafios em equipe",
        "Jogos de Tabuleiro",
        "Oficina de Bilboquê",
        "Caça ao Tesouro",
        "Brincadeiras aquáticas"
      ],
      "schedule": [
        {
          "id": "dia-1",
          "dateLabel": "Dia 1 • Seg 14/12",
          "t1Title": "Parkour e Jogos de Quadra",
          "t1Desc": "Desafios de movimento, obstáculos e brincadeiras em equipe",
          "t2Title": "",
          "t2Desc": "",
          "checklist": [
            "Garrafinha de água identificada",
            "Tênis fechado confortável",
            "Lanche coletivo"
          ],
          "workshop": "Desafios de movimento em equipe"
        },
        {
          "id": "dia-2",
          "dateLabel": "Dia 2 • Ter 15/12",
          "t1Title": "Queimada, Bandeirinha e Jogos de Tabuleiro",
          "t1Desc": "Ação, estratégia e diversão em grupo",
          "t2Title": "",
          "t2Desc": "",
          "checklist": [
            "Garrafinha de água",
            "Tênis confortável",
            "Lanche coletivo"
          ],
          "workshop": "Jogos de Tabuleiro"
        },
        {
          "id": "dia-3",
          "dateLabel": "Dia 3 • Qua 16/12",
          "t1Title": "Polícia e Ladrão, Among Us Humano e Oficina de Bilboquê",
          "t1Desc": "Perseguição, investigação e coordenação",
          "t2Title": "",
          "t2Desc": "",
          "checklist": [
            "Garrafinha de água",
            "Protetor solar",
            "Tênis confortável"
          ],
          "workshop": "Oficina de Bilboquê"
        },
        {
          "id": "dia-4",
          "dateLabel": "Dia 4 • Qui 17/12",
          "t1Title": "Bandeirinha de Território, Variação de Pega-Pega e Caça ao Tesouro",
          "t1Desc": "Estratégia, movimento e muita aventura",
          "t2Title": "",
          "t2Desc": "",
          "checklist": [
            "Garrafinha de água",
            "Protetor solar",
            "Boné"
          ],
          "workshop": "Caça ao Tesouro"
        },
        {
          "id": "dia-5",
          "dateLabel": "Dia 5 • Sex 18/12",
          "t1Title": "Guerra de Balão de Água, Fortnite Aquático e Futebol de Sabão",
          "t1Desc": "Diversão com água para fechar a semana!",
          "t2Title": "",
          "t2Desc": "",
          "checklist": [
            "Roupa de banho / troca extra",
            "Toalha",
            "Chinelo",
            "Protetor solar"
          ],
          "workshop": "Brincadeiras aquáticas"
        }
      ],
      "notices": [
        {
          "id": "aviso-square-14-geral",
          "title": "📌 Informações Gerais — Square (14 a 18/12)",
          "message": "Turma única (a partir de 4 anos; 3 anos acompanhada). Todos os dias: enviar garrafinha de água identificada, lanche coletivo para compartilhar e protetor solar já aplicado antes de sair de casa.",
          "createdAt": "2026-12-13T22:25:00.000Z"
        },
        {
          "id": "aviso-square-14-dia-1",
          "title": "🎒 Dia 1 • Seg 14/12 — O que trazer",
          "message": "Hoje tem Parkour e Jogos de Quadra! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche coletivo.",
          "createdAt": "2026-12-13T22:25:00.000Z"
        },
        {
          "id": "aviso-square-14-dia-2",
          "title": "🎒 Dia 2 • Ter 15/12 — O que trazer",
          "message": "Hoje tem Queimada, Bandeirinha e Jogos de Tabuleiro! Vir com tênis confortável, garrafinha de água e lanche coletivo.",
          "createdAt": "2026-12-13T22:25:00.000Z"
        },
        {
          "id": "aviso-square-14-dia-3",
          "title": "🎒 Dia 3 • Qua 16/12 — O que trazer",
          "message": "Hoje tem Polícia e Ladrão, Among Us Humano e Oficina de Bilboquê! Enviar tênis confortável, protetor solar, garrafinha de água e lanche coletivo.",
          "createdAt": "2026-12-13T22:25:00.000Z"
        },
        {
          "id": "aviso-square-14-dia-4",
          "title": "🎒 Dia 4 • Qui 17/12 — O que trazer",
          "message": "Hoje tem Bandeirinha de Território, Pega-Pega e Caça ao Tesouro! Enviar tênis confortável, boné, protetor solar e garrafinha de água.",
          "createdAt": "2026-12-13T22:25:00.000Z"
        },
        {
          "id": "aviso-square-14-dia-5",
          "title": "🎒 Dia 5 • Sex 18/12 — O que trazer",
          "message": "Hoje tem Guerra de Balão de Água, Fortnite Aquático e Futebol de Sabão! Enviar roupa de banho ou que possa molhar, toalha, chinelo, troca de roupa seca e protetor solar.",
          "createdAt": "2026-12-13T22:25:00.000Z"
        }
      ],
      "children": [
        {
          "id": "sq14-1",
          "name": "Benjamin comin Resende",
          "age": "6 anos",
          "paid": false,
          "responsible": "Marina comin Resende",
          "phone": "WhatsApp: 67996040272 | Emergência: 67999172025",
          "authorizedPickup": "Sonia 67992194890",
          "medications": "",
          "allergies": "Nao",
          "restrictions": "",
          "notes": "Participação: Diária — 14/12/2026 • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "sq14-2",
          "name": "Catarina Damiani",
          "age": "3 anos",
          "paid": false,
          "responsible": "Caroline Schutz",
          "phone": "WhatsApp: 67981551626 | Emergência: 67992462722",
          "authorizedPickup": "Edna",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Diárias 09, 10 e 11/12 — pagas. Semana completa de 14 a 18/12 — pendente. • Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo"
        },
        {
          "id": "sq14-3",
          "name": "Catarina Silveira Becegato",
          "age": "8 anos",
          "paid": true,
          "responsible": "Luciana Silveira",
          "phone": "WhatsApp: 67 9 8111-9889 | Emergência: 67 9 8112-0220",
          "authorizedPickup": "Luciana",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "sq14-4",
          "name": "Clara Zambrim Volci",
          "age": "11 anos",
          "paid": true,
          "responsible": "Luciana Zambrim Volci",
          "phone": "WhatsApp: 67981759920 | Emergência: 67982242404",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Sim. Alergia severa a glúten. Não participará de lanche compartilhado. Levará o próprio lanche.",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "sq14-5",
          "name": "Heitor Roth Yachel",
          "age": "5 anos",
          "paid": false,
          "responsible": "Monik Schimidt Roth",
          "phone": "WhatsApp: 67991068757 | Emergência: Eduardo 67999019416",
          "authorizedPickup": "Eduardo Yachel Braga",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Diária — 14/12/2026 • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ele adora estar na liderança e ter espaço de fala"
        },
        {
          "id": "sq14-6",
          "name": "João Felipe de Souza Haas",
          "age": "7 anos",
          "paid": true,
          "responsible": "Adriana Haas",
          "phone": "WhatsApp: 67 98118-6017 | Emergência: 67981694757",
          "authorizedPickup": "Ilania pruinelli",
          "medications": "",
          "allergies": "Rinite alérgica",
          "restrictions": "",
          "notes": "Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "sq14-7",
          "name": "Luiz Henrique Viana de Almeida",
          "age": "5 anos",
          "paid": false,
          "responsible": "Jacira de Almeida",
          "phone": "WhatsApp: 67 9263-1960 | Emergência: Nathalia 67992133544",
          "authorizedPickup": "Jacira ou Luiz Carvalho 992649920",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Diária — 14/12/2026 • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Dar atenção para que ele possa se sentir seguro."
        },
        {
          "id": "sq14-8",
          "name": "Luísa Bagatini",
          "age": "8 anos",
          "paid": true,
          "responsible": "Isabela Ennis Albieri",
          "phone": "WhatsApp: 67999598601 | Emergência: 67992852491",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "sq14-9",
          "name": "Maria Eduarda Candeloro",
          "age": "11 anos",
          "paid": true,
          "responsible": "Roberta Fonseca Candeloro",
          "phone": "WhatsApp: 16992076337 | Emergência: André - esposo 67 99875-9600",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo"
        },
        {
          "id": "sq14-10",
          "name": "Maria Elvira Albieri Loureiro",
          "age": "6 anos",
          "paid": true,
          "responsible": "Graziela Albieri",
          "phone": "WhatsApp: 67999334633 | Emergência: 67- 981154355",
          "authorizedPickup": "67999154355 Elton ou Isabela",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "sq14-11",
          "name": "Rafaela Bagatini",
          "age": "9 anos",
          "paid": true,
          "responsible": "Isabela Ennis Albieri",
          "phone": "WhatsApp: 67999598601 | Emergência: 679992852491",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        }
      ],
      "attendance": {},
      "parentNotes": []
    },
    {
      "id": "terras-do-golf",
      "name": "Terras do Golf (14 a 18/12)",
      "dates": "14 a 18 de dezembro",
      "hours": "13h30 às 17h30",
      "turmasInfo": "2 turmas: Turma 1 (4 a 6 anos) e Turma 2 (a partir de 7 anos)",
      "pricing": "Semana: R$ 180 • Diária: R$ 70",
      "teachers": "Turma A (até 6 anos): Luany e Luana | Turma B (7+ anos): Yuri",
      "artUrl": "/artes/terras-do-golf-14-18-dez.jpg",
      "familyPassword": "GOLF26",
      "teacherPassword": "PROFGOLF26",
      "showChildrenToFamilies": true,
      "workshops": [
        "Escultura com jornal e cola",
        "Pintura das esculturas",
        "Pulseirinhas",
        "Balangandã",
        "Massinha caseira"
      ],
      "schedule": [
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
      "notices": [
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
      "children": [
        {
          "id": "golf-1",
          "name": "Benjamin Karmouche",
          "age": "6 anos",
          "paid": true,
          "responsible": "Maria Karmouche",
          "phone": "WhatsApp: 67996022804 | Emergência: 6799822838",
          "authorizedPickup": "Maria Karmouche",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "golf-2",
          "name": "Caio Oliveira Braga de souza",
          "age": "6 anos",
          "paid": true,
          "responsible": "Lara Regina cerantola de oliveira",
          "phone": "WhatsApp: 67981248241",
          "authorizedPickup": "67981248241 Lara Regina cerantola de oliveira",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "golf-3",
          "name": "Daniel de Paula Corrêa Oliveira Filho",
          "age": "4 anos",
          "paid": true,
          "responsible": "Lorena Carpes De Oliveira",
          "phone": "WhatsApp: 67996107677 | Emergência: 67 99981-8900",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "golf-4",
          "name": "Joaquim Tuluche Dal Magro",
          "age": "5 anos",
          "paid": true,
          "responsible": "Liva Helena Ferreira Tuluche Dal Magro",
          "phone": "WhatsApp: (67) 99855-8081 | Emergência: (67) 98447-4233",
          "authorizedPickup": "Fabrícia Ferreira Tuluche (67) 98447-4233",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "golf-5",
          "name": "José Francisco Oliveira dos Santos",
          "age": "10 anos",
          "paid": true,
          "responsible": "Fabiana",
          "phone": "WhatsApp: 67999818292 | Emergência: Pai 67999299000",
          "authorizedPickup": "Fabiana",
          "medications": "",
          "allergies": "Corante",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "golf-6",
          "name": "José Mauro Carpes de Oliveira",
          "age": "9 anos",
          "paid": true,
          "responsible": "Lorena Carpes De Oliveira",
          "phone": "WhatsApp: 67996107677 | Emergência: 67 99981-8900",
          "authorizedPickup": "Fabiana de Oliveira 67 99818292",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "golf-7",
          "name": "João Amando de Oliveira Neto",
          "age": "11 anos",
          "paid": true,
          "responsible": "Lorena Carpes De Oliveira",
          "phone": "WhatsApp: 67996107677 | Emergência: 67999818900",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "golf-8",
          "name": "João Coutinho Rezende",
          "age": "4 anos",
          "paid": true,
          "responsible": "letania coutinho",
          "phone": "WhatsApp: 67 98416-6000 | Emergência: 67984178888",
          "authorizedPickup": "Letania coutinho 067-984166000",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "golf-9",
          "name": "Lucas Oliveira Braga de souza",
          "age": "11 anos",
          "paid": true,
          "responsible": "Lara Regina Cerantola de Oliveira",
          "phone": "WhatsApp: 67981248241 | Emergência: 6798658241",
          "authorizedPickup": "67981248241",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "golf-10",
          "name": "Maria Clara Novais",
          "age": "2 anos",
          "paid": true,
          "responsible": "Juliane Novais (mamãe)",
          "phone": "WhatsApp: 67 996366110 | Emergência: 67996103052 Noemi - baba que vai acompanhar",
          "authorizedPickup": "Noemi (baba) 67 996103052",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "golf-11",
          "name": "Maria Luiza",
          "age": "10 anos",
          "paid": true,
          "responsible": "Fabiana Corrêa de Oliveira",
          "phone": "WhatsApp: 67999818292 | Emergência: Pai 67 99229.9000",
          "authorizedPickup": "67999818292 Fabiana",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "golf-12",
          "name": "Mateus Oliveira Braga de Souza",
          "age": "3 anos",
          "paid": true,
          "responsible": "Lara Regina Cerantola de Oliveira",
          "phone": "WhatsApp: 67981248241 | Emergência: 6799865-8241",
          "authorizedPickup": "67 981248241",
          "medications": "",
          "allergies": "não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo"
        },
        {
          "id": "golf-13",
          "name": "Maysa Karmouche",
          "age": "6 anos",
          "paid": true,
          "responsible": "Maria Karmouche",
          "phone": "WhatsApp: 67996022804 | Emergência: 6799822838",
          "authorizedPickup": "Maria Karmouche 67996022804",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "golf-14",
          "name": "Miguel Tuluche Dal Magro",
          "age": "8 anos",
          "paid": true,
          "responsible": "Liva Helena Ferreira Tuluche Dal Magro",
          "phone": "WhatsApp: 6799855881 | Emergência: (67) 98447-4233",
          "authorizedPickup": "Fabricia Ferreira Tuluche - (67) 98447-4233",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "golf-15",
          "name": "Pedro Henrique Siravegna da Silva",
          "age": "6 anos",
          "paid": true,
          "responsible": "Aline N Siravegna",
          "phone": "WhatsApp: 67 98145-2688 | Emergência: 67984161314",
          "authorizedPickup": "67984161314",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Sempre participa"
        },
        {
          "id": "golf-16",
          "name": "Tião serafim melo dos Santos",
          "age": "3 anos",
          "paid": true,
          "responsible": "Marcella Andrade de melo santos",
          "phone": "WhatsApp: 67999544447 | Emergência: 67992299001",
          "authorizedPickup": "Sandra Thomaz",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "golf-17",
          "name": "Vida Flores Fernandes",
          "age": "3 anos",
          "paid": true,
          "responsible": "Jussara Fernandes",
          "phone": "WhatsApp: 67999830706 | Emergência: 67998727272",
          "authorizedPickup": "Jussara Fernandes",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 1 — 30/11 a 04/12, Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        }
      ],
      "attendance": {},
      "parentNotes": []
    },
    {
      "id": "damha-3",
      "name": "Damha 3 (14 a 18/12)",
      "dates": "14 a 18 de dezembro",
      "hours": "13h30 às 17h30",
      "turmasInfo": "2 turmas: Turma 1 (4 a 6 anos) e Turma 2 (a partir de 7 anos) • 3 anos acompanhada",
      "pricing": "Semana: R$ 180 • Diária: R$ 70",
      "teachers": "Turma A (até 6 anos): Silvia e Amanda | Turma B (7+ anos): Mayara Lima e Bruno",
      "artUrl": "/artes/damha-3-14-18-dez.jpg",
      "familyPassword": "DAMHA326",
      "teacherPassword": "PROFDAMHA326",
      "showChildrenToFamilies": true,
      "workshops": [
        "Escultura com jornal e cola",
        "Pintura das esculturas",
        "Pulseirinhas",
        "Balangandã",
        "Massinha caseira"
      ],
      "schedule": [
        {
          "id": "dia-1",
          "dateLabel": "Dia 1 • Seg 14/12",
          "t1Title": "Futebol de Sabão",
          "t1Desc": "Escorrega, chutes ao gol, corridinhas e diversão com água",
          "t2Title": "Futebol de Sabão",
          "t2Desc": "Desafios, jogos e competição",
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
          "t1Title": "Caça ao Tesouro",
          "t1Desc": "Pistas coloridas, busca de objetos, bandeirinhas e minidesafios",
          "t2Title": "Conquista do Território",
          "t2Desc": "Bandeirinha, queimada e desafios",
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
          "t1Title": "Circuitos e Movimento",
          "t1Desc": "Cones, bambolês, chão é lava, equilíbrio e pequenos obstáculos",
          "t2Title": "Tower of Hell",
          "t2Desc": "Parkour e obstáculos",
          "checklist": [
            "Garrafinha de água",
            "Tênis confortável",
            "Lanche coletivo"
          ],
          "workshop": "Pulseirinhas"
        },
        {
          "id": "dia-4",
          "dateLabel": "Dia 4 • Qui 17/12",
          "t1Title": "Mini Olimpíadas",
          "t1Desc": "Corridas curtas, arremessos, circuito com bola e desafios em equipe",
          "t2Title": "Copa dos Games",
          "t2Desc": "Futebol, vôlei e minitorneios",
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
          "t1Desc": "Dança, estátua, caça às cores e gincanas cooperativas",
          "t2Title": "Brawl Stars",
          "t2Desc": "Nerf aquática e minibrincadeiras com água",
          "checklist": [
            "Troca de roupa e toalha",
            "Chinelo",
            "Protetor solar"
          ],
          "workshop": "Massinha caseira"
        }
      ],
      "notices": [
        {
          "id": "aviso-damha-3-geral",
          "title": "📌 Informações Gerais — Damha 3 (14 a 18/12)",
          "message": "Todos os dias: enviar garrafinha de água identificada, lanche coletivo para compartilhar e protetor solar já aplicado antes de sair de casa. Crianças de 3 anos participam acompanhadas de um responsável.",
          "createdAt": "2026-12-13T22:25:00.000Z"
        },
        {
          "id": "aviso-damha-3-dia-1",
          "title": "🎒 Dia 1 • Seg 14/12 — O que trazer",
          "message": "Hoje tem Futebol de Sabão! Enviar roupa de banho ou que possa molhar, toalha, chinelo, troca de roupa seca e protetor solar.",
          "createdAt": "2026-12-13T22:25:00.000Z"
        },
        {
          "id": "aviso-damha-3-dia-2",
          "title": "🎒 Dia 2 • Ter 15/12 — O que trazer",
          "message": "Hoje tem Caça ao Tesouro / Conquista do Território! Enviar tênis confortável, boné ou viseira, protetor solar e garrafinha de água identificada.",
          "createdAt": "2026-12-13T22:25:00.000Z"
        },
        {
          "id": "aviso-damha-3-dia-3",
          "title": "🎒 Dia 3 • Qua 16/12 — O que trazer",
          "message": "Hoje tem Circuitos e Movimento / Tower of Hell! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche coletivo.",
          "createdAt": "2026-12-13T22:25:00.000Z"
        },
        {
          "id": "aviso-damha-3-dia-4",
          "title": "🎒 Dia 4 • Qui 17/12 — O que trazer",
          "message": "Hoje tem Mini Olimpíadas / Copa dos Games! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche coletivo.",
          "createdAt": "2026-12-13T22:25:00.000Z"
        },
        {
          "id": "aviso-damha-3-dia-5",
          "title": "🎒 Dia 5 • Sex 18/12 — O que trazer",
          "message": "Hoje tem Festival das Brincadeiras / Brawl Stars! Enviar roupa que possa molhar, toalha, chinelo, troca de roupa seca e protetor solar.",
          "createdAt": "2026-12-13T22:25:00.000Z"
        }
      ],
      "children": [
        {
          "id": "damha3-1",
          "name": "Alice De Carli",
          "age": "8 anos",
          "paid": true,
          "responsible": "Melina Theobald",
          "phone": "WhatsApp: 67981544040 | Emergência: (67)981236797 pai",
          "authorizedPickup": "Pai (67)981236786 / Mãe (67)981544040 / irmã ( Valentina)",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo"
        },
        {
          "id": "damha3-2",
          "name": "Antonella Blema Cassanelli",
          "age": "7 anos",
          "paid": false,
          "responsible": "Franciele Blema Cassanelli",
          "phone": "WhatsApp: 67998061819 | Emergência: Jorge Cassanelli",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Conversando"
        },
        {
          "id": "damha3-3",
          "name": "Antonia Mattiello",
          "age": "7 anos",
          "paid": false,
          "responsible": "Maria Antônia Brito",
          "phone": "WhatsApp: 67992855596 | Emergência: 67992855596",
          "authorizedPickup": "Isabella moraes 67992855596",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Não"
        },
        {
          "id": "damha3-4",
          "name": "Benjamin cordeiro ayoub",
          "age": "9 anos",
          "paid": false,
          "responsible": "Fernanda sella cordeiro",
          "phone": "WhatsApp: 67981807162 | Emergência: 67996673932",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nao",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "damha3-5",
          "name": "Felipe Ferreira Sperb Wanderley",
          "age": "8 anos",
          "paid": true,
          "responsible": "Larissa Refatti Ferreira Wanderley",
          "phone": "WhatsApp: 67 99985-5745 | Emergência: Pedro (pai) - (67) 98409-4302",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "damha3-6",
          "name": "Gabriela Helena Asato Penteado",
          "age": "7 anos",
          "paid": true,
          "responsible": "Claudia Asato da Silva Penteado",
          "phone": "WhatsApp: 67 99202-2232 | Emergência: Carlos Alberto 67 99202.2232",
          "authorizedPickup": "Claudia 67 99202-2232 e Carlos Alberto 67999629727",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Gosta de oficinas e brincadeiras com água"
        },
        {
          "id": "damha3-7",
          "name": "Gael Piovesan Farias",
          "age": "8 anos",
          "paid": true,
          "responsible": "Claudia Caroline Piovesan Farias",
          "phone": "WhatsApp: (67)99286-4902 | Emergência: Alexandre (67)99292-4878",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma.",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo"
        },
        {
          "id": "damha3-8",
          "name": "Giovanna V Oliveira",
          "age": "7 anos",
          "paid": true,
          "responsible": "Bruna Vicari",
          "phone": "WhatsApp: 67981225550 | Emergência: Bruna 67981225550",
          "authorizedPickup": "Andréia. Bruna. André. Mari. 981225550",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Que a professora no início fique perto. Pra ela se soltar."
        },
        {
          "id": "damha3-9",
          "name": "Jade Dias",
          "age": "11 anos",
          "paid": true,
          "responsible": "Lilian Cristina Veraldi",
          "phone": "WhatsApp: 67 99668 2066",
          "authorizedPickup": "Lilian Veraldi Vanessa Lefevre Oscar veraldi",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "damha3-10",
          "name": "Joaquim cordeiro ayoub",
          "age": "9 anos",
          "paid": false,
          "responsible": "Fernanda sella cordeiro",
          "phone": "WhatsApp: 67981807162 | Emergência: 67996673932",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nao",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "damha3-11",
          "name": "Laura Fernandes Garcia",
          "age": "5 anos",
          "paid": true,
          "responsible": "Luciana Vidal Fernandes Garcia",
          "phone": "WhatsApp: 6799620-8676 | Emergência: 67996999296",
          "authorizedPickup": "Luciana Vidal Fernandes Garcia 6799620-8676",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Podem chama la"
        },
        {
          "id": "damha3-12",
          "name": "Laís Zucchi Nimer",
          "age": "5 anos",
          "paid": true,
          "responsible": "Valine Del Matto Zucchi Nimer",
          "phone": "WhatsApp: 67984061193 | Emergência: 67984187773- pai Fabio",
          "authorizedPickup": "VALINE Zucchi Nimer Sandra Freitas Daniele Monteiro",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Laís é uma criança tranquila e obediente"
        },
        {
          "id": "damha3-13",
          "name": "Lila Senarezi Carbone",
          "age": "5 anos",
          "paid": true,
          "responsible": "Flávia Portela Senarezi",
          "phone": "WhatsApp: (67) 981160006 | Emergência: Erick (67) 98402-7069",
          "authorizedPickup": "Flávia Portela Senarezi 67 98116-0006, Erick Capeleti Carbone (67) 98402-7069",
          "medications": "",
          "allergies": "Não.",
          "restrictions": "",
          "notes": "Participação: Diária — 14/12/2026 • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "damha3-14",
          "name": "Lucas Mesquita",
          "age": "8 anos",
          "paid": true,
          "responsible": "Keila Mesquita",
          "phone": "WhatsApp: 67992003357 | Emergência: 67984035420",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "damha3-15",
          "name": "Lucca veraldi",
          "age": "9 anos",
          "paid": true,
          "responsible": "Caroline Veraldi",
          "phone": "WhatsApp: 67999759001 | Emergência: 6799601200",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ele interagi facilmente"
        },
        {
          "id": "damha3-16",
          "name": "Luísa Kohatsu",
          "age": "9 anos",
          "paid": true,
          "responsible": "Denise Kohatsu",
          "phone": "WhatsApp: 67991328629 | Emergência: 67992579983",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "damha3-17",
          "name": "Luísa Mesquita",
          "age": "11 anos",
          "paid": true,
          "responsible": "Keila Mesquita",
          "phone": "WhatsApp: 67992003357 | Emergência: 67984035420",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "damha3-18",
          "name": "Maria Antônia Menezes Ferro",
          "age": "8 anos",
          "paid": true,
          "responsible": "Andressa Menezes Pereira",
          "phone": "WhatsApp: 67996221102 | Emergência: 67999141103",
          "authorizedPickup": "Izabel Nascimento (67) 99348-0167",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "damha3-19",
          "name": "Maria Clara Iunes Monteiro",
          "age": "5 anos",
          "paid": true,
          "responsible": "Daniele Iunes Monteiro",
          "phone": "WhatsApp: 67999844228 | Emergência: Valine 67984061193",
          "authorizedPickup": "Daniele 67999844228, Valine 67984061193, Mariana 67992925353",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "damha3-20",
          "name": "Maria Sofia Coppolla",
          "age": "5 anos",
          "paid": true,
          "responsible": "Mariana Coppolla",
          "phone": "WhatsApp: 67992925353 | Emergência: (67)98111-1188 (pai) Maurício",
          "authorizedPickup": "Maria de Miranda, Mariana Coppolla, Maurício Oliveira",
          "medications": "",
          "allergies": "Nao",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "damha3-21",
          "name": "Maria Vitória Menezes Ferro",
          "age": "5 anos",
          "paid": true,
          "responsible": "Andressa Menezes",
          "phone": "WhatsApp: 67 996221102 | Emergência: 6799914-1003",
          "authorizedPickup": "Izabel Nascimento 67 99348-0167",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "damha3-22",
          "name": "Martim Senarezi Carbone",
          "age": "8 anos",
          "paid": true,
          "responsible": "Flávia Portela Senarezi",
          "phone": "WhatsApp: 67 981160006 | Emergência: Erick 67 98402-7069",
          "authorizedPickup": "Flávia Portela Senarezi 67 98116-0006, Erick Capeleti Carbobe 67 98402-7069",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Diária — 14/12/2026 • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "damha3-23",
          "name": "Melissa Lefevre Veraldi",
          "age": "9 anos",
          "paid": true,
          "responsible": "Vanessa Lefevre",
          "phone": "WhatsApp: 6798112-0600 | Emergência: 67 9947-1001",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 2 — 07/12 a 11/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ela se interna se chamar"
        },
        {
          "id": "damha3-24",
          "name": "Melissa Toyokawa Monteiro Tavares",
          "age": "5 anos",
          "paid": true,
          "responsible": "Thaiane Toyokawa Monteiro Tavares",
          "phone": "WhatsApp: (18) 981514717 | Emergência: Marcos Tavares 18 996892526",
          "authorizedPickup": "Aline 67 99349-8766, Maria 67 99215-8497, Mamae Thaiane 18 98151-4717, Papai Marcos 18 99689-2526, Gisele 67 9116-6895",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "damha3-25",
          "name": "Paola Rocha",
          "age": "9 anos",
          "paid": true,
          "responsible": "Débora Mendes Aguirre Rocha",
          "phone": "WhatsApp: 67996323066 | Emergência: Deiwides 67 999828713",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "damha3-26",
          "name": "Pedro Lelis Guedes",
          "age": "8 anos",
          "paid": true,
          "responsible": "Claudia Lelis Guedes",
          "phone": "WhatsApp: 67-99271-0545 | Emergência: 67-99282-0545",
          "authorizedPickup": "Bianca Rafaela - 67-98162-0104",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Pedro AMAAAA futebol…mas mostrei programação e ele ficou animado….pq geralmente ele não quer participar das recreações do condomínio."
        },
        {
          "id": "damha3-27",
          "name": "Pedro Miguel Passos",
          "age": "11 anos",
          "paid": true,
          "responsible": "Michele Cristina Rodrigues",
          "phone": "WhatsApp: 67992740887 | Emergência: 67992710545",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ele e bem participativo"
        },
        {
          "id": "damha3-28",
          "name": "Rafaela Guedes",
          "age": "6 anos",
          "paid": true,
          "responsible": "Claudia Guedes",
          "phone": "WhatsApp: 67-99271-0545 | Emergência: 67-99282-0545. Eduardo Guedes (pai)",
          "authorizedPickup": "Bianca e Moisés (tios) - 67- 98162-0104",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo • Apoio/Obs: A princípio Rafa só precisa de uma ajuda de uma adulto para começar a ficar a vontade com as outras crianças."
        },
        {
          "id": "damha3-29",
          "name": "Rafaella Alvarenga",
          "age": "4 anos",
          "paid": true,
          "responsible": "Izabella Alvarenga",
          "phone": "WhatsApp: 67 9 96864512 | Emergência: Henrique 68 9 98385112 Pai",
          "authorizedPickup": "Henrique 67 9 98385112 Pai",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Será a primeira vez dela na colônia."
        },
        {
          "id": "damha3-30",
          "name": "Sabrina Carmo",
          "age": "11 anos",
          "paid": true,
          "responsible": "Lilian de Campos Carmo",
          "phone": "WhatsApp: 67999968494 | Emergência: 67999537294",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nao",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "damha3-31",
          "name": "Vinícius Alvarenga",
          "age": "6 anos",
          "paid": true,
          "responsible": "Izabella Alvarenga",
          "phone": "WhatsApp: 67996864512 | Emergência: Henrique 67 9 98385112 (Pai)",
          "authorizedPickup": "Henrique 67 9 98385112 Pai",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ele gosta de tudo, não tem problema em participar."
        }
      ],
      "attendance": {},
      "parentNotes": []
    },
    {
      "id": "villas-damha",
      "name": "Villas Damha (14 a 18/12)",
      "dates": "14 a 18 de dezembro",
      "hours": "13h30 às 17h30",
      "turmasInfo": "2 turmas: Turma 1 (4, 5 e 6 anos) e Turma 2 (a partir de 7 anos) • 3 anos acompanhada",
      "pricing": "Semana: R$ 180 • 2 irmãos: R$ 320",
      "teachers": "Turma A (até 6 anos): Tia Lais e Adrielli | Turma B (7+ anos): Vitoria, Rhaira e Flavia",
      "artUrl": "/artes/villas-damha-14-18-dez.jpg",
      "familyPassword": "VILLAS26",
      "teacherPassword": "PROFVILLAS26",
      "showChildrenToFamilies": true,
      "workshops": [
        "Escultura com jornal e cola",
        "Pintura da escultura",
        "Balangandã",
        "Pulseirinha",
        "Massinha caseira"
      ],
      "schedule": [
        {
          "id": "dia-1",
          "dateLabel": "Dia 1 • Seg 14/12",
          "t1Title": "Tower of Hell",
          "t1Desc": "Parkour, obstáculos e chão é lava",
          "t2Title": "Tower of Hell",
          "t2Desc": "Parkour, obstáculos e chão é lava",
          "checklist": [
            "Garrafinha de água identificada",
            "Tênis confortável",
            "Lanche individual"
          ],
          "workshop": "Escultura com jornal e cola"
        },
        {
          "id": "dia-2",
          "dateLabel": "Dia 2 • Ter 15/12",
          "t1Title": "Conquista do Território",
          "t1Desc": "Caça ao tesouro, bandeirinha e queimada",
          "t2Title": "Conquista do Território",
          "t2Desc": "Caça ao tesouro, bandeirinha e queimada",
          "checklist": [
            "Garrafinha de água identificada",
            "Protetor solar",
            "Boné",
            "Lanche individual"
          ],
          "workshop": "Pintura da escultura"
        },
        {
          "id": "dia-3",
          "dateLabel": "Dia 3 • Qua 16/12",
          "t1Title": "Stumble Guys",
          "t1Desc": "Futebol de sabão, sol e diversão",
          "t2Title": "Stumble Guys",
          "t2Desc": "Futebol de sabão, sol e diversão",
          "checklist": [
            "Roupa de banho / troca extra",
            "Toalha",
            "Chinelo",
            "Protetor solar",
            "Lanche individual"
          ],
          "workshop": "Balangandã"
        },
        {
          "id": "dia-4",
          "dateLabel": "Dia 4 • Qui 17/12",
          "t1Title": "Copa dos Games",
          "t1Desc": "Futebol e vôlei",
          "t2Title": "Copa dos Games",
          "t2Desc": "Futebol e vôlei",
          "checklist": [
            "Tênis fechado",
            "Garrafinha de água identificada",
            "Lanche individual"
          ],
          "workshop": "Pulseirinha"
        },
        {
          "id": "dia-5",
          "dateLabel": "Dia 5 • Sex 18/12",
          "t1Title": "Brawl Stars",
          "t1Desc": "Nerf aquática e mini brincadeiras com água",
          "t2Title": "Brawl Stars",
          "t2Desc": "Nerf aquática e mini brincadeiras com água",
          "checklist": [
            "Roupa que possa molhar",
            "Toalha e troca de roupa",
            "Chinelo",
            "Protetor solar",
            "Lanche individual"
          ],
          "workshop": "Massinha caseira"
        }
      ],
      "notices": [
        {
          "id": "aviso-villas-damha-geral",
          "title": "📌 Informações Gerais — Villas Damha (14 a 18/12)",
          "message": "Todos os dias: enviar garrafinha de água identificada, lanche individual e protetor solar já aplicado antes de sair de casa. Crianças de 3 anos participam acompanhadas de um responsável.",
          "createdAt": "2026-12-13T23:15:00.000Z"
        },
        {
          "id": "aviso-villas-damha-dia-1",
          "title": "🎒 Dia 1 • Seg 14/12 — O que trazer",
          "message": "Hoje tem Tower of Hell! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche individual.",
          "createdAt": "2026-12-13T23:15:00.000Z"
        },
        {
          "id": "aviso-villas-damha-dia-2",
          "title": "🎒 Dia 2 • Ter 15/12 — O que trazer",
          "message": "Hoje tem Conquista do Território! Enviar tênis confortável, boné ou viseira, protetor solar, garrafinha de água identificada e lanche individual.",
          "createdAt": "2026-12-13T23:15:00.000Z"
        },
        {
          "id": "aviso-villas-damha-dia-3",
          "title": "🎒 Dia 3 • Qua 16/12 — O que trazer",
          "message": "Hoje tem Stumble Guys (Futebol de Sabão)! Enviar roupa de banho ou que possa molhar, toalha, chinelo, troca de roupa seca, protetor solar e lanche individual.",
          "createdAt": "2026-12-13T23:15:00.000Z"
        },
        {
          "id": "aviso-villas-damha-dia-4",
          "title": "🎒 Dia 4 • Qui 17/12 — O que trazer",
          "message": "Hoje tem Copa dos Games! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche individual.",
          "createdAt": "2026-12-13T23:15:00.000Z"
        },
        {
          "id": "aviso-villas-damha-dia-5",
          "title": "🎒 Dia 5 • Sex 18/12 — O que trazer",
          "message": "Hoje tem Brawl Stars! Enviar roupa que possa molhar, toalha, chinelo, troca de roupa seca, protetor solar e lanche individual.",
          "createdAt": "2026-12-13T23:15:00.000Z"
        }
      ],
      "children": [
        {
          "id": "villas-1",
          "name": "Alice Vicente Soares Brustolin",
          "age": "7 anos",
          "paid": true,
          "responsible": "Gustavo Antonio Brustolin",
          "phone": "WhatsApp: 67981821111 | Emergência: Larissa 67981574747",
          "authorizedPickup": "Larissa Erani Buzzo 67981574747",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo"
        },
        {
          "id": "villas-2",
          "name": "Aline Hinata Mascarenhas Yamada",
          "age": "3 anos",
          "paid": true,
          "responsible": "Mariana Lima Mascarenhas Moreira",
          "phone": "WhatsApp: (67)999827989 | Emergência: Renato Hideki Yamada (16)997797241",
          "authorizedPickup": "Mariana Lima Mascarenhas Moreira (67)999827989, Renato Hideki Yamada (16)997797241, Luís Henrique Mascarenhas Moreira (67)999817430",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Eu, o pai ou o avô estaremos presentes, pois ela tem 3 anos, então qualquer coisa conversamos com ela."
        },
        {
          "id": "villas-3",
          "name": "Amelie Viegas Meira",
          "age": "11 anos",
          "paid": true,
          "responsible": "Gustavo Ervaldo Cavalheiro Meira",
          "phone": "WhatsApp: 67992033200 | Emergência: Janiara 67992271354",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "villas-4",
          "name": "Anna Luísa Coimbra Foizer",
          "age": "7 anos",
          "paid": true,
          "responsible": "Isadora Coimbra Foizer",
          "phone": "WhatsApp: 67999851030 | Emergência: 67996676161 - Guilherme (Pai) / 67 99186-5923 Diana (Babá)",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Tranquila"
        },
        {
          "id": "villas-5",
          "name": "Ariel Rigo de Castro",
          "age": "5 anos",
          "paid": true,
          "responsible": "Alice Rigo",
          "phone": "WhatsApp: (22)999748928 | Emergência: (22)999395217",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ela sempre participa"
        },
        {
          "id": "villas-6",
          "name": "Betina Carneiro Chociai",
          "age": "3 anos",
          "paid": true,
          "responsible": "Vanessa Carneiro Chociai",
          "phone": "WhatsApp: 67981135256 | Emergência: 67999723101",
          "authorizedPickup": "67999723101 Ricardo ou Vanessa (pais)",
          "medications": "",
          "allergies": "Nenhuma.",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo • Apoio/Obs: Interatividade e confiança."
        },
        {
          "id": "villas-7",
          "name": "Betina Menezes dias Maciel",
          "age": "8 anos",
          "paid": true,
          "responsible": "Jaquelyne Menezes dias Maciel",
          "phone": "WhatsApp: 67992333944 | Emergência: 67992333944",
          "authorizedPickup": "Izarina Lina de Menezes dias (67-992041628)",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ok"
        },
        {
          "id": "villas-8",
          "name": "Davi Poiato Vieira",
          "age": "9 anos",
          "paid": true,
          "responsible": "Michelle Christine Ferreira",
          "phone": "WhatsApp: 67999559292 | Emergência: 67992999292",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "villas-9",
          "name": "Denis Henrique Roza Martins",
          "age": "11 anos",
          "paid": true,
          "responsible": "Ana Larissa Fernandes Roza",
          "phone": "WhatsApp: 6798429 0536 | Emergência: 67 99601 2108",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Naturalmente"
        },
        {
          "id": "villas-10",
          "name": "Eduardo Bogdanovicz Pereira de Figueiredo",
          "age": "7 anos",
          "paid": true,
          "responsible": "Carla Bogdanovicz",
          "phone": "WhatsApp: 67999954789 | Emergência: 67981134651",
          "authorizedPickup": "Carla 67999954789 daniel 981134651 maristella 999491044",
          "medications": "",
          "allergies": "Nao",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Conversar, chamar"
        },
        {
          "id": "villas-11",
          "name": "Enrico Perezin Hentschke",
          "age": "5 anos",
          "paid": true,
          "responsible": "Catharina Passos Perezin Hentschke",
          "phone": "WhatsApp: 67 981616006 | Emergência: Lorenzo 67999628221",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Os amigos dele são mais velhos, e pelo corte de idade ele ficará separado. Ele precisa de um adulto que se conecte com ele e ele sinta confiança, depois disso ele vai numa boa."
        },
        {
          "id": "villas-12",
          "name": "Fernanda Nogueira Valeriano",
          "age": "8 anos",
          "paid": true,
          "responsible": "Fabiana Oliveira Nogueira Valeriano",
          "phone": "WhatsApp: 67981537700 | Emergência: Luis Fernando - 67 999500180",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: A Fernanda se beneficia de um ambiente acolhedor, com incentivo à interação com outras crianças e orientações claras sobre as brincadeiras. É importante respeitar seu tempo de adaptação, incentivando sua participação de forma natural, sem pressioná-la."
        },
        {
          "id": "villas-13",
          "name": "Francisco Coelho Oliveira Lopes",
          "age": "10 anos",
          "paid": true,
          "responsible": "Paula Coelho Oliveira Lopes",
          "phone": "WhatsApp: 67999123847 | Emergência: 67992638484",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "villas-14",
          "name": "Gabriel Pohl Mendonça",
          "age": "11 anos",
          "paid": true,
          "responsible": "Ingridy Julie Pohl Mendonça",
          "phone": "WhatsApp: 67 996139780 | Emergência: 67996756753",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "villas-15",
          "name": "Gustavo Ramos Rodriguez",
          "age": "10 anos",
          "paid": true,
          "responsible": "Izaura Lisboa Ramos",
          "phone": "WhatsApp: 67981119415 | Emergência: Alexandre 67 999107188",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Picada de inseto",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Pessoa atenciosa"
        },
        {
          "id": "villas-16",
          "name": "Heitor Drysdale Canato",
          "age": "8 anos",
          "paid": true,
          "responsible": "Francesca Drysdale",
          "phone": "WhatsApp: 67996156900 | Emergência: 67996066900",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nao",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "villas-17",
          "name": "Helena Drysdale Canato",
          "age": "11 anos",
          "paid": true,
          "responsible": "Francesca Drysdale",
          "phone": "WhatsApp: 67996156900 | Emergência: 67996066900",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nao",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "villas-18",
          "name": "Heloísa Rodrigues Bernal",
          "age": "12 anos",
          "paid": true,
          "responsible": "Datiene Rodrigues Bernal",
          "phone": "WhatsApp: 67 99264-2967 | Emergência: 67 99277 5434 Patrick pai",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "villas-19",
          "name": "Henrique nunes velloso vilela",
          "age": "7 anos",
          "paid": true,
          "responsible": "Maria claudia",
          "phone": "WhatsApp: 67 99844 1577 | Emergência: 67999837434",
          "authorizedPickup": "Pai ou mae",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Acolher"
        },
        {
          "id": "villas-20",
          "name": "Isabela Araújo Escrivano",
          "age": "12 anos",
          "paid": true,
          "responsible": "Juliana Alves Porfirio",
          "phone": "WhatsApp: 67992837887 | Emergência: Daniel (pai) 67 9 9299-2083",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "villas-21",
          "name": "José Eduardo de Carvalho Moreira Wagner",
          "age": "8 anos",
          "paid": true,
          "responsible": "Pammela Suellen de Carvalho Moreira",
          "phone": "WhatsApp: 67993010330 | Emergência: Pai Éder 67 9 9222 4848",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Tratando conflitos no particular sem expo-lo na frente dos outros"
        },
        {
          "id": "villas-22",
          "name": "José Henrique da Silva Andrade",
          "age": "6 anos",
          "paid": true,
          "responsible": "Daiane Cristina da Silva Andrade",
          "phone": "WhatsApp: (67)996057461 | Emergência: Lúcio (67)998108274",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "villas-23",
          "name": "João Bernardo Bertola Pimentel",
          "age": "4 anos",
          "paid": true,
          "responsible": "Daniele Rodrigues Bertola",
          "phone": "WhatsApp: 67981264545 | Emergência: 67981130300",
          "authorizedPickup": "Dona Jô ou Elson",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ele gosta de ajudar os prof. E fantasia muito."
        },
        {
          "id": "villas-24",
          "name": "João Bernardo de Carvalho Moreira Wagner",
          "age": "10 anos",
          "paid": true,
          "responsible": "Ederson Joacir Wagner",
          "phone": "WhatsApp: 67992224848 | Emergência: 67 993010330 mãe Pammela",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Chamar sua atenção no particular, evitar expor na frente de todos mundo"
        },
        {
          "id": "villas-25",
          "name": "João Guilherme Coimbra Foizer",
          "age": "4 anos",
          "paid": true,
          "responsible": "Isadora Coimbra Foizer",
          "phone": "WhatsApp: 67999851030 | Emergência: 67996676161 - Guilherme (Pai) / 67 99186-5923 Diana (Babá)",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Se estiver chato, ligar para a Babá"
        },
        {
          "id": "villas-26",
          "name": "João Gustavo Roza Martins",
          "age": "8 anos",
          "paid": true,
          "responsible": "Ana Larissa fernandes Roza",
          "phone": "WhatsApp: 67 98429 0536 | Emergência: 67 99601 2108",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Gosta de auxiliar"
        },
        {
          "id": "villas-27",
          "name": "João Miguel da Silva Andrade",
          "age": "6 anos",
          "paid": true,
          "responsible": "Daiane Cristina da Silva Andrade",
          "phone": "WhatsApp: (67)996057461 | Emergência: Lúcio (67)998108274",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "villas-28",
          "name": "Laura Ramos Engel",
          "age": "5 anos",
          "paid": true,
          "responsible": "Ana Carolina Ramos de Almeida",
          "phone": "WhatsApp: 67999844794 | Emergência: Lucas (67)999065686",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo • Apoio/Obs: Ter amigos conhecidos proximo"
        },
        {
          "id": "villas-29",
          "name": "Lorenzo Massuda de Oliveira",
          "age": "8 anos",
          "paid": true,
          "responsible": "Cássius Tamashiro de oliveira",
          "phone": "WhatsApp: 67999857997 | Emergência: 67999633440 Lidiane (mãe)",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ele entrosa facilmente"
        },
        {
          "id": "villas-30",
          "name": "Lucas Correia Caminha",
          "age": "7 anos",
          "paid": true,
          "responsible": "Luciana Junqueira Tavares Correia Caminha",
          "phone": "WhatsApp: 67981274900 | Emergência: Fabio (pai) 6799973786",
          "authorizedPickup": "Luciana 67981274900",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo • Apoio/Obs: Não"
        },
        {
          "id": "villas-31",
          "name": "Lucas Reis Pereira",
          "age": "8 anos",
          "paid": true,
          "responsible": "Monique Reis Pereira",
          "phone": "WhatsApp: 47992711292 | Emergência: 47991911863",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo • Apoio/Obs: Conversa e alegria"
        },
        {
          "id": "villas-32",
          "name": "Lucas Silva Souza Francischetto",
          "age": "8 anos",
          "paid": true,
          "responsible": "Karla Gabrielle Silva Souza Francischetto",
          "phone": "WhatsApp: (21)972299886 | Emergência: (27)99718-1944 (contato do Pai - Cezar)",
          "authorizedPickup": "Cezar Francischetto Quitiba (27)99718-1944",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ele conhece uma amiguinha que vai participar também, Fernanda da casa 58"
        },
        {
          "id": "villas-33",
          "name": "Maria Fernanda Bueno Smaniotto",
          "age": "11 anos",
          "paid": true,
          "responsible": "Fernanda Oliveira Bueno",
          "phone": "WhatsApp: 67999063102 | Emergência: 67991399639 José Carlos Pai",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "villas-34",
          "name": "Maria Helena da Silva Andrade",
          "age": "8 anos",
          "paid": true,
          "responsible": "Daiane Cristina da Silva Andrade",
          "phone": "WhatsApp: (67) 996057461 | Emergência: Lúcio (67)998108274",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "villas-35",
          "name": "Maria Luiza Perezin Hentschke",
          "age": "8 anos",
          "paid": true,
          "responsible": "Catharina Passos Perezin Hentschke",
          "phone": "WhatsApp: 67 981616006 | Emergência: Lorenzo 67 999628221",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Alergia a pimentão",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Malu precisa de um apoio de uma adulta ali incentivando no início, depois vai numa boa."
        },
        {
          "id": "villas-36",
          "name": "Melina nunes velloso vilela",
          "age": "10 anos",
          "paid": true,
          "responsible": "Maria claudia",
          "phone": "WhatsApp: 67 99844 1577 | Emergência: 67999837434",
          "authorizedPickup": "Pai ou mae",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Acolher"
        },
        {
          "id": "villas-37",
          "name": "Miguel Macedo de Rezende",
          "age": "8 anos",
          "paid": true,
          "responsible": "Miss Lenne Tresl Macedo de Rezende",
          "phone": "WhatsApp: 67996859315 | Emergência: 67999856670",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Apoio/Obs: Só chamar que ele vai"
        },
        {
          "id": "villas-38",
          "name": "Pedro Henrique Weis Rosa",
          "age": "8 anos",
          "paid": true,
          "responsible": "Claudia Weis Cintra Rosa",
          "phone": "WhatsApp: 67996157897 | Emergência: 67 999818238",
          "authorizedPickup": "Claudia, Ricardo, Teresinha.",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Não tem necessidade"
        },
        {
          "id": "villas-39",
          "name": "Pedro José Soares Brigatto",
          "age": "8 anos",
          "paid": true,
          "responsible": "Manuella Maria Soares Brigatto",
          "phone": "WhatsApp: 19997621112 | Emergência: Luis Felipe (pai) 19999099134",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nao",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 2 — 07/12 a 11/12, Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "villas-40",
          "name": "Rafael Cardoso",
          "age": "9 anos",
          "paid": true,
          "responsible": "Michelle Christine Ferreira",
          "phone": "WhatsApp: 67999559292 | Emergência: 67992999292",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "villas-41",
          "name": "Rafael Spessatto Clivatti",
          "age": "7 anos",
          "paid": true,
          "responsible": "Camila Spessatto",
          "phone": "WhatsApp: 67996436056 | Emergência: 67992382013",
          "authorizedPickup": "67996436056",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "villas-42",
          "name": "Sofia Sobral Chierici",
          "age": "6 anos",
          "paid": true,
          "responsible": "Carla Sobral da Silva",
          "phone": "WhatsApp: 21988386951 | Emergência: Everton - 67 9640 6449",
          "authorizedPickup": "Carla Sobral da Silva: 21988386951 / Everton Chieirici da Silva: 67 96406449",
          "medications": "",
          "allergies": "nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Na verdade, como a Sofia tem quase 7 anos, se possível, gostaria que a equipe avaliasse as brincadeiras das 2 faixas etárias e a ajudasse a escolher a brincadeira que se enquadre melhor para ela, a cada brincadeira nova. É possível? Muito obrigada!"
        },
        {
          "id": "villas-43",
          "name": "Vicente Menezes dias Maciel",
          "age": "5 anos",
          "paid": true,
          "responsible": "Jaquelyne Menezes dias Maciel",
          "phone": "WhatsApp: 67992333944 | Emergência: Izarina Lina de Menezes (67-992041628)",
          "authorizedPickup": "Izarina Menezes (67-992041628)",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ok"
        }
      ],
      "attendance": {},
      "parentNotes": []
    },
    {
      "id": "acqua-verano",
      "name": "Acqua Verano (14 a 18/12)",
      "dates": "14 a 18 de dezembro",
      "hours": "13h30 às 17h30",
      "turmasInfo": "Turma única – a partir de 4 anos",
      "pricing": "Semana: R$ 180 • Diária: R$ 70",
      "teachers": "Turma A (até 6 anos): Nicoly e Simone | Turma B (7+ anos): Rhayna Vitória e Apolo",
      "artUrl": "/artes/acqua-verao-14-18-dez.jpg",
      "familyPassword": "ACQUA26",
      "teacherPassword": "PROFACQUA26",
      "showChildrenToFamilies": true,
      "workshops": [
        "Escultura com jornal e cola",
        "Pintura das esculturas",
        "Pulseirinhas",
        "Balangandã",
        "Massinha caseira"
      ],
      "schedule": [
        {
          "id": "dia-1",
          "dateLabel": "Dia 1 • Seg 14/12",
          "t1Title": "Tower of Hell",
          "t1Desc": "Parkour e obstáculos",
          "t2Title": "",
          "t2Desc": "",
          "checklist": [
            "Garrafinha de água identificada",
            "Tênis fechado confortável",
            "Lanche coletivo"
          ],
          "workshop": "Escultura com jornal e cola"
        },
        {
          "id": "dia-2",
          "dateLabel": "Dia 2 • Ter 15/12",
          "t1Title": "Futebol de Sabão",
          "t1Desc": "Desafios, jogos e competição",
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
          "dateLabel": "Dia 3 • Qua 16/12",
          "t1Title": "Conquista do Território",
          "t1Desc": "Bandeirinha, queimada e desafios",
          "t2Title": "",
          "t2Desc": "",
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
          "t1Title": "Copa dos Games",
          "t1Desc": "Futebol, vôlei e minitorneios",
          "t2Title": "",
          "t2Desc": "",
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
          "t1Title": "Brawl Stars",
          "t1Desc": "Nerf aquática e minibrincadeiras com água",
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
      "notices": [
        {
          "id": "aviso-acqua-verano-geral",
          "title": "📌 Informações Gerais — Acqua Verano (14 a 18/12)",
          "message": "Turma única (a partir de 4 anos). Todos os dias: enviar garrafinha de água identificada, lanche coletivo para compartilhar e protetor solar já aplicado antes de sair de casa.",
          "createdAt": "2026-12-13T22:25:00.000Z"
        },
        {
          "id": "aviso-acqua-verano-dia-1",
          "title": "🎒 Dia 1 • Seg 14/12 — O que trazer",
          "message": "Hoje tem Tower of Hell! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche coletivo.",
          "createdAt": "2026-12-13T22:25:00.000Z"
        },
        {
          "id": "aviso-acqua-verano-dia-2",
          "title": "🎒 Dia 2 • Ter 15/12 — O que trazer",
          "message": "Hoje tem Futebol de Sabão! Enviar roupa de banho ou que possa molhar, toalha, chinelo, troca de roupa seca e protetor solar.",
          "createdAt": "2026-12-13T22:25:00.000Z"
        },
        {
          "id": "aviso-acqua-verano-dia-3",
          "title": "🎒 Dia 3 • Qua 16/12 — O que trazer",
          "message": "Hoje tem Conquista do Território! Enviar tênis confortável, boné ou viseira, protetor solar e garrafinha de água identificada.",
          "createdAt": "2026-12-13T22:25:00.000Z"
        },
        {
          "id": "aviso-acqua-verano-dia-4",
          "title": "🎒 Dia 4 • Qui 17/12 — O que trazer",
          "message": "Hoje tem Copa dos Games! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche coletivo.",
          "createdAt": "2026-12-13T22:25:00.000Z"
        },
        {
          "id": "aviso-acqua-verano-dia-5",
          "title": "🎒 Dia 5 • Sex 18/12 — O que trazer",
          "message": "Hoje tem Brawl Stars! Enviar roupa que possa molhar, toalha, chinelo, troca de roupa seca e protetor solar.",
          "createdAt": "2026-12-13T22:25:00.000Z"
        }
      ],
      "children": [
        {
          "id": "acqua-1",
          "name": "Alexandre Brandão de Almeida Moreno",
          "age": "11 anos",
          "paid": true,
          "responsible": "Viviane Aparecida Lino de Almeida Moreno",
          "phone": "WhatsApp: 67992674487 | Emergência: 67992279059",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "acqua-2",
          "name": "Alice Duarte",
          "age": "7 anos",
          "paid": true,
          "responsible": "Carol",
          "phone": "WhatsApp: 67992638930 | Emergência: 67992892233",
          "authorizedPickup": "67992638930",
          "medications": "",
          "allergies": "Nao",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "acqua-3",
          "name": "Antonella.Marques Alves",
          "age": "9 anos",
          "paid": true,
          "responsible": "Marta de Fátima Boer",
          "phone": "WhatsApp: 67 981364506 | Emergência: 67 996112504",
          "authorizedPickup": "Marta Boer e Daniela Prado",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Diária — 14/12/2026 • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "acqua-4",
          "name": "Bento Costa Folhes",
          "age": "8 anos",
          "paid": true,
          "responsible": "Camila Figueiredo",
          "phone": "WhatsApp: 67999206578 | Emergência: 67984072120",
          "authorizedPickup": "67999206578",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "acqua-5",
          "name": "Clara Mafra Soler",
          "age": "11 anos",
          "paid": true,
          "responsible": "Alain Nara da Silva",
          "phone": "WhatsApp: 67 982120888 | Emergência: 67 981885522 Bruna",
          "authorizedPickup": "67 982120888 Nara",
          "medications": "",
          "allergies": "Nao",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo"
        },
        {
          "id": "acqua-6",
          "name": "Elisa Hikari São Pedro Watanabe",
          "age": "5 anos",
          "paid": true,
          "responsible": "Karoline São Pedro",
          "phone": "WhatsApp: 71 9 8247-6846 | Emergência: 71 98247-6846",
          "authorizedPickup": "Karoline São Pedro 98247-6846",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "acqua-7",
          "name": "Eva Maria Garcia Ayres",
          "age": "4 anos",
          "paid": true,
          "responsible": "Natassha Pinheiro Garcia Ayres",
          "phone": "WhatsApp: (67)998538963 | Emergência: Frederico - Pai da Eva (67)998680686",
          "authorizedPickup": "Frederico pai ou Natassha mãe",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ela gosta de tudo"
        },
        {
          "id": "acqua-8",
          "name": "Giovana Prado Vargas",
          "age": "6 anos",
          "paid": true,
          "responsible": "Daniela Prado",
          "phone": "WhatsApp: 67 99290-9569 | Emergência: 67 99579369",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Ovo",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "acqua-9",
          "name": "Guilherme Wahl Salinas",
          "age": "6 anos",
          "paid": true,
          "responsible": "Flavia Figueiredo",
          "phone": "WhatsApp: 67 9 9822-7042 | Emergência: 67 9 9103-9701 Fernanda",
          "authorizedPickup": "Flavia Figueiredo 67 99822-7042",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ele participa, e é mto competitivo"
        },
        {
          "id": "acqua-10",
          "name": "Isabela Figueiredo Wahl",
          "age": "4 anos",
          "paid": true,
          "responsible": "Flavia Maria Figueiredo Ferreira",
          "phone": "WhatsApp: 67998227042 | Emergência: Camila 67999206578",
          "authorizedPickup": "Flávia Figueiredo- 67998227042",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "acqua-11",
          "name": "José Barbosa Blans",
          "age": "3 anos",
          "paid": true,
          "responsible": "Rafaeli Cardoso Barbosa",
          "phone": "WhatsApp: (67)98136-4438 | Emergência: (67) 99248-1433 Rosangela (avó)",
          "authorizedPickup": "Raphaela Freitas Pereira (67) 99814-7356 Como ele tem 3 anos ela vai acompanhar as atividades",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ele participa bem"
        },
        {
          "id": "acqua-12",
          "name": "João Henrique de Oliveira Cavassa",
          "age": "4 anos",
          "paid": true,
          "responsible": "Jessica Michelina de Oliveira",
          "phone": "WhatsApp: 67 99224-3595 | Emergência: 67 99213-0455 - Mario Batista Avô",
          "authorizedPickup": "Jessica Michelina de Oliveira 67 99224-3595, Mario Batista de Oliveira 67 99213-0455, Maria Valdineth de Oliveira 67 9227-7685",
          "medications": "",
          "allergies": "Alergia a ibuprofeno",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ele costuma se enturmar fácil e participa bem de tudo, especialmente quando envolve movimento (correr/brincar livre)"
        },
        {
          "id": "acqua-13",
          "name": "Julia Mattos dos Reis",
          "age": "9 anos",
          "paid": true,
          "responsible": "Patricia Mattos Duarte",
          "phone": "WhatsApp: 67981460594 | Emergência: Odair Reis 67981233280",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Intolerância à lactose e alergia de amendoim e castanhas.",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "acqua-14",
          "name": "Laura Prata Gonçalves",
          "age": "5 anos",
          "paid": true,
          "responsible": "Marcelle Prata",
          "phone": "WhatsApp: 67998830752 | Emergência: 679988004404",
          "authorizedPickup": "67998830752",
          "medications": "",
          "allergies": "Não, mas tem diabetes tipo 1",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "acqua-15",
          "name": "Lucas Figueiredo Metz",
          "age": "7 anos",
          "paid": true,
          "responsible": "Camila Figueiredo Ferreira",
          "phone": "WhatsApp: 67999206578 | Emergência: Frederico 67 981090885",
          "authorizedPickup": "Camila Figueiredo Ferreira 67999206578, Frederico Soares Metz 67981090885, Flávia Figueiredo Ferreira 67998227042",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "acqua-16",
          "name": "Lucas Lemos Navarros Filho",
          "age": "8 anos",
          "paid": true,
          "responsible": "Ana Paula Pereira Navarros",
          "phone": "WhatsApp: 67996554011 | Emergência: Camila 67 99920-6578",
          "authorizedPickup": "Camila 67 99920-6578",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Luquinhas é tranquilo. Gosta muito de brincar com os amiguinhos."
        },
        {
          "id": "acqua-17",
          "name": "Maria Eduarda Ferreira Garcia",
          "age": "7 anos",
          "paid": true,
          "responsible": "Aline Ferreira da Silva Santos",
          "phone": "WhatsApp: 67991020295 | Emergência: 67998456312",
          "authorizedPickup": "67991020295",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Apresentar para os colegas"
        },
        {
          "id": "acqua-18",
          "name": "Maria Leite Costa",
          "age": "4 anos",
          "paid": true,
          "responsible": "Nathália Albuquerque Leite Costa",
          "phone": "WhatsApp: (67) 91160248 | Emergência: José Sávio (pai) (61) 982486787",
          "authorizedPickup": "Nathália Albuquerque Leite",
          "medications": "",
          "allergies": "nenhuma",
          "restrictions": "",
          "notes": "Participação: Diária — 16/12/2026 • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Encorajar ela, segurança."
        },
        {
          "id": "acqua-19",
          "name": "Mariana Barbosa Blans",
          "age": "7 anos",
          "paid": true,
          "responsible": "Rafaeli Cardoso Barbosa",
          "phone": "WhatsApp: (67)98136-4438 | Emergência: (67)99248-1433 Rosangela (avó)",
          "authorizedPickup": "Raphaela Freitas Pereira (67) 99814-7356",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ela é uma criança sensível mas ela participa bem"
        },
        {
          "id": "acqua-20",
          "name": "Marina Prado Vargas",
          "age": "9 anos",
          "paid": true,
          "responsible": "Daniela Prado",
          "phone": "WhatsApp: 67992909569 | Emergência: 67 99578369",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Ovo",
          "restrictions": "",
          "notes": "Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        }
      ],
      "attendance": {},
      "parentNotes": []
    },
    {
      "id": "setvillage-2",
      "name": "Setvillage 2 (14 a 18/12)",
      "dates": "14 a 18 de dezembro",
      "hours": "13h30 às 17h30",
      "turmasInfo": "Turma única – a partir de 4 anos",
      "pricing": "Semana: R$ 180 • Diária: R$ 70",
      "teachers": "Brenda e Fhernanda",
      "artUrl": "/artes/setvillage-2-14-18-dez.jpg",
      "familyPassword": "SETVILLAGE26",
      "teacherPassword": "PROFSET26",
      "showChildrenToFamilies": true,
      "workshops": [
        "Escultura com jornal e cola",
        "Pintura das esculturas",
        "Pulseirinhas",
        "Balangandã",
        "Massinha caseira"
      ],
      "schedule": [
        {
          "id": "dia-1",
          "dateLabel": "Dia 1 • Seg 14/12",
          "t1Title": "Copa dos Games",
          "t1Desc": "Futebol, vôlei e minitorneios",
          "t2Title": "",
          "t2Desc": "",
          "checklist": [
            "Tênis fechado",
            "Garrafinha de água",
            "Lanche coletivo"
          ],
          "workshop": "Escultura com jornal e cola"
        },
        {
          "id": "dia-2",
          "dateLabel": "Dia 2 • Ter 15/12",
          "t1Title": "Tower of Hell",
          "t1Desc": "Parkour e obstáculos",
          "t2Title": "",
          "t2Desc": "",
          "checklist": [
            "Garrafinha de água",
            "Tênis confortável",
            "Lanche coletivo"
          ],
          "workshop": "Pintura das esculturas"
        },
        {
          "id": "dia-3",
          "dateLabel": "Dia 3 • Qua 16/12",
          "t1Title": "Conquista do Território",
          "t1Desc": "Bandeirinha, queimada e desafios",
          "t2Title": "",
          "t2Desc": "",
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
          "t1Title": "Futebol de Sabão",
          "t1Desc": "Desafios, jogos e competição",
          "t2Title": "",
          "t2Desc": "",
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
          "t1Title": "Brawl Stars",
          "t1Desc": "Nerf aquática e minibrincadeiras com água",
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
      "notices": [
        {
          "id": "aviso-setvillage-2-geral",
          "title": "📌 Informações Gerais — Setvillage 2 (14 a 18/12)",
          "message": "Turma única (a partir de 4 anos). Todos os dias: enviar garrafinha de água identificada, lanche coletivo para compartilhar e protetor solar já aplicado antes de sair de casa.",
          "createdAt": "2026-12-13T22:25:00.000Z"
        },
        {
          "id": "aviso-setvillage-2-dia-1",
          "title": "🎒 Dia 1 • Seg 14/12 — O que trazer",
          "message": "Hoje tem Copa dos Games! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche coletivo.",
          "createdAt": "2026-12-13T22:25:00.000Z"
        },
        {
          "id": "aviso-setvillage-2-dia-2",
          "title": "🎒 Dia 2 • Ter 15/12 — O que trazer",
          "message": "Hoje tem Tower of Hell! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche coletivo.",
          "createdAt": "2026-12-13T22:25:00.000Z"
        },
        {
          "id": "aviso-setvillage-2-dia-3",
          "title": "🎒 Dia 3 • Qua 16/12 — O que trazer",
          "message": "Hoje tem Conquista do Território! Enviar tênis confortável, boné ou viseira, protetor solar e garrafinha de água identificada.",
          "createdAt": "2026-12-13T22:25:00.000Z"
        },
        {
          "id": "aviso-setvillage-2-dia-4",
          "title": "🎒 Dia 4 • Qui 17/12 — O que trazer",
          "message": "Hoje tem Futebol de Sabão! Enviar roupa de banho ou que possa molhar, toalha, chinelo, troca de roupa seca e protetor solar.",
          "createdAt": "2026-12-13T22:25:00.000Z"
        },
        {
          "id": "aviso-setvillage-2-dia-5",
          "title": "🎒 Dia 5 • Sex 18/12 — O que trazer",
          "message": "Hoje tem Brawl Stars! Enviar roupa que possa molhar, toalha, chinelo, troca de roupa seca e protetor solar.",
          "createdAt": "2026-12-13T22:25:00.000Z"
        }
      ],
      "children": [
        {
          "id": "setv-1",
          "name": "Abdul Police dos Santos El Kadri",
          "age": "8 anos",
          "paid": true,
          "responsible": "Adriana Police dos Santos",
          "phone": "WhatsApp: 67993032020 | Emergência: Nemer (pai) 67 981621817",
          "authorizedPickup": "Hamde (avó) 67 98419-5797 / Adriana (mãe) 99303-2020 / Nemer (pai) 981621817",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Brinca de tudo. Gosta do futebol"
        },
        {
          "id": "setv-2",
          "name": "Ana Júlia Menezes",
          "age": "11 anos",
          "paid": true,
          "responsible": "Alcilei",
          "phone": "WhatsApp: 67996418400 | Emergência: 67999297738",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "setv-3",
          "name": "Antonio Henn",
          "age": "7 anos",
          "paid": true,
          "responsible": "Bruna Henn",
          "phone": "WhatsApp: 67999032500 | Emergência: Cleber 67 998419292",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo • Apoio/Obs: É super sociável"
        },
        {
          "id": "setv-4",
          "name": "Arthur Jusviak Missirian",
          "age": "10 anos",
          "paid": true,
          "responsible": "Danielle Jusviak",
          "phone": "WhatsApp: 41999622759",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "setv-5",
          "name": "Bernardo Henn Neto",
          "age": "10 anos",
          "paid": true,
          "responsible": "Bruna Henn",
          "phone": "WhatsApp: 67999932500 | Emergência: Cleber 67 998419292",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo • Apoio/Obs: Super sociável"
        },
        {
          "id": "setv-6",
          "name": "Cecília Maia Faria",
          "age": "5 anos",
          "paid": true,
          "responsible": "Ariane Maia",
          "phone": "WhatsApp: 67992254220 | Emergência: 6792275000",
          "authorizedPickup": "Ariane / Flavio",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Não se comoetitiva e estar perdendo"
        },
        {
          "id": "setv-7",
          "name": "Enzo Almeida Caires",
          "age": "12 anos",
          "paid": true,
          "responsible": "Lais de Almeida Caires",
          "phone": "WhatsApp: 67999812248 | Emergência: 67992137554",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "setv-8",
          "name": "Frederico El Kadri de Andrade",
          "age": "13 anos",
          "paid": true,
          "responsible": "Nemer El Kadri",
          "phone": "WhatsApp: 67981621817 | Emergência: 67993032020",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Futebol"
        },
        {
          "id": "setv-9",
          "name": "Guilherme Azevedo da Silva Alves",
          "age": "10 anos",
          "paid": true,
          "responsible": "Cintia Azevedo da Silva Alves",
          "phone": "WhatsApp: 51992254237 | Emergência: 67 992602420",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nao",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "setv-10",
          "name": "Ian Caires Kettenhuber",
          "age": "10 anos",
          "paid": true,
          "responsible": "Camila Caires Pinto Kettenhuber",
          "phone": "WhatsApp: 67992214769 | Emergência: Vó Neusa 67992214769",
          "authorizedPickup": "Camila mãe 67992214769",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "setv-11",
          "name": "Issam Moussa Neto",
          "age": "11 anos",
          "paid": true,
          "responsible": "Magyda Moussa",
          "phone": "WhatsApp: 67999331509 | Emergência: Pai Issam 999321979",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Brincadeiras para a idade, com bola"
        },
        {
          "id": "setv-12",
          "name": "Joana Scobar Bignotto",
          "age": "7 anos",
          "paid": true,
          "responsible": "Franciele Scobar gomes",
          "phone": "WhatsApp: 67981830000 | Emergência: Ariane maia 67 992254220",
          "authorizedPickup": "Franciele Scobar 67 981830000 Lucas Souto 67 981115692 Ariane maia 67 992254220",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Participa tranquilamente"
        },
        {
          "id": "setv-13",
          "name": "Joaquim Scobar Bignotto",
          "age": "5 anos",
          "paid": true,
          "responsible": "Franciele Scobar gomes",
          "phone": "WhatsApp: 67 9881830000 | Emergência: Ariane maia 67 992254220",
          "authorizedPickup": "Franciele Scobar 67 981830000 Lucas Souto 67 981115692 Ariane Maia 67 992254220",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Participa tranquilamente"
        },
        {
          "id": "setv-14",
          "name": "Maria Cecília de Almeida Caires",
          "age": "6 anos",
          "paid": true,
          "responsible": "Lais de Almeida Caires",
          "phone": "WhatsApp: 67999812248 | Emergência: 67992137554",
          "authorizedPickup": "6799981-2248",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "setv-15",
          "name": "Mateus de Almeida Caires Pinto",
          "age": "9 anos",
          "paid": true,
          "responsible": "Lais de Almeida Caires",
          "phone": "WhatsApp: 67999812248 | Emergência: 67992137554",
          "authorizedPickup": "Laís",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "setv-16",
          "name": "Munir Dahroug Moussa",
          "age": "9 anos",
          "paid": true,
          "responsible": "Magyda Moussa",
          "phone": "WhatsApp: 67999331509 | Emergência: Pai Issam 67999321979",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Chama-lá pelo nome"
        },
        {
          "id": "setv-17",
          "name": "Sara Caires Kettenhuber",
          "age": "6 anos",
          "paid": true,
          "responsible": "Camila Caires Pinto Kettenhuber",
          "phone": "WhatsApp: 67992214769 | Emergência: 67992171067",
          "authorizedPickup": "Camila mãe 67992214769",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "setv-18",
          "name": "ísis oliveira delatori",
          "age": "6 anos",
          "paid": true,
          "responsible": "bruna camila de oliveira",
          "phone": "WhatsApp: 67982005385 | Emergência: 67992916565",
          "authorizedPickup": "bruna 67982005385",
          "medications": "",
          "allergies": "nenhuma",
          "restrictions": "",
          "notes": "Participação: Diária — 16/12/2026 • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: convidando a para iniciar ela é tímida."
        }
      ],
      "attendance": {},
      "parentNotes": []
    },
    {
      "id": "grand-village",
      "name": "Grand Village (14 a 18/12)",
      "dates": "14 a 18 de dezembro",
      "hours": "13h30 às 17h30",
      "turmasInfo": "2 turmas divididas por faixa etária (a partir de 3 anos)",
      "pricing": "Semana: R$ 180",
      "teachers": "Turma A (até 6 anos): Nayara, Lisangela e Beatriz Schultz | Turma B (7+ anos): Maisa e Larissa",
      "artUrl": "/artes/grand-village-14-18-dez.jpg",
      "familyPassword": "GRAND26",
      "teacherPassword": "PROFGRAND26",
      "showChildrenToFamilies": true,
      "workshops": [
        "Escultura com jornal e cola",
        "Pintura da escultura",
        "Balangandã",
        "Pulseirinha",
        "Massinha caseira"
      ],
      "schedule": [
        {
          "id": "dia-1",
          "dateLabel": "Dia 1 • Seg 14/12",
          "t1Title": "Tower of Hell",
          "t1Desc": "Parkour, obstáculos e chão é lava",
          "t2Title": "Tower of Hell",
          "t2Desc": "Parkour, obstáculos e chão é lava",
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
          "t1Title": "Conquista do Território",
          "t1Desc": "Caça ao tesouro, bandeirinha e queimada",
          "t2Title": "Conquista do Território",
          "t2Desc": "Caça ao tesouro, bandeirinha e queimada",
          "checklist": [
            "Garrafinha de água",
            "Protetor solar",
            "Boné"
          ],
          "workshop": "Pintura da escultura"
        },
        {
          "id": "dia-3",
          "dateLabel": "Dia 3 • Qua 16/12",
          "t1Title": "Stumble Guys",
          "t1Desc": "Futebol de sabão, sol e diversão",
          "t2Title": "Stumble Guys",
          "t2Desc": "Futebol de sabão, sol e diversão",
          "checklist": [
            "Roupa de banho / troca extra",
            "Toalha",
            "Chinelo",
            "Protetor solar"
          ],
          "workshop": "Balangandã"
        },
        {
          "id": "dia-4",
          "dateLabel": "Dia 4 • Qui 17/12",
          "t1Title": "Copa dos Games",
          "t1Desc": "Futebol e vôlei",
          "t2Title": "Copa dos Games",
          "t2Desc": "Futebol e vôlei",
          "checklist": [
            "Tênis fechado",
            "Garrafinha de água",
            "Lanche coletivo"
          ],
          "workshop": "Pulseirinha"
        },
        {
          "id": "dia-5",
          "dateLabel": "Dia 5 • Sex 18/12",
          "t1Title": "Brawl Stars",
          "t1Desc": "Nerf aquática e mini brincadeiras com água",
          "t2Title": "Brawl Stars",
          "t2Desc": "Nerf aquática e mini brincadeiras com água",
          "checklist": [
            "Roupa que possa molhar",
            "Toalha e troca de roupa",
            "Chinelo",
            "Protetor solar"
          ],
          "workshop": "Massinha caseira"
        }
      ],
      "notices": [
        {
          "id": "aviso-grand-village-geral",
          "title": "📌 Informações Gerais — Grand Village (14 a 18/12)",
          "message": "Todos os dias: enviar garrafinha de água identificada, lanche coletivo para compartilhar e protetor solar já aplicado antes de sair de casa. Crianças de 3 anos participam acompanhadas de um responsável.",
          "createdAt": "2026-12-11T12:00:00.000Z"
        },
        {
          "id": "aviso-grand-village-dia-1",
          "title": "🎒 Dia 1 • Seg 14/12 — O que trazer",
          "message": "Hoje tem Tower of Hell! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche coletivo.",
          "createdAt": "2026-12-11T12:00:00.000Z"
        },
        {
          "id": "aviso-grand-village-dia-2",
          "title": "🎒 Dia 2 • Ter 15/12 — O que trazer",
          "message": "Hoje tem Conquista do Território! Enviar tênis confortável, boné ou viseira, protetor solar e garrafinha de água identificada.",
          "createdAt": "2026-12-11T12:00:00.000Z"
        },
        {
          "id": "aviso-grand-village-dia-3",
          "title": "🎒 Dia 3 • Qua 16/12 — O que trazer",
          "message": "Hoje tem Stumble Guys (Futebol de Sabão)! Enviar roupa de banho ou que possa molhar, toalha, chinelo, troca de roupa seca e protetor solar.",
          "createdAt": "2026-12-11T12:00:00.000Z"
        },
        {
          "id": "aviso-grand-village-dia-4",
          "title": "🎒 Dia 4 • Qui 17/12 — O que trazer",
          "message": "Hoje tem Copa dos Games! Vir com tênis fechado confortável e roupa leve. Não esquecer a garrafinha de água e o lanche coletivo.",
          "createdAt": "2026-12-11T12:00:00.000Z"
        },
        {
          "id": "aviso-grand-village-dia-5",
          "title": "🎒 Dia 5 • Sex 18/12 — O que trazer",
          "message": "Hoje tem Brawl Stars! Enviar roupa que possa molhar, toalha, chinelo, troca de roupa seca e protetor solar.",
          "createdAt": "2026-12-11T12:00:00.000Z"
        }
      ],
      "children": [
        {
          "id": "grand-1",
          "name": "Anne Frigeri",
          "age": "3 anos",
          "paid": true,
          "responsible": "Juliana Frigeri",
          "phone": "WhatsApp: 67981121902 | Emergência: 67984185208",
          "authorizedPickup": "67984185208 luiz",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "grand-2",
          "name": "Antônio Alves Ribeiro",
          "age": "5 anos",
          "paid": false,
          "responsible": "ARIANA ALVES",
          "phone": "WhatsApp: 67992586868 | Emergência: Renato 67- 99248-2794",
          "authorizedPickup": "Renato 67 99248-2794 Ariana 99258-6868",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 2 — 07/12 a 11/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "grand-3",
          "name": "Bernardo Frigeri",
          "age": "6 anos",
          "paid": true,
          "responsible": "Janaína Frigeri",
          "phone": "WhatsApp: 67982082500 | Emergência: 67981121902",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "grand-4",
          "name": "Caetano Pedroli Ferreira",
          "age": "5 anos",
          "paid": true,
          "responsible": "Raissa Ramos Ferreira Pedroli",
          "phone": "WhatsApp: 67992616033 | Emergência: 67 996333200 Juliana Pedroli",
          "authorizedPickup": "Raissa Ramos Ferreira Pedroli 67 99261-6033",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo • Apoio/Obs: É bem participativo"
        },
        {
          "id": "grand-5",
          "name": "Camille bucalon",
          "age": "4 anos",
          "paid": true,
          "responsible": "Giovanna Bucalon",
          "phone": "WhatsApp: 67992794983 | Emergência: 67993200880",
          "authorizedPickup": "Giovanna Bucalon - 67992794983",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "grand-6",
          "name": "Clarice Pedroli Ferreira",
          "age": "2 anos",
          "paid": true,
          "responsible": "Raissa Ramos Ferreira Pedroli",
          "phone": "WhatsApp: 67 99261-6033 | Emergência: 67 996333200 Juliana Pedroli",
          "authorizedPickup": "Raissa Ramos Ferreira Pedroli 67 992617033",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo • Apoio/Obs: É participativa. Adora pega pega"
        },
        {
          "id": "grand-7",
          "name": "Emanuel Roque",
          "age": "9 anos",
          "paid": true,
          "responsible": "Cláudia Alves Roque lima",
          "phone": "WhatsApp: 18997434762 | Emergência: 18981124606",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo • Apoio/Obs: Incentivando"
        },
        {
          "id": "grand-8",
          "name": "Esther Faria Queiroz Matsumoto",
          "age": "6 anos",
          "paid": true,
          "responsible": "Wilson Kioshi Matsumoto",
          "phone": "WhatsApp: 67 999106319 (Livia -mãe) | Emergência: 67 99985-3525 (pai)",
          "authorizedPickup": "67 99910-6319 mãe ou pai ou irmão (Arthur)",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Gosta de ser acolhida e de colinho kkk"
        },
        {
          "id": "grand-9",
          "name": "Gabriel Santos de Arruda",
          "age": "5 anos",
          "paid": true,
          "responsible": "Jaqueline Cordeiro Santos de Arruda",
          "phone": "WhatsApp: 67 99946-8560 | Emergência: 67 992253184",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo"
        },
        {
          "id": "grand-10",
          "name": "Gabriela Frigeri",
          "age": "3 anos",
          "paid": true,
          "responsible": "Janaína Frigeri",
          "phone": "WhatsApp: 67982082500 | Emergência: 67981121902",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "grand-11",
          "name": "Gael Camargo",
          "age": "5 anos",
          "paid": true,
          "responsible": "Liziane Fuchs",
          "phone": "WhatsApp: 67 998570761 | Emergência: 67 993536653 pai",
          "authorizedPickup": "67998570761",
          "medications": "",
          "allergies": "Não. Mas não come camarão. Nunca dei",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Gael é brincalhão.. acredito que ele gosta das brincadeiras.."
        },
        {
          "id": "grand-12",
          "name": "Gustavo Medrado",
          "age": "11 anos",
          "paid": true,
          "responsible": "Janine Medrado",
          "phone": "WhatsApp: 67998270351 | Emergência: Eduardo 67 998527346",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "grand-13",
          "name": "Helena Bueno Lara",
          "age": "9 anos",
          "paid": true,
          "responsible": "Adriana Nunes Bueno Lara",
          "phone": "WhatsApp: 42991048302 | Emergência: +55 44 99166-7703",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nao",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "grand-14",
          "name": "Helena Santos de Arruda",
          "age": "7 anos",
          "paid": true,
          "responsible": "Jaqueline Cordeiro Santos de Arruda",
          "phone": "WhatsApp: 67 99946-8560 | Emergência: 67 992253184",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo"
        },
        {
          "id": "grand-15",
          "name": "Isabel Baes Quevedo",
          "age": "8 anos",
          "paid": true,
          "responsible": "Vanessa Baes Quevedo",
          "phone": "WhatsApp: 67 98138-0728 | Emergência: 67 981194004",
          "authorizedPickup": "Arthur Lopes Quevedo 067 981194004 Vanessa Baes Quevedo 067 981380728",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ela e bem participativa em tudo, so convida-la"
        },
        {
          "id": "grand-16",
          "name": "Isis Roberto",
          "age": "8 anos",
          "paid": true,
          "responsible": "Karina Roberto",
          "phone": "WhatsApp: 67998614239 | Emergência: Felipe (pai) 67 999750909",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "grand-17",
          "name": "Joaquim Roque Lima",
          "age": "7 anos",
          "paid": true,
          "responsible": "Cláudia Roque Lima",
          "phone": "WhatsApp: 18997434762 | Emergência: 18981124606",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Produtos químico",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo • Apoio/Obs: Incentivando"
        },
        {
          "id": "grand-18",
          "name": "Lucas de Almeida Orondjian",
          "age": "5 anos",
          "paid": true,
          "responsible": "Natalia de Almeida Silva",
          "phone": "WhatsApp: 67 999752310",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "grand-19",
          "name": "Luiza couto",
          "age": "4 anos",
          "paid": true,
          "responsible": "Caroline bureman",
          "phone": "WhatsApp: 67 992376911 | Emergência: 67 992759397",
          "authorizedPickup": "Caroline 67 992376911",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo"
        },
        {
          "id": "grand-20",
          "name": "Luke Mota",
          "age": "4 anos",
          "paid": true,
          "responsible": "Sophia Gomes Figueiró",
          "phone": "WhatsApp: 67 99989-2705 | Emergência: Julia 67 99882-9818",
          "authorizedPickup": "Sophia 67 99989-2705 ou Julia 67 99882-9818",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "grand-21",
          "name": "Maria Clara Orondjian",
          "age": "9 anos",
          "paid": true,
          "responsible": "Natalia de Almeida Orondjian",
          "phone": "WhatsApp: 67999752310",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "grand-22",
          "name": "Maria Júlia A R Lima",
          "age": "11 anos",
          "paid": true,
          "responsible": "Cláudia Roque Lima",
          "phone": "WhatsApp: 18997434762 | Emergência: 18981124606",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Diária — 14/12/2026 • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Não autorizo • Apoio/Obs: Interagindo"
        },
        {
          "id": "grand-23",
          "name": "Maria Júlia S Zambillo",
          "age": "8 anos",
          "paid": true,
          "responsible": "Natália Zambillo",
          "phone": "WhatsApp: 67991454475 | Emergência: Pai - 67992325465 Anderson",
          "authorizedPickup": "Anderson J Silva - 67992325465",
          "medications": "",
          "allergies": "Alergia a abelha",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ela normalmente é super participativa"
        },
        {
          "id": "grand-24",
          "name": "Maria Sophia Figueiró Borges",
          "age": "10 anos",
          "paid": true,
          "responsible": "Sophia Gomes Figueiró",
          "phone": "WhatsApp: 67999892705 | Emergência: Marcelo 67 99989-9442",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ela não gosta que a toque (abraços, beijo)"
        },
        {
          "id": "grand-25",
          "name": "Mariah",
          "age": "9 anos",
          "paid": true,
          "responsible": "Laís Ribeiro",
          "phone": "WhatsApp: 67999717686 | Emergência: 67996153459",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nao",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "grand-26",
          "name": "Mariana Pereira Dias",
          "age": "10 anos",
          "paid": true,
          "responsible": "Cycleide Dias",
          "phone": "WhatsApp: 67991409590 | Emergência: 67981846454",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "grand-27",
          "name": "Mariê Frigeri",
          "age": "7 anos",
          "paid": true,
          "responsible": "Juliana Frigeri",
          "phone": "WhatsApp: 67981121902 | Emergência: 67984185208",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "N",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo"
        },
        {
          "id": "grand-28",
          "name": "Mathias Carpes Ely",
          "age": "5 anos",
          "paid": true,
          "responsible": "Taina Carpes Ely",
          "phone": "WhatsApp: 67991252159 | Emergência: 67991262159",
          "authorizedPickup": "67991252159",
          "medications": "",
          "allergies": "Não",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Atenção"
        },
        {
          "id": "grand-29",
          "name": "Murilo Leonardo de Paula Lopes",
          "age": "4 anos",
          "paid": true,
          "responsible": "Monise Cristine Souza Paula de Almeida",
          "phone": "WhatsApp: 67 98111 6560 | Emergência: Avó Nilma (67) 98111 6560",
          "authorizedPickup": "Monise C S P de Almeida (67) 98111 6560 Nilma A S Paula (67) 98117 1956 Rogério C de Almeida (67) 98121 3191",
          "medications": "",
          "allergies": "Nenhuma.",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Gosta do grupo. Copia e se integra aos pares."
        },
        {
          "id": "grand-30",
          "name": "Nina Isabela Nogueira do Amaral",
          "age": "9 anos",
          "paid": true,
          "responsible": "Carime Nogueira Silva do Amaral",
          "phone": "WhatsApp: 69 999093305 | Emergência: 69 999397090",
          "authorizedPickup": "",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Tranquila"
        },
        {
          "id": "grand-31",
          "name": "Theo Mota",
          "age": "4 anos",
          "paid": true,
          "responsible": "Sophia Gomes Figueiró (avó)",
          "phone": "WhatsApp: 67999892705 | Emergência: Julia 67 99882-9818 (mãe)",
          "authorizedPickup": "Sophia 6799989-2705 ou Julia 67 99882-9818",
          "medications": "",
          "allergies": "Nenhuma",
          "restrictions": "",
          "notes": "Participação: Semana(s) completa(s) • Semanas: Semana 3 — 14/12 a 18/12 • Foto/Vídeo: Autorizo • Apoio/Obs: Ele é bem sociável"
        }
      ],
      "attendance": {},
      "parentNotes": []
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
