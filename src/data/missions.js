export const MISSIONS_DATA = {
  0: {
    id: 'm_stage_0',
    stageId: 0,
    title: 'Raízes em Tancredo - Rocinha',
    objectiveText: 'Converse com os moradores, reúna 3 itens da expedição UEPB e apresente-se no Ponto Científico.',
    requiredCollectibles: 3,
    requiresQuiz: true,
    rewardScore: 400
  },
  1: {
    id: 'm_stage_1',
    stageId: 1,
    title: 'Biodiversidade da Mata Atlântica',
    objectiveText: 'Colete 3 espécimes botânicos/entomológicos e valide na Estação de Campo.',
    requiredCollectibles: 3,
    requiresQuiz: true,
    rewardScore: 500
  },
  2: {
    id: 'm_stage_2',
    stageId: 2,
    title: 'Dinâmica Halófita do Manguezal',
    objectiveText: 'Colete 3 amostras de mangue/água e conclua a análise estuarina.',
    requiredCollectibles: 3,
    requiresQuiz: true,
    rewardScore: 600
  },
  3: {
    id: 'm_stage_3',
    stageId: 3,
    title: 'Estratificação e eDNA no Igapó',
    objectiveText: 'Colete 3 amostras biológicas do dossel e valide o sequenciamento.',
    requiredCollectibles: 3,
    requiresQuiz: true,
    rewardScore: 700
  },
  4: {
    id: 'm_stage_4',
    stageId: 4,
    title: 'Mutualismo na Mata de Araucárias',
    objectiveText: 'Colete 3 propágulos/fungos e registre a dispersão ecológica.',
    requiredCollectibles: 3,
    requiresQuiz: true,
    rewardScore: 800
  },
  5: {
    id: 'm_stage_5',
    stageId: 5,
    title: 'Adaptações Xerófitas da Caatinga',
    objectiveText: 'Colete 3 amostras resistentes à seca e complete o diagnóstico CAM.',
    requiredCollectibles: 3,
    requiresQuiz: true,
    rewardScore: 900
  },
  6: {
    id: 'm_stage_6',
    stageId: 6,
    title: 'Bioluminescência e Registro Fóssil',
    objectiveText: 'Colete 3 amostras subterrâneas e analise a ciclagem afótica.',
    requiredCollectibles: 3,
    requiresQuiz: true,
    rewardScore: 1000
  },
  7: {
    id: 'm_stage_7',
    stageId: 7,
    title: 'Quimiossíntese nas Fontes Abissais',
    objectiveText: 'Colete 3 amostras extremófilas e valide a fixação de carbono.',
    requiredCollectibles: 3,
    requiresQuiz: true,
    rewardScore: 1100
  },
  8: {
    id: 'm_stage_8',
    stageId: 8,
    title: 'Síntese Ecológica nos Campos Rupestres',
    objectiveText: 'Colete 3 amostras endêmicas e finalize a tese de campo de Sarawany!',
    requiredCollectibles: 3,
    requiresQuiz: true,
    rewardScore: 1500
  }
};

export const LAB_QUIZZES = {
  quiz_stage_0: {
    title: 'Check-in Científico UEPB — Ecologia Urbana',
    question: 'Qual é a importância ecológica das árvores nas calçadas, hortas comunitárias e jardins de Tancredo - Rocinha?',
    options: [
      'Formam micro-habitats, reduzem ilhas de calor e servem de corredores para aves e polinizadores',
      'Impedem totalmente a polinização de plantas nativas ao redor da cidade',
      'Substituem a necessidade de estudar os biomas naturais do Brasil'
    ],
    correctIndex: 0,
    explanation: 'Excelente, Sarawany! A biodiversidade urbana conecta as pessoas à natureza e sustenta polinizadores e aves dispersoras.'
  },
  quiz_stage_1: {
    title: 'Estação de Análise — Mata Atlântica',
    question: 'Qual estrutura permite às bromélias epífitas (Vriesea) absorver água e nutrientes sem parasitar a árvore hospedeira?',
    options: [
      'Raízes haustoriais que perfuram o floema da árvore',
      'Escamas foliares (tricomas absorventes) e tanque central de água',
      'Nódulos radiculares fixadores de nitrogênio atmosférico'
    ],
    correctIndex: 1,
    explanation: 'Correto! As bromélias epífitas usam as raízes apenas para fixação e absorvem água e minerais pelas escamas foliares.'
  },
  quiz_stage_2: {
    title: 'Estação de Análise — Manguezal',
    question: 'Como o mangue-vermelho (Rhizophora mangle) sobrevive em sedimentos lodosos pobres em oxigênio e ricos em sal?',
    options: [
      'Rizóforos aéreos com lenticelas e exclusão/excreção seletiva de sais',
      'Perda total de folhas durante a maré alta',
      'Respiração exclusivamente anaeróbica nas folhas submersas'
    ],
    correctIndex: 0,
    explanation: 'Exato! As lenticelas nos rizóforos permitem trocas gasosas e mecanismos fisiológicos filtram o excesso de NaCl.'
  },
  quiz_stage_3: {
    title: 'Estação de Análise — Amazônia',
    question: 'Qual é a função ecológica da coloração vibrante das rãs Dendrobates na floresta tropical?',
    options: [
      'Camuflagem térmica contra radiação infravermelha',
      'Aposematismo: advertência visual sobre toxinas cutâneas a predadores',
      'Atração de presas fotossintetizantes durante a noite'
    ],
    correctIndex: 1,
    explanation: 'Perfeito! O aposematismo sinaliza toxicidade química adquirida pela dieta de artrópodes.'
  },
  quiz_stage_4: {
    title: 'Estação de Análise — Mata de Araucárias',
    question: 'Que relação ecológica ocorre entre a gralha-azul (Cyanocorax caeruleus) e a Araucaria angustifolia?',
    options: [
      'Parasitismo obrigatório de sementes',
      'Mutualismo de dispersão (zoocoria por estocagem de pinhões)',
      'Amensalismo competitivo por luz'
    ],
    correctIndex: 1,
    explanation: 'Correto! Ao enterrar pinhões para consumo futuro, a gralha-azul garante a germinação de novas araucárias.'
  },
  quiz_stage_5: {
    title: 'Estação de Análise — Caatinga',
    question: 'Qual estratégia fisiológica do mandacaru (Cereus jamacaru) minimiza a transpiração no semiárido?',
    options: [
      'Metabolismo Ácido das Crassuláceas (CAM), abrindo estômatos à noite',
      'Aumento da área foliar plana durante o verão seco',
      'Gutação contínua ao meio-dia'
    ],
    correctIndex: 0,
    explanation: 'Isso mesmo! No metabolismo CAM, o CO₂ é fixado à noite quando a temperatura é menor e a umidade relativa é mais alta.'
  },
  quiz_stage_6: {
    title: 'Estação de Análise — Caverna Cárstica',
    question: 'Na ausência total de luz solar no interior das cavernas, como se sustenta a cadeia alimentar?',
    options: [
      'Fotossíntese infravermelha realizada por musgos cavernícolas',
      'Aporte alóctone de matéria orgânica, guano e decomposição fúngica',
      'Fixação direta de nitrogênio por estalactites calcárias'
    ],
    correctIndex: 1,
    explanation: 'Exato! Sem luz, fungos decompositores e invertebrados dependem da matéria orgânica trazida de fora e do guano de morcegos.'
  },
  quiz_stage_7: {
    title: 'Estação de Análise — Fontes Abissais',
    question: 'Qual processo substitui a fotossíntese como base energética nas fontes hidrotermais profundas?',
    options: [
      'Quimiossíntese bacteriana utilizando sulfeto de hidrogênio (H₂S)',
      'Fermentação lática de algas pardas abissais',
      'Bioluminescência autofágica de peixes abissais'
    ],
    correctIndex: 0,
    explanation: 'Brilhante! Bactérias quimiossintetizantes oxidam compostos de enxofre para fixar carbono orgânico na escuridão abissal.'
  },
  quiz_stage_8: {
    title: 'Estação Final — Campos Rupestres',
    question: 'Qual papel as micorrizas arbusculares desempenham nas plantas endêmicas dos Campos Rupestres?',
    options: [
      'Degradam a clorofila para reduzir o crescimento vegetal',
      'Ampliam a superfície de absorção de fósforo e água em solos pobres',
      'Impedem a germinação de espécies nativas'
    ],
    correctIndex: 1,
    explanation: 'Excelente! A simbiose micorrízica é vital para a nutrição mineral em solos quartzíticos rasos e oligotróficos.'
  }
};
