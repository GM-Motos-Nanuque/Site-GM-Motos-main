import { WorkshopService } from '../types';

export const WORKSHOP_SERVICES: WorkshopService[] = [
  {
    id: 'revisoes-periodicas',
    title: 'Revisões Periódicas por Quilometragem',
    description: 'Manutenção programada conforme o plano de fábrica Yamaha para preservar a vida útil do motor, garantir a segurança e manter a garantia.',
    details: [
      'Checagem e ajuste de folga de válvulas',
      'Verificação do sistema de injeção eletrônica e alimentação',
      'Inspeção do sistema de freios, pastilhas e fluídos',
      'Aperto de torque de segurança em todo o chassi',
      'Lubrificação de cabos e eixos'
    ],
    icon: 'CheckCircle2',
    badge: 'Essencial'
  },
  {
    id: 'troca-de-oleo',
    title: 'Troca de Óleo Yamalube e Filtros',
    description: 'Utilização exclusiva dos lubrificantes genuínos Yamalube com a viscosidade e especificações exatas recomendadas para cada motor Yamaha.',
    details: [
      'Óleos genuínos Yamalube 10W-40, 20W-50 e Sintéticos',
      'Substituição de filtro de óleo e filtro de ar de alta vazão',
      'Troca do anel de vedação do bujão',
      'Verificação do nível de fluido de arrefecimento'
    ],
    icon: 'Droplet',
    badge: 'Genuíno'
  },
  {
    id: 'diagnostico-eletronico',
    title: 'Diagnóstico Eletrônico e Injeção',
    description: 'Equipamentos de scanner modernos para leitura de sensores, mapa de injeção, histórico de falhas eletrônicas e telemetria.',
    details: [
      'Leitura de códigos de falha de injeção eletrônica',
      'Teste e limpeza ultrassônica de bicos injetores',
      'Regulagem de marcha lenta e sensor TPS',
      'Análise de bateria e sistema de carga/estator'
    ],
    icon: 'Cpu',
    badge: 'Tecnologia'
  },
  {
    id: 'freios-e-seguranca',
    title: 'Sistema de Freios e ABS',
    description: 'Inspeção minuciosa dos componentes vitais de frenagem para garantir resposta imediata e total segurança.',
    details: [
      'Troca e sangria de fluído de freio DOT 4/5.1',
      'Substituição de pastilhas e sapatas de freio',
      'Retífica e medição de empenamento de discos de freio',
      'Diagnóstico de sensores de roda ABS'
    ],
    icon: 'ShieldCheck'
  },
  {
    id: 'suspensao-e-pneus',
    title: 'Suspensão, Rodas e Pneus',
    description: 'Ajuste e reparo do conjunto de amortecimento dianteiro e traseiro para máxima aderência e estabilidade em curvas.',
    details: [
      'Troca de retentores e óleo hidráulico de bengalas/garfo invertido',
      'Revisão de links de suspensão Monocross',
      'Alinhamento e desempeno de rodas raiadas e liga leve',
      'Montagem e balanceamento de pneus'
    ],
    icon: 'Sliders'
  },
  {
    id: 'transmissao-e-relacao',
    title: 'Kit Relação e Transmissão CVT',
    description: 'Troca de corrente com retentor, coroa, pinhão e manutenção completa de roletes e correias de scooters.',
    details: [
      'Ajuste, limpeza e lubrificação de corrente com graxa de alta aderência',
      'Instalação de kits de relação reforçados com retentor O-Ring',
      'Limpeza de polias e substituição de correias de transmissão CVT',
      'Ajuste de embreagem e cabos de acionamento'
    ],
    icon: 'Activity'
  }
];

export const WORKSHOP_FAQS = [
  {
    question: 'Por que fazer a revisão da minha Yamaha na GM Motos em Nanuque?',
    answer: 'Na GM Motos sua motocicleta é cuidada por profissionais que conhecem a fundo as especificações técnicas, torques e tolerâncias mecânicas da linha Yamaha, utilizando lubrificantes Yamalube e ferramental adequado.'
  },
  {
    question: 'Com qual frequência devo trocar o óleo da minha moto?',
    answer: 'Em média, a cada 3.000 km ou 6 meses para uso urbano moderado (ou conforme o manual específico de cada modelo). A verificação periódica do nível com a vareta é recomendada semanalmente.'
  },
  {
    question: 'A GM Motos trabalha com encomendas de peças originais?',
    answer: 'Sim! Se você precisa de uma peça genuína Yamaha ou acessório específico que não esteja no estoque imediato, realizamos a encomenda direta com agilidade e total procedência.'
  },
  {
    question: 'Como agendar um horário na oficina?',
    answer: 'Basta enviar uma mensagem no nosso WhatsApp pelo número (33) 9926-8692 informando o modelo da moto, ano e o serviço desejado. Nossa equipe confirma o melhor dia e horário.'
  }
];
