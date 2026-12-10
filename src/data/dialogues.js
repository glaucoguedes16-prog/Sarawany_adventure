export const SARAWANY_EXPRESSIONS = [
  { id: 0, key: 'neutral', label: 'Neutra' },
  { id: 1, key: 'determined', label: 'Focada' },
  { id: 2, key: 'happy', label: 'Feliz' },
  { id: 3, key: 'surprised', label: 'Surpresa' },
  { id: 4, key: 'worried', label: 'Preocupada' },
  { id: 5, key: 'thinking', label: 'Pensativa' },
  { id: 6, key: 'excited', label: 'Empolgada' }
];

export const DIALOGUES_DATA = {
  stage0_intro: [
    {
      speaker: 'Sarawany',
      role: 'Estudante de Biologia • UEPB',
      isPlayer: true,
      expr: 6,
      text: 'Bom dia, Tancredo - Rocinha! Minha mochila de campo está pronta e meu gatinho já está me esperando na calçada.'
    },
    {
      speaker: 'Sarawany',
      role: 'Estudante de Biologia • UEPB',
      isPlayer: true,
      expr: 1,
      text: 'Hoje começo meu projeto de extensão da UEPB! Preciso reunir meus 3 itens da expedição, conversar com os moradores e me apresentar à Dra. Helena no Ponto Científico.'
    }
  ],
  stage0_dona_maria: [
    {
      speaker: 'Dona Maria',
      role: 'Guardiã da Horta Comunitária',
      isPlayer: false,
      portraitIndex: 8,
      playerExpr: 2,
      text: 'Bom dia, Sarawany! Que alegria ver você saindo cedo com essa mochila de pesquisadora da UEPB!'
    },
    {
      speaker: 'Sarawany',
      role: 'Estudante de Biologia • UEPB',
      isPlayer: true,
      portraitIndex: 8,
      expr: 2,
      text: 'Bom dia, Dona Maria! Sua horta comunitária aqui em Tancredo - Rocinha está cada dia mais verde e cheia de abelhas nativas.'
    },
    {
      speaker: 'Dona Maria',
      role: 'Guardiã da Horta Comunitária',
      isPlayer: false,
      portraitIndex: 8,
      playerExpr: 5,
      text: 'Deixei uma muda fresquinha de erva-cidreira no canteiro elevado ali adiante. Como você explicaria o valor dessa horta para o bairro?',
      choices: [
        {
          label: 'Ela une saber popular, plantas medicinais e abrigo para polinizadores urbanos!',
          expr: 6,
          scoreBonus: 40,
          healEn: 15,
          response: [
            {
              speaker: 'Dona Maria',
              role: 'Guardiã da Horta Comunitária',
              isPlayer: false,
              portraitIndex: 8,
              playerExpr: 6,
              text: 'Falou bonito demais, minha filha! A ciência ganha força quando respeita e caminha junto com a comunidade.'
            }
          ]
        },
        {
          label: 'Ajuda a melhorar o microclima da rua e reduz o calor entre as casas.',
          expr: 2,
          scoreBonus: 30,
          healEn: 10,
          response: [
            {
              speaker: 'Dona Maria',
              role: 'Guardiã da Horta Comunitária',
              isPlayer: false,
              portraitIndex: 8,
              playerExpr: 2,
              text: 'É verdade! Quem passa por aqui sempre sente o ar mais fresco perto dos canteiros.'
            }
          ]
        }
      ]
    }
  ],
  stage0_seu_chico: [
    {
      speaker: 'Seu Chico',
      role: 'Morador & Artesão Local',
      isPlayer: false,
      portraitIndex: 0,
      playerExpr: 0,
      text: 'E aí, Sarawany! Vi um sabiá-laranjeira cantando bem alto nas árvores da praça agora há pouco.'
    },
    {
      speaker: 'Sarawany',
      role: 'Estudante de Biologia • UEPB',
      isPlayer: true,
      portraitIndex: 0,
      expr: 3,
      text: 'Sério, Seu Chico?! O Turdus rufiventris é um ótimo bioindicador de arborização urbana. Vou usar minha Câmera Científica [4] para registrá-lo!'
    },
    {
      speaker: 'Seu Chico',
      role: 'Morador & Artesão Local',
      isPlayer: false,
      portraitIndex: 0,
      playerExpr: 2,
      text: 'Orgulho da nossa comunidade ver uma jovem cientista levando o nome de Tancredo - Rocinha para os laboratórios e trilhas do Brasil!'
    }
  ],
  stage0_lucas: [
    {
      speaker: 'Lucas',
      role: 'Agente Ambiental Comunitário',
      isPlayer: false,
      portraitIndex: 2,
      playerExpr: 1,
      text: 'Salve, Sarawany! Estamos mapeando as árvores frutíferas e os pontos de coleta seletiva aqui da avenida.'
    },
    {
      speaker: 'Lucas',
      role: 'Agente Ambiental Comunitário',
      isPlayer: false,
      portraitIndex: 2,
      playerExpr: 5,
      text: 'Qual estratégia você acha prioritária para conectar Tancredo - Rocinha às áreas verdes vizinhas?',
      choices: [
        {
          label: 'Criar corredores ecológicos com espécies nativas nas calçadas e praças.',
          expr: 1,
          scoreBonus: 40,
          healEn: 15,
          response: [
            {
              speaker: 'Lucas',
              role: 'Agente Ambiental Comunitário',
              isPlayer: false,
              portraitIndex: 2,
              playerExpr: 2,
              text: 'Perfeito! Isso permite o fluxo de aves, borboletas e sementes por toda a cidade. Boa expedição!'
            }
          ]
        },
        {
          label: 'Promover oficinas de educação ambiental nas escolas e associações do bairro.',
          expr: 6,
          scoreBonus: 35,
          healEn: 15,
          response: [
            {
              speaker: 'Lucas',
              role: 'Agente Ambiental Comunitário',
              isPlayer: false,
              portraitIndex: 2,
              playerExpr: 6,
              text: 'Com certeza! Quando os jovens conhecem a biodiversidade local, todos passam a proteger.'
            }
          ]
        }
      ]
    }
  ],
  stage0_dra_helena: [
    {
      speaker: 'Dra. Helena',
      role: 'Orientadora de Campo • UEPB',
      isPlayer: false,
      portraitIndex: 3,
      playerExpr: 1,
      text: 'Olá, Sarawany! O veículo da expedição UEPB já está estacionado logo ali adiante para partirmos rumo à Mata Atlântica.'
    },
    {
      speaker: 'Sarawany',
      role: 'Estudante de Biologia • UEPB',
      isPlayer: true,
      portraitIndex: 3,
      expr: 1,
      text: 'Estou reunindo meu Caderno de Campo UEPB, a Muda de Erva-Cidreira e a Carta de Expedição para validar o check-in científico!'
    },
    {
      speaker: 'Dra. Helena',
      role: 'Orientadora de Campo • UEPB',
      isPlayer: false,
      portraitIndex: 3,
      playerExpr: 2,
      text: 'Assim que coletar os 3 itens e concluir o Check-in no Ponto UEPB ao lado, siga até o ônibus da expedição e pressione [E] para iniciar a Fase 1!'
    }
  ],
  stage1_intro: [
    {
      speaker: 'Dra. Helena',
      role: 'Botânica Sênior • UEPB',
      isPlayer: false,
      portraitIndex: 3,
      playerExpr: 2,
      text: 'Bem-vinda à Trilha da Mata Atlântica, Sarawany! Saímos de Tancredo - Rocinha direto para uma das florestas mais biodiversas do planeta.'
    },
    {
      speaker: 'Sarawany',
      role: 'Bióloga de Campo',
      isPlayer: true,
      portraitIndex: 3,
      expr: 6,
      text: 'Olha a umidade do sub-bosque! Vou coletar pteridófitas, bromélias epífitas e fotografar a borboleta Morpho-Violeta com minha Câmera [4].'
    },
    {
      speaker: 'Dra. Helena',
      role: 'Botânica Sênior • UEPB',
      isPlayer: false,
      portraitIndex: 3,
      playerExpr: 5,
      text: 'Antes de seguir pela trilha, lembre-se: como as bromélias epífitas obtêm água sem prejudicar a árvore?',
      choices: [
        {
          label: 'Armazenam água da chuva em suas folhas em roseta e absorvem nutrientes por escamas.',
          expr: 2,
          scoreBonus: 35,
          response: [
            {
              speaker: 'Dra. Helena',
              role: 'Botânica Sênior • UEPB',
              isPlayer: false,
              portraitIndex: 3,
              playerExpr: 2,
              text: 'Excelente raciocínio ecológico! Colete 3 amostras e valide seus dados na Estação LAB BIO.'
            }
          ]
        },
        {
          label: 'Vou examiná-las com minha Lupa Botânica 20x durante a coleta!',
          expr: 1,
          scoreBonus: 25,
          response: [
            {
              speaker: 'Dra. Helena',
              role: 'Botânica Sênior • UEPB',
              isPlayer: false,
              portraitIndex: 3,
              playerExpr: 2,
              text: 'Ótima postura científica! A observação direta em campo revela detalhes incríveis.'
            }
          ]
        }
      ]
    }
  ],
  stage2_intro: [
    {
      speaker: 'Dr. Marcos',
      role: 'Biólogo Marinho',
      isPlayer: false,
      portraitIndex: 5,
      playerExpr: 1,
      text: 'Cuidado com a maré alta no manguezal, Sarawany! Observe como os rizóforos do mangue-vermelho sustentam todo o estuário.'
    },
    {
      speaker: 'Sarawany',
      role: 'Bióloga de Campo',
      isPlayer: true,
      portraitIndex: 5,
      expr: 1,
      text: 'Incrível! Vou coletar amostras de água estuarina e fotografar os caranguejos chama-maré antes de seguir para a estação.'
    }
  ],
  stage3_intro: [
    {
      speaker: 'Tainá',
      role: 'Ecóloga de Dossel',
      isPlayer: false,
      portraitIndex: 6,
      playerExpr: 3,
      text: 'Na Amazônia alagada, cada estrato da floresta abriga micro-habitats únicos. Observe as rãs aposemáticas no sub-bosque!'
    },
    {
      speaker: 'Sarawany',
      role: 'Bióloga de Campo',
      isPlayer: true,
      portraitIndex: 6,
      expr: 5,
      text: 'Essas cores vibrantes alertam predadores sobre suas toxinas cutâneas. Vou amostrar o eDNA da água e registrar a biodiversidade do igapó.'
    }
  ],
  stage4_intro: [
    {
      speaker: 'Prof. Arthur',
      role: 'Ornitólogo',
      isPlayer: false,
      portraitIndex: 7,
      playerExpr: 2,
      text: 'Escute o chamado da gralha-azul entre as araucárias! Ela é a principal dispersora de pinhões desta floresta.'
    },
    {
      speaker: 'Sarawany',
      role: 'Bióloga de Campo',
      isPlayer: true,
      portraitIndex: 7,
      expr: 2,
      text: 'Vou documentar essa relação mutualística e coletar amostras fúngicas e botânicas na trilha.'
    }
  ],
  stage5_intro: [
    {
      speaker: 'Profa. Clara',
      role: 'Ecofisiologista',
      isPlayer: false,
      portraitIndex: 4,
      playerExpr: 1,
      text: 'O sol do sertão exige eficiência hídrica máxima. Note como o mandacaru e o umbuzeiro conservam água.'
    },
    {
      speaker: 'Sarawany',
      role: 'Bióloga de Campo',
      isPlayer: true,
      portraitIndex: 4,
      expr: 4,
      text: 'Cuidado com os espinhos das cactáceas! Vou coletar sementes e analisar o metabolismo CAM na estação.'
    }
  ],
  stage6_intro: [
    {
      speaker: 'Dr. Heitor',
      role: 'Espeleobiólogo',
      isPlayer: false,
      portraitIndex: 9,
      playerExpr: 3,
      text: 'Aqui dentro não há luz solar, mas os fungos Mycena iluminam o caminho enquanto reciclam a matéria orgânica.'
    },
    {
      speaker: 'Sarawany',
      role: 'Bióloga de Campo',
      isPlayer: true,
      portraitIndex: 9,
      expr: 3,
      text: 'Olha esses fósseis de amonite nas rochas calcárias! Um registro geológico fascinante.'
    }
  ],
  stage7_intro: [
    {
      speaker: 'Dra. Íris',
      role: 'Microbiologista',
      isPlayer: false,
      portraitIndex: 10,
      playerExpr: 5,
      text: 'Estamos na estação submersa junto às fontes hidrotermais. Aqui a vida prospera por quimiossíntese!'
    },
    {
      speaker: 'Sarawany',
      role: 'Bióloga de Campo',
      isPlayer: true,
      portraitIndex: 10,
      expr: 1,
      text: 'Vou coletar amostras de eDNA termofílico e registrar os mexilhões simbióticos.'
    }
  ],
  stage8_intro: [
    {
      speaker: 'Dra. Sofia',
      role: 'Diretora Científica',
      isPlayer: false,
      portraitIndex: 11,
      playerExpr: 6,
      text: 'Você chegou aos Campos Rupestres, Sarawany! Complete esta última coleta e valide sua síntese ecológica na estação final.'
    },
    {
      speaker: 'Sarawany',
      role: 'Bióloga de Campo',
      isPlayer: true,
      portraitIndex: 11,
      expr: 6,
      text: 'Desde minha saída de Tancredo - Rocinha até aqui, cada bioma revelou conexões extraordinárias. Vamos concluir a expedição!'
    }
  ]
};
