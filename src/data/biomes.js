export const BIOMES_DATA = [
  {
    id: 0,
    code: 'PRÓLOGO',
    name: 'Comunidade Tancredo - Rocinha',
    shortName: 'Tancredo - Rocinha',
    isUrban: true,
    tileRow: 0,
    skyTop: '#24183b',
    skyBottom: '#c97b4b',
    fogColor: 'rgba(255, 198, 134, 0.07)',
    particleType: 'dust',
    width: 3200,
    height: 640,
    spawn: { x: 96, y: 420 },
    exit: { x: 3060, y: 432 },
    description: 'Bairro acolhedor onde Sarawany vive com seu gato de estimação, cultiva saberes comunitários e inicia sua expedição biológica pela UEPB.',
    npc: {
      id: 'dona_maria',
      name: 'Dona Maria',
      shortName: 'Dona Maria',
      role: 'Guardiã da Horta Comunitária',
      portraitIndex: 8,
      row: 5,
      x: 340,
      y: 448,
      dialogueId: 'stage0_dona_maria'
    },
    npcs: [
      {
        id: 'dona_maria',
        name: 'Dona Maria',
        shortName: 'Dona Maria',
        role: 'Guardiã da Horta Comunitária',
        portraitIndex: 8,
        row: 5,
        x: 340,
        y: 448,
        dialogueId: 'stage0_dona_maria'
      },
      {
        id: 'seu_chico',
        name: 'Seu Chico',
        shortName: 'Seu Chico',
        role: 'Morador & Artesão Local',
        portraitIndex: 0,
        row: 4,
        x: 1120,
        y: 448,
        dialogueId: 'stage0_seu_chico'
      },
      {
        id: 'jovem_lucas',
        name: 'Lucas',
        shortName: 'Lucas',
        role: 'Agente Ambiental Comunitário',
        portraitIndex: 2,
        row: 6,
        x: 1920,
        y: 448,
        dialogueId: 'stage0_lucas'
      },
      {
        id: 'dra_helena_uepb',
        name: 'Dra. Helena',
        shortName: 'Dra. Helena',
        role: 'Orientadora de Campo • UEPB',
        portraitIndex: 3,
        row: 7,
        x: 2520,
        y: 448,
        dialogueId: 'stage0_dra_helena'
      }
    ],
    labStation: { x: 2690, y: 448, quizId: 'quiz_stage_0', label: 'PONTO UEPB' },
    platforms: [
      { x: 0, y: 496, w: 940, h: 144, type: 'ground' },
      { x: 460, y: 404, w: 144, h: 16, type: 'platform' },
      { x: 670, y: 332, w: 144, h: 16, type: 'platform' },
      { x: 940, y: 468, w: 80, h: 16, type: 'platform' },
      { x: 1020, y: 496, w: 780, h: 144, type: 'ground' },
      { x: 1290, y: 396, w: 144, h: 16, type: 'platform' },
      { x: 1520, y: 316, w: 160, h: 16, type: 'platform' },
      { x: 1800, y: 468, w: 80, h: 16, type: 'platform' },
      { x: 1880, y: 496, w: 1320, h: 144, type: 'ground' },
      { x: 2070, y: 396, w: 144, h: 16, type: 'platform' },
      { x: 2260, y: 316, w: 144, h: 16, type: 'platform' }
    ],
    hazards: [
      { x: 940, y: 524, w: 80, h: 116, type: 'puddle' },
      { x: 1800, y: 524, w: 80, h: 116, type: 'puddle' }
    ],
    collectibles: [
      { id: 'c0_1', itemId: 'uepb_notebook', x: 516, y: 368 },
      { id: 'c0_2', itemId: 'urban_herb_sprout', x: 1346, y: 360 },
      { id: 'c0_3', itemId: 'expedition_pass', x: 2316, y: 280 },
      { id: 'c0_4', itemId: 'bio_crystal', x: 1584, y: 280 }
    ],
    fauna: [
      { id: 'f0_1', speciesId: 'felis_silvestris_companion', row: 10, x: 200, y: 464, range: 75, flying: false },
      { id: 'f0_2', speciesId: 'turdus_rufiventris', row: 2, x: 780, y: 270, range: 160, flying: true },
      { id: 'f0_3', speciesId: 'turdus_rufiventris', row: 2, x: 1640, y: 255, range: 160, flying: true }
    ],
    specimens: [
      { id: 's0_1', speciesId: 'melissa_officinalis_urban', label: 'Canteiro de Erva-Cidreira', x: 415, y: 464 }
    ]
  },
  {
    id: 1,
    code: 'BIO-01',
    name: 'Trilha da Mata Atlântica',
    shortName: 'Mata Atlântica',
    isUrban: false,
    tileRow: 0,
    skyTop: '#1b1433',
    skyBottom: '#2d4a3e',
    fogColor: 'rgba(98, 214, 146, 0.08)',
    particleType: 'fireflies',
    width: 3200,
    height: 640,
    spawn: { x: 96, y: 420 },
    exit: { x: 3060, y: 432 },
    description: 'Floresta ombrófila densa com alta biodiversidade de epífitas, pteridófitas e lepidópteros.',
    npc: { id: 'prof_helena', name: 'Dra. Helena', shortName: 'Dra. Helena', role: 'Botânica Sênior • UEPB', portraitIndex: 3, row: 7, x: 260, y: 448, dialogueId: 'stage1_intro' },
    labStation: { x: 2450, y: 448, quizId: 'quiz_stage_1' },
    platforms: [
      { x: 0, y: 496, w: 960, h: 144, type: 'ground' },
      { x: 420, y: 416, w: 128, h: 16, type: 'platform' },
      { x: 620, y: 352, w: 144, h: 16, type: 'platform' },
      { x: 820, y: 304, w: 128, h: 16, type: 'moving', vx: 55, range: 110 },
      { x: 1020, y: 496, w: 720, h: 144, type: 'ground' },
      { x: 1180, y: 400, w: 112, h: 16, type: 'platform' },
      { x: 1380, y: 320, w: 144, h: 16, type: 'platform' },
      { x: 1580, y: 384, w: 112, h: 16, type: 'platform' },
      { x: 1800, y: 496, w: 1400, h: 144, type: 'ground' },
      { x: 1960, y: 416, w: 128, h: 16, type: 'platform' },
      { x: 2150, y: 336, w: 160, h: 16, type: 'platform' },
      { x: 2680, y: 400, w: 128, h: 16, type: 'platform' }
    ],
    hazards: [
      { x: 960, y: 540, w: 60, h: 100, type: 'water' },
      { x: 1320, y: 480, w: 48, h: 16, type: 'thorns' },
      { x: 1740, y: 540, w: 60, h: 100, type: 'water' },
      { x: 2220, y: 480, w: 64, h: 16, type: 'thorns' }
    ],
    collectibles: [
      { id: 'c1_1', itemId: 'fern_sprout', x: 470, y: 380 },
      { id: 'c1_2', itemId: 'bromeliad_flower', x: 680, y: 316 },
      { id: 'c1_3', itemId: 'morpho_wing', x: 1430, y: 284 },
      { id: 'c1_4', itemId: 'fern_sprout', x: 2010, y: 380 },
      { id: 'c1_5', itemId: 'bio_crystal', x: 2210, y: 300 }
    ],
    fauna: [
      { id: 'f1_1', speciesId: 'morpho_helior', row: 0, x: 540, y: 330, range: 140, flying: true },
      { id: 'f1_2', speciesId: 'morpho_helior', row: 0, x: 1500, y: 260, range: 160, flying: true },
      { id: 'f1_3', speciesId: 'felis_silvestris_companion', row: 10, x: 340, y: 464, range: 70, flying: false }
    ]
  },
  {
    id: 2,
    code: 'BIO-02',
    name: 'Estuário e Manguezal',
    shortName: 'Manguezal',
    isUrban: false,
    tileRow: 1,
    skyTop: '#142238',
    skyBottom: '#2b5866',
    fogColor: 'rgba(84, 212, 214, 0.08)',
    particleType: 'bubbles',
    width: 3300,
    height: 640,
    spawn: { x: 96, y: 420 },
    exit: { x: 3160, y: 432 },
    description: 'Zona de transição fluviomarinha rica em matéria orgânica, halófitas e fitoplâncton.',
    npc: { id: 'dr_marcos', name: 'Dr. Marcos', shortName: 'Dr. Marcos', role: 'Biólogo Marinho', portraitIndex: 5, row: 1, x: 250, y: 448, dialogueId: 'stage2_intro' },
    labStation: { x: 2580, y: 448, quizId: 'quiz_stage_2' },
    platforms: [
      { x: 0, y: 496, w: 740, h: 144, type: 'ground' },
      { x: 480, y: 400, w: 128, h: 16, type: 'platform' },
      { x: 780, y: 432, w: 144, h: 16, type: 'moving', vx: 65, range: 120 },
      { x: 1040, y: 496, w: 680, h: 144, type: 'ground' },
      { x: 1220, y: 384, w: 128, h: 16, type: 'platform' },
      { x: 1440, y: 312, w: 144, h: 16, type: 'platform' },
      { x: 1780, y: 416, w: 144, h: 16, type: 'moving', vx: 70, range: 130 },
      { x: 2040, y: 496, w: 1260, h: 144, type: 'ground' },
      { x: 2220, y: 396, w: 144, h: 16, type: 'platform' },
      { x: 2800, y: 400, w: 128, h: 16, type: 'platform' }
    ],
    hazards: [
      { x: 740, y: 524, w: 300, h: 116, type: 'water' },
      { x: 1720, y: 524, w: 320, h: 116, type: 'water' },
      { x: 2360, y: 480, w: 64, h: 16, type: 'thorns' }
    ],
    collectibles: [
      { id: 'c2_1', itemId: 'mangrove_leaf', x: 525, y: 364 },
      { id: 'c2_2', itemId: 'water_sample', x: 840, y: 392 },
      { id: 'c2_3', itemId: 'mangrove_leaf', x: 1490, y: 276 },
      { id: 'c2_4', itemId: 'water_sample', x: 2270, y: 360 },
      { id: 'c2_5', itemId: 'bio_crystal', x: 2845, y: 364 }
    ],
    fauna: [
      { id: 'f2_1', speciesId: 'uca_maracoani', row: 6, x: 1160, y: 464, range: 120, flying: false },
      { id: 'f2_2', speciesId: 'plankton_bloom', row: 4, x: 1820, y: 360, range: 110, flying: true },
      { id: 'f2_3', speciesId: 'uca_maracoani', row: 6, x: 2150, y: 464, range: 110, flying: false }
    ]
  },
  {
    id: 3,
    code: 'BIO-03',
    name: 'Dossel e Igapó Amazônico',
    shortName: 'Amazônia',
    isUrban: false,
    tileRow: 2,
    skyTop: '#11241c',
    skyBottom: '#1f4d3a',
    fogColor: 'rgba(72, 224, 132, 0.09)',
    particleType: 'spores',
    width: 3400,
    height: 640,
    spawn: { x: 96, y: 420 },
    exit: { x: 3260, y: 432 },
    description: 'Floresta tropical úmida alagável com estratificação vertical complexa e anfíbios aposemáticos.',
    npc: { id: 'guia_taina', name: 'Tainá', shortName: 'Tainá', role: 'Ecóloga de Dossel', portraitIndex: 6, row: 2, x: 250, y: 448, dialogueId: 'stage3_intro' },
    labStation: { x: 2700, y: 448, quizId: 'quiz_stage_3' },
    platforms: [
      { x: 0, y: 496, w: 820, h: 144, type: 'ground' },
      { x: 420, y: 400, w: 128, h: 16, type: 'platform' },
      { x: 610, y: 312, w: 128, h: 16, type: 'platform' },
      { x: 860, y: 448, w: 144, h: 16, type: 'platform' },
      { x: 1080, y: 496, w: 780, h: 144, type: 'ground' },
      { x: 1260, y: 384, w: 128, h: 16, type: 'platform' },
      { x: 1460, y: 288, w: 160, h: 16, type: 'platform' },
      { x: 1920, y: 400, w: 144, h: 16, type: 'moving', vx: 75, range: 140 },
      { x: 2180, y: 496, w: 1220, h: 144, type: 'ground' },
      { x: 2420, y: 384, w: 144, h: 16, type: 'platform' }
    ],
    hazards: [
      { x: 820, y: 528, w: 260, h: 112, type: 'water' },
      { x: 1540, y: 480, w: 64, h: 16, type: 'thorns' },
      { x: 1860, y: 528, w: 320, h: 112, type: 'water' }
    ],
    collectibles: [
      { id: 'c3_1', itemId: 'bromeliad_flower', x: 650, y: 276 },
      { id: 'c3_2', itemId: 'water_sample', x: 910, y: 412 },
      { id: 'c3_3', itemId: 'fern_sprout', x: 1520, y: 252 },
      { id: 'c3_4', itemId: 'edna_sample', x: 2475, y: 348 },
      { id: 'c3_5', itemId: 'bio_crystal', x: 1305, y: 348 }
    ],
    fauna: [
      { id: 'f3_1', speciesId: 'dendrobates_tinctorius', row: 3, x: 1220, y: 464, range: 130, flying: false },
      { id: 'f3_2', speciesId: 'morpho_helior', row: 0, x: 1480, y: 230, range: 150, flying: true },
      { id: 'f3_3', speciesId: 'dendrobates_tinctorius', row: 3, x: 2320, y: 464, range: 140, flying: false }
    ],
    specimens: [
      { id: 's3_1', speciesId: 'victoria_amazonica', label: 'Vitória-Régia do Igapó', x: 770, y: 464 }
    ]
  },
  {
    id: 4,
    code: 'BIO-04',
    name: 'Floresta com Araucárias',
    shortName: 'Mata de Araucárias',
    isUrban: false,
    tileRow: 3,
    skyTop: '#1d2438',
    skyBottom: '#3e5463',
    fogColor: 'rgba(190, 224, 235, 0.08)',
    particleType: 'spores',
    width: 3300,
    height: 640,
    spawn: { x: 96, y: 420 },
    exit: { x: 3160, y: 432 },
    description: 'Floresta Ombrófila Mista de altitude caracterizada por gimnospermas e mutualismo ave-planta.',
    npc: { id: 'prof_arthur', name: 'Prof. Arthur', shortName: 'Prof. Arthur', role: 'Ornitólogo', portraitIndex: 7, row: 1, x: 260, y: 448, dialogueId: 'stage4_intro' },
    labStation: { x: 2600, y: 448, quizId: 'quiz_stage_4' },
    platforms: [
      { x: 0, y: 496, w: 920, h: 144, type: 'ground' },
      { x: 460, y: 400, w: 128, h: 16, type: 'platform' },
      { x: 680, y: 312, w: 128, h: 16, type: 'platform' },
      { x: 980, y: 496, w: 840, h: 144, type: 'ground' },
      { x: 1180, y: 392, w: 128, h: 16, type: 'platform' },
      { x: 1400, y: 304, w: 128, h: 16, type: 'platform' },
      { x: 1620, y: 240, w: 144, h: 16, type: 'platform' },
      { x: 1920, y: 496, w: 1380, h: 144, type: 'ground' },
      { x: 2180, y: 384, w: 144, h: 16, type: 'platform' }
    ],
    hazards: [
      { x: 920, y: 540, w: 60, h: 100, type: 'water' },
      { x: 1320, y: 480, w: 64, h: 16, type: 'thorns' },
      { x: 1820, y: 540, w: 100, h: 100, type: 'water' },
      { x: 2380, y: 480, w: 64, h: 16, type: 'thorns' }
    ],
    collectibles: [
      { id: 'c4_1', itemId: 'caatinga_seed', x: 720, y: 276 },
      { id: 'c4_2', itemId: 'fern_sprout', x: 1220, y: 356 },
      { id: 'c4_3', itemId: 'caatinga_seed', x: 1675, y: 204 },
      { id: 'c4_4', itemId: 'mycelium_cap', x: 2230, y: 348 },
      { id: 'c4_5', itemId: 'bio_crystal', x: 1445, y: 268 }
    ],
    fauna: [
      { id: 'f4_1', speciesId: 'cyanocorax_caeruleus', row: 4, x: 760, y: 240, range: 170, flying: true },
      { id: 'f4_2', speciesId: 'cyanocorax_caeruleus', row: 4, x: 1680, y: 180, range: 180, flying: true },
      { id: 'f4_3', speciesId: 'oryza_symbiont', row: 5, x: 2060, y: 464, range: 120, flying: false }
    ],
    specimens: [
      { id: 's4_1', speciesId: 'araucaria_angustifolia', label: 'Araucária Centenária', x: 1120, y: 464 }
    ]
  },
  {
    id: 5,
    code: 'BIO-05',
    name: 'Sertão e Caatinga Xerófita',
    shortName: 'Caatinga',
    isUrban: false,
    tileRow: 4,
    skyTop: '#331d19',
    skyBottom: '#8c5832',
    fogColor: 'rgba(255, 198, 112, 0.08)',
    particleType: 'dust',
    width: 3400,
    height: 640,
    spawn: { x: 96, y: 420 },
    exit: { x: 3260, y: 432 },
    description: 'Bioma exclusivamente brasileiro com adaptações morfofisiológicas à aridez e metabolismo CAM.',
    npc: { id: 'profa_clara', name: 'Profa. Clara', shortName: 'Profa. Clara', role: 'Ecofisiologista', portraitIndex: 4, row: 0, x: 260, y: 448, dialogueId: 'stage5_intro' },
    labStation: { x: 2720, y: 448, quizId: 'quiz_stage_5' },
    platforms: [
      { x: 0, y: 496, w: 880, h: 144, type: 'ground' },
      { x: 460, y: 400, w: 128, h: 16, type: 'platform' },
      { x: 680, y: 312, w: 128, h: 16, type: 'platform' },
      { x: 960, y: 496, w: 880, h: 144, type: 'ground' },
      { x: 1180, y: 392, w: 128, h: 16, type: 'moving', vx: 75, range: 120 },
      { x: 1480, y: 304, w: 144, h: 16, type: 'platform' },
      { x: 1920, y: 496, w: 1480, h: 144, type: 'ground' },
      { x: 2220, y: 384, w: 144, h: 16, type: 'platform' },
      { x: 2450, y: 304, w: 128, h: 16, type: 'platform' }
    ],
    hazards: [
      { x: 580, y: 480, w: 64, h: 16, type: 'thorns' },
      { x: 880, y: 540, w: 80, h: 100, type: 'water' },
      { x: 1380, y: 480, w: 80, h: 16, type: 'thorns' },
      { x: 1840, y: 540, w: 80, h: 100, type: 'water' },
      { x: 2340, y: 480, w: 64, h: 16, type: 'thorns' }
    ],
    collectibles: [
      { id: 'c5_1', itemId: 'caatinga_seed', x: 720, y: 276 },
      { id: 'c5_2', itemId: 'caatinga_seed', x: 1530, y: 268 },
      { id: 'c5_3', itemId: 'water_sample', x: 2275, y: 348 },
      { id: 'c5_4', itemId: 'fossil_ammonite', x: 2495, y: 268 },
      { id: 'c5_5', itemId: 'bio_crystal', x: 500, y: 364 }
    ],
    fauna: [
      { id: 'f5_1', speciesId: 'tropidurus_hispidus', row: 7, x: 1120, y: 464, range: 140, flying: false },
      { id: 'f5_2', speciesId: 'tropidurus_hispidus', row: 7, x: 2080, y: 464, range: 150, flying: false },
      { id: 'f5_3', speciesId: 'cereus_jamacaru', row: 5, x: 2560, y: 464, range: 90, flying: false }
    ]
  },
  {
    id: 6,
    code: 'BIO-06',
    name: 'Caverna Cárstica e Fungos',
    shortName: 'Caverna Cárstica',
    isUrban: false,
    tileRow: 5,
    skyTop: '#0d0b1a',
    skyBottom: '#231c3d',
    fogColor: 'rgba(162, 108, 255, 0.10)',
    particleType: 'fireflies',
    width: 3400,
    height: 640,
    spawn: { x: 96, y: 420 },
    exit: { x: 3260, y: 432 },
    description: 'Ambiente afótico subterrâneo sustentado por detritos, fungos bioluminescentes e registros fósseis.',
    npc: { id: 'dr_heitor', name: 'Dr. Heitor', shortName: 'Dr. Heitor', role: 'Espeleobiólogo', portraitIndex: 9, row: 1, x: 250, y: 448, dialogueId: 'stage6_intro' },
    labStation: { x: 2750, y: 448, quizId: 'quiz_stage_6' },
    platforms: [
      { x: 0, y: 496, w: 860, h: 144, type: 'ground' },
      { x: 440, y: 400, w: 128, h: 16, type: 'platform' },
      { x: 640, y: 312, w: 128, h: 16, type: 'platform' },
      { x: 940, y: 432, w: 144, h: 16, type: 'moving', vx: 80, range: 130 },
      { x: 1220, y: 496, w: 760, h: 144, type: 'ground' },
      { x: 1400, y: 384, w: 128, h: 16, type: 'platform' },
      { x: 1620, y: 296, w: 144, h: 16, type: 'platform' },
      { x: 2080, y: 496, w: 1320, h: 144, type: 'ground' },
      { x: 2320, y: 384, w: 144, h: 16, type: 'platform' }
    ],
    hazards: [
      { x: 860, y: 540, w: 360, h: 100, type: 'water' },
      { x: 1520, y: 480, w: 64, h: 16, type: 'thorns' },
      { x: 1980, y: 540, w: 100, h: 100, type: 'water' },
      { x: 2480, y: 480, w: 64, h: 16, type: 'thorns' }
    ],
    collectibles: [
      { id: 'c6_1', itemId: 'mycelium_cap', x: 685, y: 276 },
      { id: 'c6_2', itemId: 'fossil_ammonite', x: 1675, y: 260 },
      { id: 'c6_3', itemId: 'mycelium_cap', x: 2375, y: 348 },
      { id: 'c6_4', itemId: 'edna_sample', x: 1445, y: 348 },
      { id: 'c6_5', itemId: 'bio_crystal', x: 485, y: 364 }
    ],
    fauna: [
      { id: 'f6_1', speciesId: 'desmodus_rotundus_eco', row: 8, x: 740, y: 220, range: 190, flying: true },
      { id: 'f6_2', speciesId: 'desmodus_rotundus_eco', row: 8, x: 1650, y: 210, range: 190, flying: true },
      { id: 'f6_3', speciesId: 'mycena_lucentia', row: 0, x: 2210, y: 464, range: 90, flying: false }
    ]
  },
  {
    id: 7,
    code: 'BIO-07',
    name: 'Fontes Hidrotermais Abissais',
    shortName: 'Fossa Abissal',
    isUrban: false,
    tileRow: 6,
    skyTop: '#07131f',
    skyBottom: '#13334a',
    fogColor: 'rgba(64, 232, 196, 0.10)',
    particleType: 'bubbles',
    width: 3500,
    height: 640,
    spawn: { x: 96, y: 420 },
    exit: { x: 3360, y: 432 },
    description: 'Ecossistema oceânico profundo movido por quimiossíntese bacteriana e extremófilos.',
    npc: { id: 'dra_iris', name: 'Dra. Íris', shortName: 'Dra. Íris', role: 'Microbiologista', portraitIndex: 10, row: 3, x: 250, y: 448, dialogueId: 'stage7_intro' },
    labStation: { x: 2840, y: 448, quizId: 'quiz_stage_7' },
    platforms: [
      { x: 0, y: 496, w: 840, h: 144, type: 'ground' },
      { x: 450, y: 396, w: 128, h: 16, type: 'platform' },
      { x: 660, y: 304, w: 128, h: 16, type: 'platform' },
      { x: 920, y: 424, w: 144, h: 16, type: 'moving', vx: 85, range: 140 },
      { x: 1220, y: 496, w: 760, h: 144, type: 'ground' },
      { x: 1420, y: 384, w: 128, h: 16, type: 'platform' },
      { x: 1640, y: 296, w: 144, h: 16, type: 'platform' },
      { x: 2080, y: 496, w: 1420, h: 144, type: 'ground' },
      { x: 2350, y: 384, w: 144, h: 16, type: 'platform' },
      { x: 2580, y: 304, w: 128, h: 16, type: 'platform' }
    ],
    hazards: [
      { x: 840, y: 540, w: 380, h: 100, type: 'water' },
      { x: 1540, y: 480, w: 64, h: 16, type: 'thorns' },
      { x: 1980, y: 540, w: 100, h: 100, type: 'water' },
      { x: 2490, y: 480, w: 64, h: 16, type: 'thorns' }
    ],
    collectibles: [
      { id: 'c7_1', itemId: 'edna_sample', x: 705, y: 268 },
      { id: 'c7_2', itemId: 'water_sample', x: 1695, y: 260 },
      { id: 'c7_3', itemId: 'edna_sample', x: 2625, y: 268 },
      { id: 'c7_4', itemId: 'fossil_ammonite', x: 2400, y: 348 },
      { id: 'c7_5', itemId: 'bio_crystal', x: 495, y: 360 }
    ],
    fauna: [
      { id: 'f7_1', speciesId: 'bathymodiolus_sp', row: 6, x: 1320, y: 464, range: 110, flying: false },
      { id: 'f7_2', speciesId: 'riftia_pachyptila', row: 5, x: 2220, y: 464, range: 110, flying: false },
      { id: 'f7_3', speciesId: 'plankton_bloom', row: 4, x: 1660, y: 220, range: 160, flying: true }
    ]
  },
  {
    id: 8,
    code: 'BIO-08',
    name: 'Campos Rupestres e Estação Final',
    shortName: 'Campos Rupestres',
    isUrban: false,
    tileRow: 7,
    skyTop: '#1a1536',
    skyBottom: '#3c5e56',
    fogColor: 'rgba(146, 238, 184, 0.09)',
    particleType: 'fireflies',
    width: 3600,
    height: 640,
    spawn: { x: 96, y: 420 },
    exit: { x: 3460, y: 432 },
    description: 'Afloramentos quartzíticos de altitude com alto endemismo, micorrizas e síntese ecológica final.',
    npc: { id: 'diretora_sofia', name: 'Dra. Sofia', shortName: 'Dra. Sofia', role: 'Diretora Científica', portraitIndex: 11, row: 7, x: 260, y: 448, dialogueId: 'stage8_intro' },
    labStation: { x: 2980, y: 448, quizId: 'quiz_stage_8' },
    platforms: [
      { x: 0, y: 496, w: 900, h: 144, type: 'ground' },
      { x: 460, y: 400, w: 128, h: 16, type: 'platform' },
      { x: 680, y: 304, w: 128, h: 16, type: 'platform' },
      { x: 980, y: 420, w: 144, h: 16, type: 'moving', vx: 85, range: 150 },
      { x: 1280, y: 496, w: 800, h: 144, type: 'ground' },
      { x: 1480, y: 384, w: 128, h: 16, type: 'platform' },
      { x: 1700, y: 288, w: 144, h: 16, type: 'platform' },
      { x: 2180, y: 496, w: 1420, h: 144, type: 'ground' },
      { x: 2420, y: 392, w: 144, h: 16, type: 'platform' },
      { x: 2660, y: 304, w: 144, h: 16, type: 'platform' }
    ],
    hazards: [
      { x: 900, y: 540, w: 380, h: 100, type: 'water' },
      { x: 1600, y: 480, w: 64, h: 16, type: 'thorns' },
      { x: 2080, y: 540, w: 100, h: 100, type: 'water' },
      { x: 2560, y: 480, w: 64, h: 16, type: 'thorns' }
    ],
    collectibles: [
      { id: 'c8_1', itemId: 'bromeliad_flower', x: 725, y: 268 },
      { id: 'c8_2', itemId: 'edna_sample', x: 1755, y: 252 },
      { id: 'c8_3', itemId: 'caatinga_seed', x: 2715, y: 268 },
      { id: 'c8_4', itemId: 'mycelium_cap', x: 2475, y: 356 },
      { id: 'c8_5', itemId: 'bio_crystal', x: 505, y: 364 }
    ],
    fauna: [
      { id: 'f8_1', speciesId: 'chrysocyon_brachyurus', row: 9, x: 1420, y: 464, range: 170, flying: false },
      { id: 'f8_2', speciesId: 'morpho_helior', row: 0, x: 1750, y: 220, range: 170, flying: true },
      { id: 'f8_3', speciesId: 'oryza_symbiont', row: 5, x: 2340, y: 464, range: 120, flying: false }
    ],
    specimens: [
      { id: 's8_1', speciesId: 'paepalanthus_sp', label: 'Sempre-Viva Rupestre', x: 1380, y: 464 },
      { id: 's8_2', speciesId: 'solanum_lycocarpum', label: 'Lobeira do Cerrado', x: 2560, y: 464 }
    ]
  }
];
