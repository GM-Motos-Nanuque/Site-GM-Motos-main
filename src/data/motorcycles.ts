import { Motorcycle } from '../types';

export const MOTORCYCLES_DATA: Motorcycle[] = [
  // ==========================================
  // 1. CICLOMOTOR
  // ==========================================
  {
    slug: 'neos-connected',
    name: 'Neos Connected',
    fullName: 'Yamaha Neos Connected',
    category: 'Ciclomotor',
    tagline: 'A mobilidade elétrica inteligente, silenciosa e 100% conectada para o seu dia a dia em Nanuque.',
    description: 'O ciclomotor elétrico da Yamaha projetado para o deslocamento urbano limpo, com bateria removível de íons de lítio e conectividade inteligente via aplicativo Y-Connect.',
    overview: [
      'A Yamaha Neos Connected inaugura uma nova era de mobilidade urbana em Nanuque. Com motor elétrico integrado à roda traseira, oferece aceleração linear suave, silêncio absoluto na condução e emissão zero de poluentes.',
      'Sua bateria de íons de lítio é portátil e pode ser recarregada facilmente em qualquer tomada convencional residencial ou comercial, garantindo praticidade máxima para idas ao trabalho, faculdade e compromissos urbanos.',
      'Com o aplicativo Y-Connect, você monitora o status da bateria, autonomia restante, histórico de trajetos e notificações de chamadas e mensagens diretamente na tela do seu smartphone.'
    ],
    idealFor: 'Deslocamentos urbanos em Nanuque, quem busca economia extrema de energia, zero custo com combustível e operação silenciosa e prática.',
    cylinderCapacity: 'Elétrico',
    engineType: 'Motor Elétrico de Excitação Síncrona no Cubo Traseiro',
    power: 'Potência nominal contínua de 2,3 kW (aprox. 3,1 cv)',
    torque: '13,6 kgf.m a 400 rpm (torque instantâneo)',
    brakes: 'Disco Dianteiro / Tambor Traseiro',
    startingSystem: 'Elétrica / Botão Start com Smart Key',
    fuelCapacity: 'Bateria de Íons de Lítio 50,4V / 19,2 Ah (Removível)',
    weight: '98 kg (com bateria)',
    connected: true,
    isNew: true,
    featured: true,
    mainImage: '/images/motos/neos-e-azul.webp',
    galleryImages: [
      '/images/motos/neos-e-azul.webp',
      '/images/motos/neos-e-branco.webp',
      '/images/motos/neos-e-preto.webp'
    ],
    colors: [
      { name: 'Racing Blue (Azul)', hex: '#002B7F', image: '/images/motos/neos-e-azul.webp' },
      { name: 'Milky White (Branco Pérola)', hex: '#F2F2F7', image: '/images/motos/neos-e-branco.webp' },
      { name: 'Midnight Black (Preto Metálico)', hex: '#1C1C1E', image: '/images/motos/neos-e-preto.webp' }
    ],
    highlights: [
      {
        title: 'Bateria Portátil Removível',
        description: 'Recarregue em qualquer tomada residencial comum de 110V ou 220V em sua casa ou escritório em Nanuque.',
        iconName: 'BatteryCharging',
        category: 'Tecnologia'
      },
      {
        title: 'Conectividade Y-Connect',
        description: 'Acompanhe pelo celular nível de carga, autonomia estimada, localização de estacionamento e lembretes.',
        iconName: 'Smartphone',
        category: 'Conectividade'
      },
      {
        title: 'Dois Modos de Pilotagem',
        description: 'Modo STD para desempenho urbano dinâmico e Modo ECO para máxima autonomia da bateria.',
        iconName: 'Sliders',
        category: 'Motor'
      },
      {
        title: 'Chave Presencial Smart Key',
        description: 'Ligue o veículo e acesse o compartimento sob o assento sem precisar tirar a chave do bolso.',
        iconName: 'Key',
        category: 'Conforto'
      }
    ],
    specifications: [
      {
        title: 'Motorização & Bateria',
        items: [
          { label: 'Tipo de Motor', value: 'Motor elétrico síncrono acoplado ao cubo' },
          { label: 'Potência Máxima', value: '2,3 kW' },
          { label: 'Torque Máximo', value: '13,6 kgf.m instantâneo' },
          { label: 'Tipo de Bateria', value: 'Íons de Lítio (removível com alça de transporte)' },
          { label: 'Tempo Médio de Recarga', value: 'Aproximadamente 8 a 9 horas para 100%' }
        ]
      },
      {
        title: 'Chassi & Dimensões',
        items: [
          { label: 'Tipo de Chassi', value: 'Underbone tubular em aço' },
          { label: 'Comprimento x Largura x Altura', value: '1.875 mm x 695 mm x 1.120 mm' },
          { label: 'Altura do Assento', value: '795 mm' },
          { label: 'Peso Líquido', value: '98 kg' }
        ]
      },
      {
        title: 'Suspensão & Freios',
        items: [
          { label: 'Suspensão Dianteira', value: 'Garfo telescópico hidráulico' },
          { label: 'Suspensão Traseira', value: 'Monomortecedor com braço oscilante' },
          { label: 'Freio Dianteiro', value: 'Disco hidráulico' },
          { label: 'Freio Traseiro', value: 'Tambor mecânico' },
          { label: 'Pneu Dianteiro / Traseiro', value: '110/70-13M/C e 130/70-13M/C' }
        ]
      }
    ],
    seoTitle: 'Yamaha Neos Connected em Nanuque MG | Ciclomotor Elétrico GM Motos',
    seoDescription: 'Conheça o ciclomotor elétrico Yamaha Neos Connected na GM Motos em Nanuque-MG. 100% elétrico, bateria removível, conectividade Y-Connect e consulte condições no WhatsApp.',
    whatsappMessage: 'Olá! Vi a Yamaha Neos Connected no site da GM Motos e gostaria de consultar as condições disponíveis.',
    relatedSlugs: ['zr-hybrid-connected', 'fluo-abs-hybrid-connected']
  },

  // ==========================================
  // 2. SCOOTER
  // ==========================================
  {
    slug: 'zr-hybrid-connected',
    name: 'Yamaha ZR Hybrid Connected',
    fullName: 'Yamaha ZR Hybrid Connected 125',
    category: 'Scooter',
    tagline: 'Design esportivo afiado com assistência elétrica híbrida e conectividade Y-Connect.',
    description: 'Scooter moderno de 125cc equipado com sistema híbrido Smart Motor Generator (SMG), Stop & Start inteligente e visual marcante inspirado nas pistas.',
    overview: [
      'A Yamaha ZR Hybrid Connected redefine a categoria de scooters compactos em Nanuque, aliando a esportividade visual da Yamaha com a mais alta eficiência do sistema híbrido com assistência elétrica.',
      'O sistema Smart Motor Generator (SMG) atua auxiliando o motor a combustão nas arrancadas e retomadas, proporcionando arrancadas mais ágeis no trânsito urbano com economia expressiva de combustível.',
      'Com conectividade Y-Connect, painel digital multifunção e espaço sob o banco, a ZR é a companheira ideal para quem busca estilo e agilidade no trânsito de Nanuque.'
    ],
    idealFor: 'Quem quer um scooter moderno com visual agressivo esportivo, tecnologia híbrida de ponta e facilidade do câmbio automático CVT.',
    cylinderCapacity: '125 cc',
    engineType: 'Monocilíndrico 4 tempos, SOHC, refrigerado a ar, tecnologia Blue Core Híbrida',
    power: '8,2 cv a 6.500 rpm',
    torque: '1,0 kgf.m a 5.000 rpm',
    brakes: 'Disco Dianteiro / Tambor com UBS',
    startingSystem: 'Elétrica / Smart Motor Generator',
    fuelCapacity: '5,2 Litros',
    weight: '99 kg',
    connected: true,
    isNew: true,
    featured: true,
    mainImage: '/images/motos/zr-hybrid-magma-red.webp',
    galleryImages: [
      '/images/motos/zr-hybrid-magma-red.webp',
      '/images/motos/zr-hybrid-midnight-black.webp',
      '/images/motos/zr-hybrid-moon-silver.webp'
    ],
    colors: [
      { name: 'Magma Red (Vermelho)', hex: '#B71C1C', image: '/images/motos/zr-hybrid-magma-red.webp' },
      { name: 'Midnight Black (Preto Fosco)', hex: '#212121', image: '/images/motos/zr-hybrid-midnight-black.webp' },
      { name: 'Moon Silver (Prata Fosco)', hex: '#B0BEC5', image: '/images/motos/zr-hybrid-moon-silver.webp' }
    ],
    highlights: [
      {
        title: 'Tecnologia Híbrida SMG',
        description: 'O motor gerador elétrico fornece torque adicional nas saídas dos semáforos e subidas.',
        iconName: 'Zap',
        category: 'Tecnologia'
      },
      {
        title: 'Sistema Stop & Start',
        description: 'Desliga automaticamente o motor em paradas e religa instantaneamente ao acelerar.',
        iconName: 'Activity',
        category: 'Tecnologia'
      },
      {
        title: 'Conectividade Y-Connect',
        description: 'Alertas de manutenção, voltagem de bateria, consumo médio e pareamento com smartphone.',
        iconName: 'Smartphone',
        category: 'Conectividade'
      },
      {
        title: 'Transmissão Automática CVT',
        description: 'Basta acelerar e frear, sem necessidade de troca de marchas ou acionamento de embreagem.',
        iconName: 'ShieldCheck',
        category: 'Conforto'
      }
    ],
    specifications: [
      {
        title: 'Motor & Desempenho',
        items: [
          { label: 'Cilindrada', value: '125 cc' },
          { label: 'Tipo', value: 'Monocilíndrico, 4 tempos, SOHC, 2 válvulas, refrigeração a ar' },
          { label: 'Alimentação', value: 'Injeção Eletrônica' },
          { label: 'Câmbio', value: 'Automático CVT' }
        ]
      },
      {
        title: 'Chassi & Suspensão',
        items: [
          { label: 'Suspensão Dianteira', value: 'Garfo telescópico' },
          { label: 'Suspensão Traseira', value: 'Motor-balança com monoamortecedor' },
          { label: 'Freio Dianteiro', value: 'Disco hidráulico' },
          { label: 'Freio Traseiro', value: 'Tambor mecânico com UBS' }
        ]
      },
      {
        title: 'Capacidades & Dimensões',
        items: [
          { label: 'Tanque de Combustível', value: '5,2 Litros' },
          { label: 'Peso em Ordem de Marcha', value: '99 kg' },
          { label: 'Altura do Assento', value: '780 mm' }
        ]
      }
    ],
    seoTitle: 'Yamaha ZR Hybrid Connected em Nanuque MG | Scooter GM Motos',
    seoDescription: 'Conheça a Yamaha ZR Hybrid Connected na GM Motos em Nanuque-MG. Motor 125cc híbrido, conectividade Y-Connect e consulte condições pelo WhatsApp.',
    whatsappMessage: 'Olá! Vi a Yamaha ZR Hybrid Connected no site da GM Motos e gostaria de consultar as condições disponíveis.',
    relatedSlugs: ['fluo-abs-hybrid-connected', 'aerox-abs-connected', 'nmax-abs-connected']
  },

  {
    slug: 'fluo-abs-hybrid-connected',
    name: 'Fluo ABS Hybrid Connected',
    fullName: 'Yamaha Fluo ABS Hybrid Connected 125',
    category: 'Scooter',
    tagline: 'Praticidade total com freio ABS, Smart Key, sistema híbrido e abastecimento frontal inteligente.',
    description: 'A scooter urbana mais completa da categoria 125cc, com freio ABS de série na dianteira, chave presencial Smart Key, bocal de combustível externo e conectividade Y-Connect.',
    overview: [
      'A Yamaha Fluo ABS Hybrid Connected é a escolha perfeita para os motociclistas de Nanuque que priorizam praticidade, segurança e economia no cotidiano.',
      'Seu grande diferencial é o abastecimento externo frontal, permitindo encher o tanque sem abrir o banco, além do freio ABS na roda dianteira que evita o travamento em frenagens bruscas.',
      'O sistema híbrido com assistência elétrica proporciona partidas silenciosas e arrancadas eficientes, complementado pelo sistema Stop & Start e amplo porta-capacetes sob o assento.'
    ],
    idealFor: 'Uso urbano diário, iniciantes no motociclismo e quem busca o máximo de conveniência, segurança com ABS e chave presencial.',
    cylinderCapacity: '125 cc',
    engineType: 'Monocilíndrico 4 tempos, SOHC, refrigerado a ar, Blue Core Híbrido',
    power: '9,5 cv a 8.000 rpm',
    torque: '1,0 kgf.m a 5.500 rpm',
    brakes: 'Disco com ABS Dianteiro / Tambor',
    startingSystem: 'Elétrica / Smart Motor Generator',
    fuelCapacity: '4,2 Litros (abastecimento frontal)',
    weight: '102 kg',
    connected: true,
    isNew: true,
    featured: true,
    mainImage: '/images/motos/fluo-matt-green.webp',
    galleryImages: [
      '/images/motos/fluo-matt-green.webp',
      '/images/motos/fluo-matt-black.webp',
      '/images/motos/fluo-titanium-gray.webp'
    ],
    colors: [
      { name: 'Matt Green (Verde Fosco)', hex: '#2E3B2C', image: '/images/motos/fluo-matt-green.webp' },
      { name: 'Matt Black (Preto Fosco)', hex: '#1C1C1E', image: '/images/motos/fluo-matt-black.webp' },
      { name: 'Titanium Gray (Cinza Titânio)', hex: '#757575', image: '/images/motos/fluo-titanium-gray.webp' }
    ],
    highlights: [
      {
        title: 'Freio ABS na Dianteira',
        description: 'Segurança absoluta contra o travamento da roda dianteira em pisos molhados ou frenagens de emergência.',
        iconName: 'ShieldCheck',
        category: 'Segurança'
      },
      {
        title: 'Smart Key Presencial',
        description: 'Partida por botão e travamento de compartimentos sem precisar tirar a chave do bolso.',
        iconName: 'Key',
        category: 'Conforto'
      },
      {
        title: 'Abastecimento Frontal',
        description: 'Abasteça no posto de combustível sem precisar descer do veículo ou levantar o assento.',
        iconName: 'Fuel',
        category: 'Conforto'
      },
      {
        title: 'Porta-Objetos 25L',
        description: 'Espaço sob o banco comporta capacete fechado e itens pessoais com tranquilidade.',
        iconName: 'Package',
        category: 'Conforto'
      }
    ],
    specifications: [
      {
        title: 'Motor & Sistema Híbrido',
        items: [
          { label: 'Cilindrada', value: '125 cc' },
          { label: 'Potência', value: '9,5 cv a 8.000 rpm' },
          { label: 'Torque', value: '1,0 kgf.m a 5.500 rpm' },
          { label: 'Câmbio', value: 'CVT Automático' },
          { label: 'Combustível', value: 'Gasolina' }
        ]
      },
      {
        title: 'Freios & Pneus',
        items: [
          { label: 'Freio Dianteiro', value: 'Disco hidráulico com ABS' },
          { label: 'Freio Traseiro', value: 'Tambor mecânico' },
          { label: 'Pneu Dianteiro', value: '100/90-12 59J Tubeless' },
          { label: 'Pneu Traseiro', value: '110/90-12 64J Tubeless' }
        ]
      },
      {
        title: 'Dimensões & Peso',
        items: [
          { label: 'Comprimento Total', value: '1.860 mm' },
          { label: 'Largura Total', value: '685 mm' },
          { label: 'Peso em Ordem de Marcha', value: '102 kg' },
          { label: 'Tanque', value: '4,2 L' }
        ]
      }
    ],
    seoTitle: 'Yamaha Fluo ABS Hybrid Connected em Nanuque MG | GM Motos',
    seoDescription: 'Conheça a Yamaha Fluo ABS Hybrid Connected na GM Motos em Nanuque-MG. Freio ABS, Smart Key, tecnologia híbrida e fale no WhatsApp com nossa equipe.',
    whatsappMessage: 'Olá! Vi a Yamaha Fluo ABS Hybrid Connected no site da GM Motos e gostaria de consultar as condições disponíveis.',
    relatedSlugs: ['zr-hybrid-connected', 'nmax-abs-connected', 'aerox-abs-connected']
  },

  {
    slug: 'aerox-abs-connected',
    name: 'Aerox ABS Connected',
    fullName: 'Yamaha Aerox ABS Connected 155',
    category: 'Scooter',
    tagline: 'O scooter supersportivo com motor R-Series VVA de 155cc, controle de tração e visual agressivo.',
    description: 'Design supersport com motor 155cc refrigerado a líquido derivado da R15 com comando de válvulas variável VVA, freio ABS, controle de tração (TCS) e conectividade Y-Connect.',
    overview: [
      'A Yamaha Aerox ABS Connected chega para quem quer a praticidade de um scooter sem abrir mão do DNA de corrida e esportividade pura da Yamaha.',
      'Equipada com o renomado motor 155cc com refrigeração líquida e atuação de VVA (Variable Valve Actuation), a Aerox entrega acelerações vigorosas em todas as faixas de rotação.',
      'Sua estrutura esportiva traz rodas largas aro 14, suspensão traseira com reservatório de gás pressurizado, freios ABS e o controle de tração TCS para segurança máxima mesmo em piso escorregadio.'
    ],
    idealFor: 'Motociclistas que desejam alto desempenho esportivo em um formato scooter, tecnologia de ponta e dirigibilidade precisa.',
    cylinderCapacity: '155 cc',
    engineType: 'Monocilíndrico 4 tempos, SOHC, 4 válvulas, refrigeração líquida, tecnologia VVA',
    power: '15,4 cv a 8.000 rpm',
    torque: '1,4 kgf.m a 6.500 rpm',
    brakes: 'Disco com ABS Dianteiro / Tambor',
    startingSystem: 'Elétrica / Smart Motor Generator',
    fuelCapacity: '5,5 Litros',
    weight: '126 kg',
    connected: true,
    isNew: true,
    featured: true,
    mainImage: '/images/motos/aerox-moon-silver.webp',
    galleryImages: [
      '/images/motos/aerox-moon-silver.webp',
      '/images/motos/aerox-racing-blue.webp',
      '/images/motos/aerox-midnight-black.webp'
    ],
    colors: [
      { name: 'Moon Silver (Prata)', hex: '#9E9E9E', image: '/images/motos/aerox-moon-silver.webp' },
      { name: 'Racing Blue (Azul Metálico)', hex: '#002B7F', image: '/images/motos/aerox-racing-blue.webp' },
      { name: 'Midnight Black (Preto Metálico)', hex: '#1C1C1E', image: '/images/motos/aerox-midnight-black.webp' }
    ],
    highlights: [
      {
        title: 'Motor 155cc com VVA',
        description: 'Válvulas de abertura variável garantem força em baixas rotações e potência máxima em altas rotações.',
        iconName: 'Cpu',
        category: 'Motor'
      },
      {
        title: 'Controle de Tração (TCS)',
        description: 'Impede a perda de aderência da roda traseira em arrancadas fortes ou asfalto molhado.',
        iconName: 'Sliders',
        category: 'Segurança'
      },
      {
        title: 'Suspensão com Sub-Tanque de Gás',
        description: 'Amortecedores traseiros de alto desempenho com reservatório externo de gás para maior estabilidade.',
        iconName: 'Activity',
        category: 'Suspensão'
      },
      {
        title: 'Conectividade Y-Connect',
        description: 'Painel digital totalmente integrado ao smartphone com notificações e telemetria de consumo.',
        iconName: 'Smartphone',
        category: 'Conectividade'
      }
    ],
    specifications: [
      {
        title: 'Motorização',
        items: [
          { label: 'Cilindrada', value: '155 cc' },
          { label: 'Potência Máxima', value: '15,4 cv a 8.000 rpm' },
          { label: 'Torque Máximo', value: '1,4 kgf.m a 6.500 rpm' },
          { label: 'Refrigeração', value: 'Líquida' },
          { label: 'Tecnologia', value: 'VVA (Comando de Válvulas Variável)' }
        ]
      },
      {
        title: 'Segurança & Freios',
        items: [
          { label: 'Freio Dianteiro', value: 'Disco hidráulico de 230 mm com ABS' },
          { label: 'Freio Traseiro', value: 'Tambor mecânico' },
          { label: 'Assistência Eletrônica', value: 'Controle de Tração (TCS)' },
          { label: 'Pneus', value: 'Dianteiro 110/80-14M/C e Traseiro 140/70-14M/C' }
        ]
      },
      {
        title: 'Chassi & Dimensões',
        items: [
          { label: 'Tanque', value: '5,5 L' },
          { label: 'Peso em Ordem de Marcha', value: '126 kg' },
          { label: 'Altura do Assento', value: '790 mm' }
        ]
      }
    ],
    seoTitle: 'Yamaha Aerox ABS Connected em Nanuque MG | Maxi Scooter GM Motos',
    seoDescription: 'Conheça a Yamaha Aerox ABS Connected na GM Motos em Nanuque-MG. Motor 155cc VVA, controle de tração, ABS e fale no WhatsApp para consultar condições.',
    whatsappMessage: 'Olá! Vi a Yamaha Aerox ABS Connected no site da GM Motos e gostaria de consultar as condições disponíveis.',
    relatedSlugs: ['nmax-abs-connected', 'r15-abs', 'xmax-300-connected']
  },

  {
    slug: 'nmax-abs-connected',
    name: 'NMAX ABS Connected',
    fullName: 'Yamaha NMAX 160 ABS Connected',
    category: 'Scooter',
    tagline: 'O maxi-scooter mais vendido e premiado do Brasil, agora conectado, seguro e sofisticado.',
    description: 'Motor 160cc com comando variável VVA e refrigeração líquida, freios a disco com ABS nas duas rodas, controle de tração TCS, chave Smart Key e suspensão traseira ajustável.',
    overview: [
      'A Yamaha NMAX ABS Connected é o padrão de referência em sofisticação, desempenho e conforto no mercado de scooters.',
      'Seu motor de 160cc refrigerado a líquido entrega excelente aceleração com total economia graças ao comando VVA, sendo ideal tanto para rodar com agilidade em Nanuque quanto para pegar rodovias da região.',
      'Conta com freios a disco com ABS independente nas duas rodas, controle de tração TCS de série, suspensão traseira ajustável em dois níveis, tomada 12V e aplicativo Y-Connect integrado.'
    ],
    idealFor: 'Mobilidade executiva, conforto em viagens intermunicipais curtas e máxima segurança ativa com ABS nas duas rodas.',
    cylinderCapacity: '155 cc',
    engineType: 'Monocilíndrico 4 tempos, SOHC, 4 válvulas, refrigeração líquida, VVA Blue Core',
    power: '15,4 cv a 8.000 rpm',
    torque: '1,4 kgf.m a 6.500 rpm',
    brakes: 'Discos com ABS nas 2 Rodas',
    startingSystem: 'Elétrica / Smart Key com botão start',
    fuelCapacity: '7,1 Litros',
    weight: '131 kg',
    connected: true,
    featured: true,
    mainImage: '/images/motos/nmax-magma-brown.webp',
    galleryImages: [
      '/images/motos/nmax-magma-brown.webp',
      '/images/motos/nmax-racing-blue.webp',
      '/images/motos/nmax-solar-red.webp'
    ],
    colors: [
      { name: 'Magma Brown (Marrom Metálico)', hex: '#4E3629', image: '/images/motos/nmax-magma-brown.webp' },
      { name: 'Racing Blue (Azul Metálico)', hex: '#0D214F', image: '/images/motos/nmax-racing-blue.webp' },
      { name: 'Solar Red (Vermelho Sólido)', hex: '#B71C1C', image: '/images/motos/nmax-solar-red.webp' }
    ],
    highlights: [
      {
        title: 'ABS nas Duas Rodas',
        description: 'Freios a disco na frente e atrás com sistema antitravamento ABS independente em ambos os eixos.',
        iconName: 'ShieldCheck',
        category: 'Segurança'
      },
      {
        title: 'Controle de Tração TCS',
        description: 'Segurança eletrônica que monitora a aceleração e impede derrapagens da roda traseira.',
        iconName: 'Sliders',
        category: 'Segurança'
      },
      {
        title: 'Suspensão Traseira Ajustável',
        description: 'Ajuste manual da pré-carga da mola em dois níveis para pilotar sozinho ou com garupa e bagagem.',
        iconName: 'Sliders',
        category: 'Suspensão'
      },
      {
        title: 'Chave Presencial Smart Key',
        description: 'Ligue o motor, trave o guidão e abra o tanque ou assento por aproximação.',
        iconName: 'Key',
        category: 'Conforto'
      }
    ],
    specifications: [
      {
        title: 'Motor & Transmissão',
        items: [
          { label: 'Cilindrada Real', value: '155 cc' },
          { label: 'Potência Máxima', value: '15,4 cv a 8.000 rpm' },
          { label: 'Torque Máximo', value: '1,4 kgf.m a 6.500 rpm' },
          { label: 'Comando', value: 'SOHC com sistema VVA de 4 válvulas' },
          { label: 'Câmbio', value: 'Automático CVT' }
        ]
      },
      {
        title: 'Freios & Rodas',
        items: [
          { label: 'Freio Dianteiro', value: 'Disco de 230 mm com ABS' },
          { label: 'Freio Traseiro', value: 'Disco de 230 mm com ABS' },
          { label: 'Pneu Dianteiro', value: '110/70-13M/C 48P' },
          { label: 'Pneu Traseiro', value: '130/70-13M/C 63P' }
        ]
      },
      {
        title: 'Capacidades',
        items: [
          { label: 'Tanque de Combustível', value: '7,1 Litros' },
          { label: 'Espaço Sob o Assento', value: '25 Litros (comporta capacete integral)' },
          { label: 'Peso em Ordem de Marcha', value: '131 kg' }
        ]
      }
    ],
    seoTitle: 'Yamaha NMAX ABS Connected em Nanuque MG | Maxi Scooter GM Motos',
    seoDescription: 'Conheça a Yamaha NMAX ABS Connected na GM Motos em Nanuque-MG. ABS nas duas rodas, controle de tração TCS, Smart Key e consulte condições pelo WhatsApp.',
    whatsappMessage: 'Olá! Vi a Yamaha NMAX ABS Connected no site da GM Motos e gostaria de consultar as condições disponíveis.',
    relatedSlugs: ['aerox-abs-connected', 'xmax-300-connected', 'fluo-abs-hybrid-connected']
  },

  {
    slug: 'xmax-300-connected',
    name: 'XMAX 300 Connected',
    fullName: 'Yamaha XMAX 300 Connected',
    category: 'Scooter',
    tagline: 'O scooter premium de alta cilindrada com painel TFT Garmin, conectividade total e luxo.',
    description: 'Motor 300cc Blue Core refrigerado a líquido, tela TFT com navegação integrada Garmin, controle de tração TCS, freios ABS e iluminação full LED em formato X.',
    overview: [
      'A Yamaha XMAX 300 Connected eleva a experiência de pilotagem a um nível supremo de conforto, sofisticação e tecnologia para Nanuque e viagens por todo o Brasil.',
      'Equipada com um vigoroso motor de 292cc de 27,6 cv, a XMAX oferece respostas imediatas na estrada com estabilidade exemplar e cruzeiro relaxado.',
      'Sua cabine conta com tela TFT colorida conectada ao smartphone, suporte a navegação curva-a-curva Garmin, para-brisa e guidão ajustáveis, e generoso porta-malas iluminado que acomoda dois capacetes fechados.'
    ],
    idealFor: 'Viagens, turismo e deslocamento executivo premium com máxima tecnologia, espaço e proteção aerodinâmica.',
    cylinderCapacity: '292 cc',
    engineType: 'Monocilíndrico 4 tempos, SOHC, 4 válvulas, refrigeração líquida',
    power: '27,6 cv a 7.250 rpm',
    torque: '2,9 kgf.m a 5.750 rpm',
    brakes: 'Discos com ABS nas 2 Rodas',
    startingSystem: 'Elétrica / Smart Key',
    fuelCapacity: '13,2 Litros',
    weight: '181 kg',
    connected: true,
    isNew: true,
    featured: true,
    mainImage: '/images/motos/xmax-x-black.webp',
    galleryImages: [
      '/images/motos/xmax-x-black.webp',
      '/images/motos/xmax-magma-brown.webp'
    ],
    colors: [
      { name: 'X-Black (Preto Fosco)', hex: '#1F1F1F', image: '/images/motos/xmax-x-black.webp' },
      { name: 'Magma Brown (Marrom Metálico)', hex: '#4E3629', image: '/images/motos/xmax-magma-brown.webp' }
    ],
    highlights: [
      {
        title: 'Painel TFT com Navegação Garmin',
        description: 'Visualização de mapas e instruções de rota curva-a-curva Garmin diretamente no painel digital.',
        iconName: 'Navigation',
        category: 'Painel'
      },
      {
        title: 'Motor 300cc de 27,6 cv',
        description: 'Potência de sobra para ultrapassagens seguras e velocidade de cruzeiro suave em rodovias.',
        iconName: 'Zap',
        category: 'Motor'
      },
      {
        title: 'Espaço para 2 Capacetes',
        description: 'Porta-malas sob o banco com luz interna LED que acomoda tranquilamente 2 capacetes integrais.',
        iconName: 'Package',
        category: 'Conforto'
      },
      {
        title: 'Controle de Tração & ABS',
        description: 'Eletrônica avançada para manter estabilidade e evitar perdas de tração em qualquer condição climática.',
        iconName: 'ShieldCheck',
        category: 'Segurança'
      }
    ],
    specifications: [
      {
        title: 'Motor & Performance',
        items: [
          { label: 'Cilindrada', value: '292 cc' },
          { label: 'Potência', value: '27,6 cv a 7.250 rpm' },
          { label: 'Torque', value: '2,9 kgf.m a 5.750 rpm' },
          { label: 'Alimentação', value: 'Injeção Eletrônica' },
          { label: 'Refrigeração', value: 'Líquida' }
        ]
      },
      {
        title: 'Freios & Rodas',
        items: [
          { label: 'Freio Dianteiro', value: 'Disco hidráulico de 267 mm com ABS' },
          { label: 'Freio Traseiro', value: 'Disco hidráulico de 245 mm com ABS' },
          { label: 'Roda Dianteira', value: 'Aro 15 em liga leve (Pneu 120/70-15)' },
          { label: 'Roda Traseira', value: 'Aro 14 em liga leve (Pneu 140/70-14)' }
        ]
      },
      {
        title: 'Chassi & Autonomia',
        items: [
          { label: 'Capacidade do Tanque', value: '13,2 Litros' },
          { label: 'Peso em Ordem de Marcha', value: '181 kg' },
          { label: 'Para-brisa', value: 'Ajustável em 2 posições' }
        ]
      }
    ],
    seoTitle: 'Yamaha XMAX 300 Connected em Nanuque MG | Maxi Scooter Premium GM Motos',
    seoDescription: 'Conheça a Yamaha XMAX 300 Connected na GM Motos em Nanuque-MG. Motor 300cc, painel TFT com navegação Garmin, ABS e consulte condições no WhatsApp.',
    whatsappMessage: 'Olá! Vi a Yamaha XMAX 300 Connected no site da GM Motos e gostaria de consultar as condições disponíveis.',
    relatedSlugs: ['nmax-abs-connected', 'aerox-abs-connected', 'mt-03-connected']
  },

  // ==========================================
  // 3. STREET
  // ==========================================
  {
    slug: 'factor',
    name: 'Factor',
    fullName: 'Yamaha Factor 150 UBS',
    category: 'Street',
    tagline: 'Economia imbatível, robustez comprovada e ergonomia perfeita para o trabalho e o dia a dia.',
    description: 'A motocicleta street 150cc mais resistente e econômica do Brasil, equipada com motor BlueFlex, painel 100% digital com conta-giros e função ECO, e freios UBS.',
    overview: [
      'A Yamaha Factor é a escolha consagrada de quem procura a ferramenta mais confiável e econômica para o trabalho e locomoção diária em Nanuque e região.',
      'Seu motor 150cc com tecnologia BlueFlex permite rodar tanto com etanol quanto gasolina em qualquer proporção, entregando torque desde baixas rotações com baixíssimo consumo de combustível.',
      'Conta com assento anatômico macio em dois níveis, suspensões reforçadas para enfrentar asfalto irregular e freios com sistema UBS integrado para frenagens equilibradas.'
    ],
    idealFor: 'Trabalho, motofrete, deslocamento diário e quem valoriza durabilidade lendária, manutenção barata e altíssima economia.',
    cylinderCapacity: '149 cc',
    engineType: 'Monocilíndrico 4 tempos, SOHC, 2 válvulas, refrigerado a ar, BlueFlex',
    power: '12,2 cv (gasolina) / 12,4 cv (etanol) a 7.500 rpm',
    torque: '1,3 kgf.m a 5.500 rpm',
    brakes: 'Disco Dianteiro e Tambor com UBS',
    startingSystem: 'Elétrica',
    fuelCapacity: '15,7 Litros (reserva de 2,2L)',
    weight: '131 kg',
    featured: true,
    mainImage: '/images/motos/factor-black-eclipse.webp',
    galleryImages: [
      '/images/motos/factor-black-eclipse.webp',
      '/images/motos/factor-red-hot.webp',
      '/images/motos/factor-sports-white.webp'
    ],
    colors: [
      { name: 'Black Eclipse (Preto Sólido)', hex: '#1E1E1E', image: '/images/motos/factor-black-eclipse.webp' },
      { name: 'Red Hot (Vermelho)', hex: '#C62828', image: '/images/motos/factor-red-hot.webp' },
      { name: 'Sports White (Branco)', hex: '#FAFAFA', image: '/images/motos/factor-sports-white.webp' }
    ],
    highlights: [
      {
        title: 'Motor BlueFlex 150cc',
        description: 'Abasteça com etanol ou gasolina em qualquer proporção com excelente autonomia.',
        iconName: 'Fuel',
        category: 'Motor'
      },
      {
        title: 'Painel 100% Digital com ECO',
        description: 'Indicador ECO que avisa o momento exato de pilotagem para máxima economia de combustível.',
        iconName: 'Gauge',
        category: 'Painel'
      },
      {
        title: 'Freios UBS Integrados',
        description: 'Distribui a força de frenagem entre as rodas dianteira e traseira com menor distância de parada.',
        iconName: 'ShieldCheck',
        category: 'Freios'
      },
      {
        title: 'Tanque de 15,7 Litros',
        description: 'Autonomia superior para rodar muitos quilômetros sem precisar parar com frequência.',
        iconName: 'Package',
        category: 'Conforto'
      }
    ],
    specifications: [
      {
        title: 'Motor & Desempenho',
        items: [
          { label: 'Cilindrada', value: '149 cc' },
          { label: 'Potência Máxima', value: '12,2 cv (G) / 12,4 cv (E) a 7.500 rpm' },
          { label: 'Torque Máximo', value: '1,3 kgf.m a 5.500 rpm' },
          { label: 'Alimentação', value: 'Injeção Eletrônica' },
          { label: 'Câmbio', value: '5 velocidades com engrenamento constante' }
        ]
      },
      {
        title: 'Chassi & Suspensão',
        items: [
          { label: 'Tipo de Chassi', value: 'Diamante tubular em aço' },
          { label: 'Suspensão Dianteira', value: 'Garfo telescópico hidráulico (curso de 120 mm)' },
          { label: 'Suspensão Traseira', value: 'Balança traseira tipo Monocross/Bi-shock (112 mm)' }
        ]
      },
      {
        title: 'Freios & Dimensões',
        items: [
          { label: 'Freio Dianteiro', value: 'Disco hidráulico de 245 mm' },
          { label: 'Freio Traseiro', value: 'Tambor mecânico de 130 mm com UBS' },
          { label: 'Tanque de Combustível', value: '15,7 Litros' },
          { label: 'Peso Líquido', value: '131 kg' }
        ]
      }
    ],
    seoTitle: 'Yamaha Factor em Nanuque MG | Moto Street Econômica GM Motos',
    seoDescription: 'Conheça a Yamaha Factor na GM Motos em Nanuque-MG. Motor 150cc BlueFlex, freios UBS, tanque de 15,7L e consulte condições pelo WhatsApp.',
    whatsappMessage: 'Olá! Vi a Yamaha Factor no site da GM Motos e gostaria de consultar as condições disponíveis.',
    relatedSlugs: ['factor-dx', 'fz15-abs-connected', 'crosser-150-s-abs']
  },

  {
    slug: 'factor-dx',
    name: 'Factor DX',
    fullName: 'Yamaha Factor DX 150',
    category: 'Street',
    tagline: 'O acabamento diferenciado e estilo marcante com a mesma robustez mecânica da família Factor.',
    description: 'Versão especial com rodas de liga leve com design exclusivo, grafismos arrojados, motor 150cc BlueFlex confiável e freio a disco dianteiro com UBS.',
    overview: [
      'A Yamaha Factor DX agrega ainda mais personalidade e estilo ao consagrado conjunto mecânico da Factor 150 em Nanuque.',
      'Suas rodas de liga leve exclusivas e grafismos modernos conferem uma postura refinada para quem quer uma moto de trabalho e lazer com presença marcante.',
      'Mantém a reconhecida economia de combustível do motor BlueFlex de 149cc e a durabilidade dos componentes genuínos Yamaha.'
    ],
    idealFor: 'Quem busca a economia e confiabilidade mecânica da Factor com um toque a mais de exclusividade visual e rodas esportivas.',
    cylinderCapacity: '149 cc',
    engineType: 'Monocilíndrico 4 tempos, SOHC, 2 válvulas, refrigerado a ar, BlueFlex',
    power: '12,2 cv (gasolina) / 12,4 cv (etanol) a 7.500 rpm',
    torque: '1,3 kgf.m a 5.500 rpm',
    brakes: 'Disco Dianteiro e Tambor com UBS',
    startingSystem: 'Elétrica',
    fuelCapacity: '15,7 Litros',
    weight: '131 kg',
    featured: false,
    mainImage: '/images/motos/factor-dx-titanium-gray.webp',
    galleryImages: [
      '/images/motos/factor-dx-titanium-gray.webp',
      '/images/motos/factor-dx-racing-blue.webp',
      '/images/motos/factor-dx-midnight-black.webp'
    ],
    colors: [
      { name: 'Titanium Gray (Cinza Titânio Fosco)', hex: '#4A4A4A', image: '/images/motos/factor-dx-titanium-gray.webp' },
      { name: 'Racing Blue (Azul Metálico DX)', hex: '#0D47A1', image: '/images/motos/factor-dx-racing-blue.webp' },
      { name: 'Midnight Black (Preto Metálico)', hex: '#1C1C1E', image: '/images/motos/factor-dx-midnight-black.webp' }
    ],
    highlights: [
      {
        title: 'Rodas de Liga Leve Exclusivas',
        description: 'Design esportivo com rodas de liga leve que facilitam a limpeza e valorizam o visual.',
        iconName: 'ShieldCheck',
        category: 'Design'
      },
      {
        title: 'Motor BlueFlex 150cc',
        description: 'Desempenho durável com a flexibilidade de rodar com álcool ou gasolina.',
        iconName: 'Fuel',
        category: 'Motor'
      },
      {
        title: 'Freios UBS Integrados',
        description: 'Frenagem combinada e progressiva para total segurança nas ruas de Nanuque.',
        iconName: 'ShieldCheck',
        category: 'Freios'
      }
    ],
    specifications: [
      {
        title: 'Motor & Transmissão',
        items: [
          { label: 'Cilindrada', value: '149 cc' },
          { label: 'Potência', value: '12,2 cv (G) / 12,4 cv (E) a 7.500 rpm' },
          { label: 'Torque', value: '1,3 kgf.m a 5.500 rpm' },
          { label: 'Câmbio', value: '5 marchas' }
        ]
      },
      {
        title: 'Capacidades & Dimensões',
        items: [
          { label: 'Tanque', value: '15,7 Litros' },
          { label: 'Peso em Ordem de Marcha', value: '131 kg' },
          { label: 'Altura do Assento', value: '785 mm' }
        ]
      }
    ],
    seoTitle: 'Yamaha Factor DX em Nanuque MG | Moto Street GM Motos',
    seoDescription: 'Conheça a Yamaha Factor DX na GM Motos em Nanuque-MG. Rodas de liga leve exclusivas, motor 150cc BlueFlex e consulte condições pelo WhatsApp.',
    whatsappMessage: 'Olá! Vi a Yamaha Factor DX no site da GM Motos e gostaria de consultar as condições disponíveis.',
    relatedSlugs: ['factor', 'fz15-abs-connected', 'fz25-connected']
  },

  {
    slug: 'fz15-abs-connected',
    name: 'Fazer FZ15 ABS Connected',
    fullName: 'Yamaha Fazer FZ15 ABS Connected',
    category: 'Street',
    tagline: 'A street premium de 150cc com projetor LED, freio ABS dianteiro e traseiro a disco, monocross e Y-Connect.',
    description: 'Design imponente inspirado nas motos de alta cilindrada com farol com projetor de LED, freio ABS na dianteira, freio a disco traseiro, suspensão traseira Monocross e conectividade Y-Connect.',
    overview: [
      'A Yamaha Fazer FZ15 ABS Connected revolucionou a categoria 150cc no Brasil ao entregar atributos e acabamentos antes vistos somente em motocicletas de porte superior.',
      'Seu conjunto ótico conta com projetor bifuncional de LED de alto poder de iluminação e luzes diurnas DRL, conferindo presença marcante nas ruas e avenidas de Nanuque.',
      'Oferece freio a disco nas duas rodas com sistema ABS na dianteira, pneus largos (140 na traseira), suspensão traseira monocross e a praticidade da conexão com o aplicativo Y-Connect.'
    ],
    idealFor: 'Quem procura uma moto street com visual agressivo de moto grande, muito estilo, tecnologia conectada e máxima segurança ativa.',
    cylinderCapacity: '149 cc',
    engineType: 'Monocilíndrico 4 tempos, SOHC, 2 válvulas, refrigerado a ar, BlueFlex',
    power: '12,2 cv (gasolina) / 12,4 cv (etanol) a 7.500 rpm',
    torque: '1,3 kgf.m a 6.000 rpm',
    brakes: 'Discos com ABS Dianteiro',
    startingSystem: 'Elétrica',
    fuelCapacity: '11,9 Litros',
    weight: '135 kg',
    connected: true,
    featured: true,
    mainImage: '/images/motos/fazer-fz15-magma-red.webp',
    galleryImages: [
      '/images/motos/fazer-fz15-magma-red.webp',
      '/images/motos/fazer-fz15-navy-blue.webp',
      '/images/motos/fazer-fz15-matt-black.webp',
      '/images/motos/fazer-fz15-solid-gray.webp'
    ],
    colors: [
      { name: 'Magma Red (Vermelho Metálico)', hex: '#B71C1C', image: '/images/motos/fazer-fz15-magma-red.webp' },
      { name: 'Navy Blue (Azul Metálico)', hex: '#002B7F', image: '/images/motos/fazer-fz15-navy-blue.webp' },
      { name: 'Matt Black (Preto Fosco)', hex: '#1C1C1E', image: '/images/motos/fazer-fz15-matt-black.webp' },
      { name: 'Solid Gray (Cinza Sólido)', hex: '#757575', image: '/images/motos/fazer-fz15-solid-gray.webp' }
    ],
    highlights: [
      {
        title: 'Farol com Projetor LED',
        description: 'Iluminação potente com projetor de LED e luz de posição diurna DRL para visibilidade superior.',
        iconName: 'Sun',
        category: 'Iluminação'
      },
      {
        title: 'Freio ABS na Roda Dianteira',
        description: 'Segurança absoluta contra derrapagens e perda de controle da dianteira em frenagens fortes.',
        iconName: 'ShieldCheck',
        category: 'Segurança'
      },
      {
        title: 'Suspensão Traseira Monocross',
        description: 'Amortecedor único central para estabilidade e absorção de impactos de moto esportiva.',
        iconName: 'Activity',
        category: 'Suspensão'
      },
      {
        title: 'Pneu Traseiro Largo 140',
        description: 'Pneu radial 140/60-17 que confere porte de moto maior e aderência incrível nas curvas.',
        iconName: 'Sliders',
        category: 'Design'
      }
    ],
    specifications: [
      {
        title: 'Motorização',
        items: [
          { label: 'Cilindrada', value: '149 cc' },
          { label: 'Potência Máxima', value: '12,2 cv (G) / 12,4 cv (E) a 7.500 rpm' },
          { label: 'Torque Máximo', value: '1,3 kgf.m a 6.000 rpm' },
          { label: 'Alimentação', value: 'Injeção Eletrônica BlueFlex' }
        ]
      },
      {
        title: 'Freios & Pneus',
        items: [
          { label: 'Freio Dianteiro', value: 'Disco hidráulico de 282 mm com ABS' },
          { label: 'Freio Traseiro', value: 'Disco hidráulico de 220 mm' },
          { label: 'Pneu Dianteiro', value: '100/80-17M/C 52P Pirelli Diablo Rosso II' },
          { label: 'Pneu Traseiro', value: '140/60-17M/C 63P Pirelli Diablo Rosso II' }
        ]
      },
      {
        title: 'Dimensões & Peso',
        items: [
          { label: 'Tanque de Combustível', value: '11,9 Litros' },
          { label: 'Peso Líquido', value: '135 kg' },
          { label: 'Altura do Assento', value: '790 mm' }
        ]
      }
    ],
    seoTitle: 'Yamaha Fazer FZ15 ABS Connected em Nanuque MG | GM Motos',
    seoDescription: 'Conheça a Yamaha Fazer FZ15 ABS Connected na GM Motos em Nanuque-MG. Projetor LED, ABS, suspensão Monocross, Y-Connect e consulte condições pelo WhatsApp.',
    whatsappMessage: 'Olá! Vi a Yamaha Fazer FZ15 ABS Connected no site da GM Motos e gostaria de consultar as condições disponíveis.',
    relatedSlugs: ['fz25-connected', 'factor', 'r15-abs']
  },

  {
    slug: 'fz25-connected',
    name: 'Fazer FZ25 Connected',
    fullName: 'Yamaha Fazer FZ25 ABS Connected',
    category: 'Street',
    tagline: 'O consagrado motor 250cc Yamaha com ABS de dois canais, projetor bifuncional e conectividade.',
    description: 'A 250cc mais confiável do Brasil com motor de cilindro revestido em cerâmica com pistão forjado em alumínio, freios ABS nas duas rodas e novo painel digital conectado.',
    overview: [
      'A Yamaha Fazer FZ25 Connected é a motocicleta de 250cc perfeita para quem exige agilidade urbana combinada com fôlego e estabilidade para rodovias interestaduais.',
      'Seu motor 250cc monocilíndrico é mundialmente reconhecido pela durabilidade exemplar, baixo custo de manutenção e torque consistente desde rotações baixas.',
      'Possui sistema de freios ABS de duplo canal (dianteiro e traseiro), farol com canhão projetor LED com DRL integrado e conectividade Bluetooth via Y-Connect.'
    ],
    idealFor: 'Motociclistas que transitam entre a cidade e viagens regionais de média distância com segurança, força de ultrapassagem e confiabilidade lendária.',
    cylinderCapacity: '249 cc',
    engineType: 'Monocilíndrico 4 tempos, SOHC, 2 válvulas, refrigerado a ar com radiador de óleo, BlueFlex',
    power: '21,3 cv (gasolina) / 21,5 cv (etanol) a 8.000 rpm',
    torque: '2,1 kgf.m a 6.500 rpm',
    brakes: 'Discos com ABS nas 2 Rodas',
    startingSystem: 'Elétrica',
    fuelCapacity: '14,0 Litros (reserva de 3,2L)',
    weight: '149 kg',
    connected: true,
    featured: true,
    mainImage: '/images/motos/fazer-fz25-navy-blue.webp',
    galleryImages: [
      '/images/motos/fazer-fz25-navy-blue.webp',
      '/images/motos/fazer-fz25-magma-red.webp',
      '/images/motos/fazer-fz25-titanium-gray.webp',
      '/images/motos/fazer-fz25-branco-cristal.webp'
    ],
    colors: [
      { name: 'Navy Blue (Azul Metálico)', hex: '#002B7F', image: '/images/motos/fazer-fz25-navy-blue.webp' },
      { name: 'Magma Red (Vermelho Metálico)', hex: '#B71C1C', image: '/images/motos/fazer-fz25-magma-red.webp' },
      { name: 'Titanium Gray (Cinza Fosco)', hex: '#424242', image: '/images/motos/fazer-fz25-titanium-gray.webp' },
      { name: 'Branco Cristal (Branco Metálico)', hex: '#FAFAFA', image: '/images/motos/fazer-fz25-branco-cristal.webp' }
    ],
    highlights: [
      {
        title: 'ABS de Dois Canais',
        description: 'Freios a disco na frente e atrás com sistema ABS em ambas as rodas de série.',
        iconName: 'ShieldCheck',
        category: 'Segurança'
      },
      {
        title: 'Motor 250cc BlueFlex com Radiador de Óleo',
        description: 'Potência de 21,5 cv com pistão forjado e cilindro em cerâmica para extrema durabilidade.',
        iconName: 'Zap',
        category: 'Motor'
      },
      {
        title: 'Farol com Projetor LED e DRL',
        description: 'Facho de luz focado e potente com iluminação diurna para segurança e beleza visual.',
        iconName: 'Sun',
        category: 'Iluminação'
      },
      {
        title: 'Conectividade Y-Connect',
        description: 'Acompanhe dados de pilotagem, histórico de consumo e notificações no painel.',
        iconName: 'Smartphone',
        category: 'Conectividade'
      }
    ],
    specifications: [
      {
        title: 'Motor & Performance',
        items: [
          { label: 'Cilindrada', value: '249 cc' },
          { label: 'Potência Máxima', value: '21,3 cv (G) / 21,5 cv (E) a 8.000 rpm' },
          { label: 'Torque Máximo', value: '2,1 kgf.m a 6.500 rpm' },
          { label: 'Refrigeração', value: 'A ar com radiador de óleo' },
          { label: 'Câmbio', value: '5 velocidades' }
        ]
      },
      {
        title: 'Freios & Suspensão',
        items: [
          { label: 'Freio Dianteiro', value: 'Disco hidráulico de 282 mm com ABS' },
          { label: 'Freio Traseiro', value: 'Disco hidráulico de 220 mm com ABS' },
          { label: 'Suspensão Dianteira', value: 'Garfo telescópico (curso 130 mm)' },
          { label: 'Suspensão Traseira', value: 'Balança tipo Monocross (curso 120 mm)' }
        ]
      },
      {
        title: 'Capacidades',
        items: [
          { label: 'Tanque de Combustível', value: '14,0 Litros' },
          { label: 'Peso Líquido', value: '149 kg' },
          { label: 'Altura do Assento', value: '790 mm' }
        ]
      }
    ],
    seoTitle: 'Yamaha Fazer FZ25 Connected em Nanuque MG | Moto 250cc GM Motos',
    seoDescription: 'Conheça a Yamaha Fazer FZ25 Connected na GM Motos em Nanuque-MG. Motor 250cc, freios ABS de 2 canais, projetor LED e consulte condições pelo WhatsApp.',
    whatsappMessage: 'Olá! Vi a Yamaha Fazer FZ25 Connected no site da GM Motos e gostaria de consultar as condições disponíveis.',
    relatedSlugs: ['fz15-abs-connected', 'lander-connected', 'mt-03-connected']
  },

  // ==========================================
  // 4. TRAIL
  // ==========================================
  {
    slug: 'crosser-150-s-abs',
    name: 'Crosser 150 S ABS',
    fullName: 'Yamaha Crosser 150 S ABS',
    category: 'Trail',
    tagline: 'A crossover urbana de 150cc com para-lama baixo, freio ABS dianteiro e suspensão com link.',
    description: 'A trail versátil com estilo urbano crossover, para-lama baixo junto à roda, freio ABS na dianteira, freio a disco na traseira, tomada 12V e suspensão traseira Monocross com link.',
    overview: [
      'A Yamaha Crosser 150 S ABS é feita para quem precisa de conforto absoluto e absorção de irregularidades no asfalto e estradas vicinais de Nanuque e do Vale do Mucuri.',
      'Sua suspensão traseira com sistema de link progressivo absorve impactos como nenhuma outra moto da categoria, proporcionando uma pilotagem macia e sem cansaço.',
      'A versão S possui para-lama baixo street e design moderno com farol com projetor LED, tomada 12V no painel e freio a disco nas duas rodas com ABS na dianteira.'
    ],
    idealFor: 'Uso urbano misto, quem roda em pavimentação irregular e quer o máximo de conforto de suspensão com economia BlueFlex.',
    cylinderCapacity: '149 cc',
    engineType: 'Monocilíndrico 4 tempos, SOHC, 2 válvulas, refrigerado a ar, BlueFlex',
    power: '12,2 cv (gasolina) / 12,4 cv (etanol) a 7.500 rpm',
    torque: '1,3 kgf.m a 6.000 rpm',
    brakes: 'Discos com ABS Dianteiro',
    startingSystem: 'Elétrica',
    fuelCapacity: '12,0 Litros (reserva de 3,0L)',
    weight: '134 kg',
    featured: true,
    mainImage: '/images/motos/crosser-150s-black-eclipse.webp',
    galleryImages: [
      '/images/motos/crosser-150s-black-eclipse.webp',
      '/images/motos/crosser-150s-fire-red.webp'
    ],
    colors: [
      { name: 'Black Eclipse (Preto Sólido)', hex: '#1F1F1F', image: '/images/motos/crosser-150s-black-eclipse.webp' },
      { name: 'Fire Red (Vermelho)', hex: '#C62828', image: '/images/motos/crosser-150s-fire-red.webp' }
    ],
    highlights: [
      {
        title: 'Suspensão com Link',
        description: 'Única da categoria com sistema de bieletas/link na suspensão traseira para conforto sem igual.',
        iconName: 'Activity',
        category: 'Suspensão'
      },
      {
        title: 'Freio ABS na Roda Dianteira',
        description: 'Freios a disco em ambas as rodas com ABS dianteiro para frenagens seguras na terra e asfalto.',
        iconName: 'ShieldCheck',
        category: 'Segurança'
      },
      {
        title: 'Tomada 12V de Série',
        description: 'Conecte seu GPS ou carregador de celular com facilidade ao lado do painel digital.',
        iconName: 'Zap',
        category: 'Conforto'
      },
      {
        title: 'Farol com Projetor LED',
        description: 'Iluminação forte e moderna com bloco ótico em LED e DRL.',
        iconName: 'Sun',
        category: 'Iluminação'
      }
    ],
    specifications: [
      {
        title: 'Motor & Desempenho',
        items: [
          { label: 'Cilindrada', value: '149 cc' },
          { label: 'Potência', value: '12,2 cv (G) / 12,4 cv (E) a 7.500 rpm' },
          { label: 'Torque', value: '1,3 kgf.m a 6.000 rpm' },
          { label: 'Câmbio', value: '5 marchas' }
        ]
      },
      {
        title: 'Chassi & Suspensão',
        items: [
          { label: 'Suspensão Dianteira', value: 'Garfo telescópico (curso 180 mm)' },
          { label: 'Suspensão Traseira', value: 'Monocross com Link progressivo (curso 160 mm)' },
          { label: 'Freio Dianteiro', value: 'Disco hidráulico de 245 mm com ABS' },
          { label: 'Freio Traseiro', value: 'Disco hidráulico de 203 mm' }
        ]
      },
      {
        title: 'Dimensões & Capacidades',
        items: [
          { label: 'Tanque de Combustível', value: '12,0 Litros' },
          { label: 'Peso em Ordem de Marcha', value: '134 kg' },
          { label: 'Altura do Assento', value: '845 mm' }
        ]
      }
    ],
    seoTitle: 'Yamaha Crosser 150 S ABS em Nanuque MG | Moto Trail GM Motos',
    seoDescription: 'Conheça a Yamaha Crosser 150 S ABS na GM Motos em Nanuque-MG. Para-lama baixo, suspensão com link, freio ABS dianteiro e consulte condições no WhatsApp.',
    whatsappMessage: 'Olá! Vi a Yamaha Crosser 150 S ABS no site da GM Motos e gostaria de consultar as condições disponíveis.',
    relatedSlugs: ['crosser-150-z-abs', 'lander-connected', 'factor']
  },

  {
    slug: 'crosser-150-z-abs',
    name: 'Crosser 150 Z ABS',
    fullName: 'Yamaha Crosser 150 Z ABS',
    category: 'Trail',
    tagline: 'O espírito aventureiro off-road com para-lama alto estilo competição e máxima valentia.',
    description: 'A versão off-road da Crosser com para-lama dianteiro alto no estilo das motos de rali e cross, protetor de bengala sanfonado, freio ABS e suspensão traseira com link.',
    overview: [
      'A Yamaha Crosser 150 Z ABS foi projetada para quem vive a aventura dentro e fora da estrada na região de Nanuque e distritos vizinhos.',
      'Seu para-lama alto no estilo de competição não acumula barro em trilhas ou estradas de terra molhadas, enquanto os protetores de bengala protegem os tubos da suspensão.',
      'Possui a mesma ergonomia confortável com guidão regulável em duas posições, painel multifuncional blackout, farol com projetor de LED e motor 150cc BlueFlex.'
    ],
    idealFor: 'Trilhas leves, estradas de terra no interior de Nanuque e quem ama o visual off-road puro e aventureiro.',
    cylinderCapacity: '149 cc',
    engineType: 'Monocilíndrico 4 tempos, SOHC, 2 válvulas, refrigerado a ar, BlueFlex',
    power: '12,2 cv (gasolina) / 12,4 cv (etanol) a 7.500 rpm',
    torque: '1,3 kgf.m a 6.000 rpm',
    brakes: 'Discos com ABS Dianteiro',
    startingSystem: 'Elétrica',
    fuelCapacity: '12,0 Litros',
    weight: '134 kg',
    featured: true,
    mainImage: '/images/motos/crosser-150-z-competition-blue.webp',
    galleryImages: [
      '/images/motos/crosser-150-z-competition-blue.webp',
      '/images/motos/crosser-150-z-fire-red.webp',
      '/images/motos/crosser-150-z-army-green.webp'
    ],
    colors: [
      { name: 'Competition Blue (Azul Metálico)', hex: '#002B7F', image: '/images/motos/crosser-150-z-competition-blue.webp' },
      { name: 'Fire Red (Vermelho)', hex: '#C62828', image: '/images/motos/crosser-150-z-fire-red.webp' },
      { name: 'Army Green (Verde Militar)', hex: '#4B5320', image: '/images/motos/crosser-150-z-army-green.webp' }
    ],
    highlights: [
      {
        title: 'Para-Lama Alto Rally',
        description: 'Design off-road autêntico que evita acúmulo de lama em dias de chuva no campo.',
        iconName: 'ShieldCheck',
        category: 'Design'
      },
      {
        title: 'Suspensão com Link e Proteção',
        description: 'Curso longo de 180 mm na dianteira com guarda-pós reforçados e Monocross com link na traseira.',
        iconName: 'Activity',
        category: 'Suspensão'
      },
      {
        title: 'Guidão Ajustável em 2 Posições',
        description: 'Permite regular o guidão para se adequar perfeitamente à estatura do piloto.',
        iconName: 'Sliders',
        category: 'Conforto'
      },
      {
        title: 'Freios a Disco com ABS',
        description: 'Segurança e poder de frenagem em qualquer tipo de terreno.',
        iconName: 'ShieldCheck',
        category: 'Freios'
      }
    ],
    specifications: [
      {
        title: 'Motor & Desempenho',
        items: [
          { label: 'Cilindrada', value: '149 cc' },
          { label: 'Potência', value: '12,2 cv (G) / 12,4 cv (E) a 7.500 rpm' },
          { label: 'Torque', value: '1,3 kgf.m a 6.000 rpm' },
          { label: 'Alimentação', value: 'Injeção Eletrônica BlueFlex' }
        ]
      },
      {
        title: 'Suspensão & Freios',
        items: [
          { label: 'Suspensão Dianteira', value: 'Garfo telescópico de 180 mm de curso' },
          { label: 'Suspensão Traseira', value: 'Monocross com Link de 160 mm de curso' },
          { label: 'Freio Dianteiro', value: 'Disco com ABS' },
          { label: 'Freio Traseiro', value: 'Disco hidráulico' }
        ]
      },
      {
        title: 'Dimensões & Peso',
        items: [
          { label: 'Tanque de Combustível', value: '12,0 Litros' },
          { label: 'Peso em Ordem de Marcha', value: '134 kg' },
          { label: 'Altura do Assento', value: '845 mm' }
        ]
      }
    ],
    seoTitle: 'Yamaha Crosser 150 Z ABS em Nanuque MG | Moto Trail Off-Road GM Motos',
    seoDescription: 'Conheça a Yamaha Crosser 150 Z ABS na GM Motos em Nanuque-MG. Para-lama alto, protetor de bengala, suspensão com link e consulte condições no WhatsApp.',
    whatsappMessage: 'Olá! Vi a Yamaha Crosser 150 Z ABS no site da GM Motos e gostaria de consultar as condições disponíveis.',
    relatedSlugs: ['crosser-150-s-abs', 'lander-connected', 'tt-r-230']
  },

  {
    slug: 'lander-connected',
    name: 'Lander Connected',
    fullName: 'Yamaha Lander 250 Connected ABS',
    category: 'Trail',
    tagline: 'A lenda das 250cc trail brasileiras, agora com farol de LED projetor, novo painel e Y-Connect.',
    description: 'A trail 250cc mais aclamada do Brasil com motor de pistão forjado e cilindro cerâmico, assento anatômico em dois níveis, farol projetor LED com DRL, freio ABS e conectividade Y-Connect.',
    overview: [
      'A Yamaha Lander Connected é o ícone absoluto da aventura e resistência na categoria trail de 250cc.',
      'Projetada para encarar qualquer desafio — desde o asfalto urbano até longas expedições por estradas de terra e terraplanagem no interior mineiro e divisa com a Bahia e Espírito Santo.',
      'Sua ergonomia premium conta com assento largo de dois níveis, guidão alto, suspensão dianteira de longo curso (220 mm) e farol moderno com projetor de LED de altíssima eficiência luminosa.'
    ],
    idealFor: 'Expedições, viagens de turismo de aventura, estradas rurais e o dia a dia de quem exige força, robustez e resistência mecânica inabalável.',
    cylinderCapacity: '249 cc',
    engineType: 'Monocilíndrico 4 tempos, SOHC, 2 válvulas, refrigerado a ar com radiador de óleo, BlueFlex',
    power: '20,7 cv (gasolina) / 20,9 cv (etanol) a 8.000 rpm',
    torque: '2,1 kgf.m a 6.500 rpm',
    brakes: 'Discos com ABS Dianteiro',
    startingSystem: 'Elétrica',
    fuelCapacity: '13,6 Litros (reserva de 4,1L)',
    weight: '153 kg',
    connected: true,
    featured: true,
    mainImage: '/images/motos/lander-titanium-grey.webp',
    galleryImages: [
      '/images/motos/lander-titanium-grey.webp',
      '/images/motos/lander-racing-blue.webp',
      '/images/motos/lander-amazon-green.webp',
      '/images/motos/lander-atacama-brown.webp'
    ],
    colors: [
      { name: 'Titanium Grey (Cinza Fosco)', hex: '#424242', image: '/images/motos/lander-titanium-grey.webp' },
      { name: 'Competition Blue (Azul Metálico)', hex: '#002B7F', image: '/images/motos/lander-racing-blue.webp' },
      { name: 'Amazon Green (Verde Metálico)', hex: '#2E4C38', image: '/images/motos/lander-amazon-green.webp' },
      { name: 'Atacama Brown (Marrom Metálico)', hex: '#8B5A2B', image: '/images/motos/lander-atacama-brown.webp' }
    ],
    highlights: [
      {
        title: 'Farol com Projetor LED e DRL',
        description: 'Iluminação potente com feixe direcionado e assinatura luminosa diurna marcante.',
        iconName: 'Sun',
        category: 'Iluminação'
      },
      {
        title: 'Motor 250cc BlueFlex Confiável',
        description: 'Pistão forjado em alumínio e cilindro com revestimento cerâmico para durabilidade lendária.',
        iconName: 'Zap',
        category: 'Motor'
      },
      {
        title: 'Assento Conforto em Dois Níveis',
        description: 'Espuma macia e formato anatômico para horas de viagem sem fadiga para piloto e garupa.',
        iconName: 'ShieldCheck',
        category: 'Conforto'
      },
      {
        title: 'Conectividade Y-Connect',
        description: 'Painel 100% digital integrado ao smartphone via aplicativo oficial Yamaha.',
        iconName: 'Smartphone',
        category: 'Conectividade'
      }
    ],
    specifications: [
      {
        title: 'Motorização',
        items: [
          { label: 'Cilindrada', value: '249 cc' },
          { label: 'Potência Máxima', value: '20,7 cv (G) / 20,9 cv (E) a 8.000 rpm' },
          { label: 'Torque Máximo', value: '2,1 kgf.m a 6.500 rpm' },
          { label: 'Refrigeração', value: 'A ar com radiador de óleo' },
          { label: 'Alimentação', value: 'Injeção Eletrônica BlueFlex' }
        ]
      },
      {
        title: 'Suspensão & Freios',
        items: [
          { label: 'Suspensão Dianteira', value: 'Garfo telescópico (curso longo de 220 mm)' },
          { label: 'Suspensão Traseira', value: 'Monocross com Link (curso de 204 mm)' },
          { label: 'Freio Dianteiro', value: 'Disco hidráulico de 245 mm com ABS' },
          { label: 'Freio Traseiro', value: 'Disco hidráulico de 203 mm' }
        ]
      },
      {
        title: 'Dimensões & Autonomia',
        items: [
          { label: 'Tanque de Combustível', value: '13,6 Litros' },
          { label: 'Peso em Ordem de Marcha', value: '153 kg' },
          { label: 'Altura do Assento', value: '875 mm' },
          { label: 'Pneu Dianteiro / Traseiro', value: '80/90-21M/C 48S e 120/80-18M/C 62S Metzeler Tourance' }
        ]
      }
    ],
    seoTitle: 'Yamaha Lander Connected em Nanuque MG | Moto Trail 250cc GM Motos',
    seoDescription: 'Conheça a Yamaha Lander Connected na GM Motos em Nanuque-MG. Veja detalhes, ficha técnica e consulte condições pelo WhatsApp.',
    whatsappMessage: 'Olá! Vi a Yamaha Lander Connected no site da GM Motos e gostaria de consultar as condições disponíveis.',
    relatedSlugs: ['crosser-150-z-abs', 'tenere-700', 'fz25-connected']
  },

  {
    slug: 'tenere-700',
    name: 'Ténéré 700',
    fullName: 'Yamaha Ténéré 700',
    category: 'Trail',
    tagline: 'A máquina definitiva de aventura global com motor CP2 Crossplane de 689cc e DNA puro de rali.',
    description: 'Adventure trail de média/alta cilindrada com motor bicilíndrico CP2 de 73,4 cv, chassi tubular de berço duplo, suspensões invertidas KYB ajustáveis de longo curso e ABS com 3 modos.',
    overview: [
      'A Yamaha Ténéré 700 é a mais pura expressão do espírito de aventura sobre duas rodas, construída para atravessar continentes, desertos e as mais desafiadoras trilhas do planeta.',
      'Equipada com o aclamado motor bicilíndrico CP2 de 689cc com virabrequim Crossplane a 270°, ela oferece entrega de torque linear e vigoroso em qualquer regime.',
      'Seu chassi leve e esguio, suspensão dianteira invertida ajustável de 210 mm de curso, rodas raiadas aro 21 na frente e 18 atrás e painel TFT vertical com estilo de torre de navegação de rali garantem controle absoluto.'
    ],
    idealFor: 'Grandes expedições, viagens off-road de longa distância, travessias interestaduais e motociclistas de alto nível que buscam uma máquina purista e sem frescuras eletrônicas invasivas.',
    cylinderCapacity: '689 cc',
    engineType: '2 cilindros paralelos, 4 tempos, DOHC, 8 válvulas, refrigeração líquida, tecnologia Crossplane CP2',
    power: '73,4 cv a 9.000 rpm',
    torque: '6,9 kgf.m a 6.500 rpm',
    brakes: 'Disco Duplo c/ ABS 3 Modos',
    startingSystem: 'Elétrica',
    fuelCapacity: '16,0 Litros (reserva de 4,3L)',
    weight: '205 kg (em ordem de marcha)',
    featured: true,
    isNew: true,
    mainImage: '/images/motos/tenere-frozen-titanium.webp',
    galleryImages: [
      '/images/motos/tenere-frozen-titanium.webp',
      '/images/motos/tenere-racing-blue.webp',
      '/images/motos/tenere-sky-blue.webp'
    ],
    colors: [
      { name: 'Frozen Titanium (Cinza Titânio Fosco)', hex: '#5A6265', image: '/images/motos/tenere-frozen-titanium.webp' },
      { name: 'Icon Blue (Azul Rally Yamaha)', hex: '#002B7F', image: '/images/motos/tenere-racing-blue.webp' },
      { name: 'Sky Blue (Azul Celeste Heritage)', hex: '#4A90E2', image: '/images/motos/tenere-sky-blue.webp' }
    ],
    highlights: [
      {
        title: 'Motor Bicilíndrico CP2 de 73,4 cv',
        description: 'Virabrequim a 270° Crossplane para entrega de torque emocionante e tração impressionante.',
        iconName: 'Zap',
        category: 'Motor'
      },
      {
        title: 'Suspensões KYB Ajustáveis',
        description: 'Garfo invertido dianteiro de 43 mm (curso 210 mm) e monoamortecedor traseiro com link (curso 200 mm).',
        iconName: 'Activity',
        category: 'Suspensão'
      },
      {
        title: 'Freios ABS com 3 Modos',
        description: 'Modo 1 (ambas rodas ativas), Modo 2 (ABS somente na frente) e Modo 3 (ABS 100% desligado para off-road).',
        iconName: 'ShieldCheck',
        category: 'Freios'
      },
      {
        title: 'Painel TFT Vertical de 5 Polegadas',
        description: 'Design de torre de rali com conectividade e dois temas visuais (Explorer e Street).',
        iconName: 'Navigation',
        category: 'Painel'
      }
    ],
    specifications: [
      {
        title: 'Motor & Câmbio',
        items: [
          { label: 'Cilindrada', value: '689 cc' },
          { label: 'Potência Máxima', value: '73,4 cv a 9.000 rpm' },
          { label: 'Torque Máximo', value: '6,9 kgf.m a 6.500 rpm' },
          { label: 'Taxa de Compressão', value: '11,5:1' },
          { label: 'Câmbio', value: '6 marchas com embreagem multidisco em banho de óleo' }
        ]
      },
      {
        title: 'Chassi, Rodas & Freios',
        items: [
          { label: 'Chassi', value: 'Tubular de berço duplo em aço de alta resistência' },
          { label: 'Freio Dianteiro', value: 'Disco duplo flutuante de 282 mm com pinças Brembo e ABS' },
          { label: 'Freio Traseiro', value: 'Disco hidráulico de 245 mm com ABS comutável' },
          { label: 'Roda Dianteira', value: '21 polegadas raiada (Pneu 90/90-21 Pirelli Scorpion Rally STR)' },
          { label: 'Roda Traseira', value: '18 polegadas raiada (Pneu 150/70-18 Pirelli Scorpion Rally STR)' }
        ]
      },
      {
        title: 'Dimensões & Peso',
        items: [
          { label: 'Tanque de Combustível', value: '16,0 Litros' },
          { label: 'Peso em Ordem de Marcha', value: '205 kg' },
          { label: 'Altura do Assento', value: '875 mm' },
          { label: 'Distância Mínima do Solo', value: '240 mm' }
        ]
      }
    ],
    seoTitle: 'Yamaha Ténéré 700 em Nanuque MG | Big Trail Adventure GM Motos',
    seoDescription: 'Conheça a lendária Yamaha Ténéré 700 na GM Motos em Nanuque-MG. Motor CP2 689cc, suspensão KYB, ABS em 3 modos e consulte condições no WhatsApp.',
    whatsappMessage: 'Olá! Vim pela página da Yamaha Ténéré 700 no site da GM Motos e gostaria de consultar as condições.',
    relatedSlugs: ['lander-connected', 'mt-07-connected', 'crosser-150-z-abs']
  },

  // ==========================================
  // 5. ESPORTIVA
  // ==========================================
  {
    slug: 'r15-abs',
    name: 'R15 ABS',
    fullName: 'Yamaha YZF R15 ABS',
    category: 'Esportiva',
    tagline: 'A porta de entrada para o mundo supersport com chassi Deltabox, embreagem assistida e deslizante.',
    description: 'A esportiva de 155cc mais avançada do mundo com motor com comando de válvulas variável VVA, refrigeração líquida, chassi Deltabox de competição, balança traseira em alumínio e ABS de dois canais.',
    overview: [
      'A Yamaha R15 ABS trouxe para o Brasil a verdadeira experiência de pilotar uma motocicleta esportiva com o DNA vitorioso da família R-Series.',
      'Equipada com o potente motor 155cc com refrigeração líquida e sistema VVA, entrega 18,8 cv de potência com aceleração empolgante e alta velocidade final.',
      'Conta com chassi Deltabox, embreagem assistida e deslizante (Slipper Clutch) que evita o travamento da roda traseira em reduções bruscas, faróis bi-LED e painel digital completo com Shift Light.'
    ],
    idealFor: 'Jovens pilotos, entusiastas de track days e quem deseja a postura e a emoção autêntica de uma superesportiva.',
    cylinderCapacity: '155 cc',
    engineType: 'Monocilíndrico 4 tempos, SOHC, 4 válvulas, refrigeração líquida, tecnologia VVA',
    power: '18,8 cv a 10.000 rpm',
    torque: '1,5 kgf.m a 8.500 rpm',
    brakes: 'Discos com ABS nas 2 Rodas',
    startingSystem: 'Elétrica',
    fuelCapacity: '11,0 Litros',
    weight: '141 kg',
    featured: true,
    mainImage: '/images/motos/r15-r-white.webp',
    galleryImages: [
      '/images/motos/r15-r-white.webp',
      '/images/motos/r15-racing-blue.webp',
      '/images/motos/r15-x-black.webp'
    ],
    colors: [
      { name: 'R-White (Branco Metálico)', hex: '#FAFAFA', image: '/images/motos/r15-r-white.webp' },
      { name: 'Racing Blue (Azul Metálico R-Series)', hex: '#002B7F', image: '/images/motos/r15-racing-blue.webp' },
      { name: 'X-Black (Preto Fosco)', hex: '#1C1C1E', image: '/images/motos/r15-x-black.webp' }
    ],
    highlights: [
      {
        title: 'Chassi Deltabox de Alumínio',
        description: 'Rigidez torsional de competição derivada diretamente das pistas de MotoGP.',
        iconName: 'ShieldCheck',
        category: 'Tecnologia'
      },
      {
        title: 'Embreagem Assistida & Deslizante',
        description: 'Acionamento 30% mais leve no manete e segurança contra travamento de roda traseira.',
        iconName: 'Zap',
        category: 'Motor'
      },
      {
        title: 'Motor 155cc com VVA (18,8 cv)',
        description: 'Válvulas variáveis que otimizam a curva de torque e entregam potência emocionante até 10.000 rpm.',
        iconName: 'Cpu',
        category: 'Motor'
      },
      {
        title: 'Painel com Shift Light',
        description: 'Indicador luminoso esportivo programável para avisar a rotação ideal de troca de marchas.',
        iconName: 'Gauge',
        category: 'Painel'
      }
    ],
    specifications: [
      {
        title: 'Motor & Desempenho',
        items: [
          { label: 'Cilindrada', value: '155 cc' },
          { label: 'Potência Máxima', value: '18,8 cv a 10.000 rpm' },
          { label: 'Torque Máximo', value: '1,5 kgf.m a 8.500 rpm' },
          { label: 'Alimentação', value: 'Injeção Eletrônica com VVA' },
          { label: 'Câmbio', value: '6 marchas com embreagem deslizante' }
        ]
      },
      {
        title: 'Chassi & Suspensão',
        items: [
          { label: 'Chassi', value: 'Deltabox' },
          { label: 'Balança Traseira', value: 'Em alumínio tipo banana' },
          { label: 'Freio Dianteiro', value: 'Disco de 282 mm com ABS' },
          { label: 'Freio Traseiro', value: 'Disco de 220 mm com ABS' }
        ]
      },
      {
        title: 'Dimensões & Peso',
        items: [
          { label: 'Tanque de Combustível', value: '11,0 Litros' },
          { label: 'Peso em Ordem de Marcha', value: '141 kg' },
          { label: 'Altura do Assento', value: '815 mm' }
        ]
      }
    ],
    seoTitle: 'Yamaha R15 ABS em Nanuque MG | Moto Esportiva R-Series GM Motos',
    seoDescription: 'Conheça a Yamaha R15 ABS na GM Motos em Nanuque-MG. Motor 155cc VVA de 18,8 cv, chassi Deltabox, embreagem deslizante e consulte condições pelo WhatsApp.',
    whatsappMessage: 'Olá! Vi a Yamaha R15 ABS no site da GM Motos e gostaria de consultar as condições disponíveis.',
    relatedSlugs: ['r3-abs-connected', 'fz15-abs-connected', 'mt-03-connected']
  },

  {
    slug: 'r3-abs-connected',
    name: 'R3 ABS Connected',
    fullName: 'Yamaha YZF R3 ABS Connected',
    category: 'Esportiva',
    tagline: 'A superesportiva bicilíndrica de 42 cv com suspensão invertida KYB e conectividade Y-Connect.',
    description: 'Motor bicilíndrico de 321cc DOHC com 42 cv e refrigeração líquida, garfo telescópico dianteiro invertido (Upside Down), freios ABS de duplo canal e aerodinâmica agressiva inspirada na YZR-M1.',
    overview: [
      'A Yamaha R3 ABS Connected é a campeã das pistas e a favorita dos apaixonados por alto desempenho na categoria esportiva média.',
      'Seu motor bicilíndrico em linha de 321cc gera impressionantes 42 cv a 10.750 rpm, garantindo acelerações fulminantes e velocidade final de respeito.',
      'Conta com suspensão dianteira invertida de 37 mm para precisão cirúrgica em curvas, freios ABS de série, iluminação full LED com DRL duplo e conectividade completa via aplicativo Y-Connect.'
    ],
    idealFor: 'Pilotos experientes e aspirantes a superesportivas que buscam máxima performance, pilotagem afiada e postura aerodinâmica pura.',
    cylinderCapacity: '321 cc',
    engineType: '2 cilindros em linha, 4 tempos, DOHC, 8 válvulas, refrigeração líquida',
    power: '42,0 cv a 10.750 rpm',
    torque: '3,0 kgf.m a 9.000 rpm',
    brakes: 'Discos com ABS de 2 Canais',
    startingSystem: 'Elétrica',
    fuelCapacity: '14,0 Litros (reserva de 3,0L)',
    weight: '171 kg',
    connected: true,
    featured: true,
    mainImage: '/images/motos/r3-racing-blue.webp',
    galleryImages: [
      '/images/motos/r3-racing-blue.webp',
      '/images/motos/r3-tech-white.webp',
      '/images/motos/r3-x-black.webp'
    ],
    colors: [
      { name: 'Racing Blue (Azul Metálico GP)', hex: '#002B7F', image: '/images/motos/r3-racing-blue.webp' },
      { name: 'Tech White (Branco Metálico)', hex: '#FAFAFA', image: '/images/motos/r3-tech-white.webp' },
      { name: 'X-Black (Preto Fosco)', hex: '#1C1C1E', image: '/images/motos/r3-x-black.webp' }
    ],
    highlights: [
      {
        title: 'Motor Bicilíndrico de 42 cv',
        description: 'Potência esportiva de 42 cv com pistões forjados e cilindros com tecnologia DiASil.',
        iconName: 'Zap',
        category: 'Motor'
      },
      {
        title: 'Suspensão Dianteira Invertida',
        description: 'Garfo invertido KYB de 37 mm que melhora o feedback do pneu e estabilidade em frenagens.',
        iconName: 'Activity',
        category: 'Suspensão'
      },
      {
        title: 'Carenagem Aerodinâmica R-World',
        description: 'Estudo aerodinâmico que reduz o arrasto do vento e melhora a velocidade máxima.',
        iconName: 'ShieldCheck',
        category: 'Design'
      },
      {
        title: 'Conectividade Y-Connect',
        description: 'Painel 100% digital integrado com telemetria e avisos de manutenção.',
        iconName: 'Smartphone',
        category: 'Conectividade'
      }
    ],
    specifications: [
      {
        title: 'Motor & Câmbio',
        items: [
          { label: 'Cilindrada', value: '321 cc' },
          { label: 'Potência Máxima', value: '42,0 cv a 10.750 rpm' },
          { label: 'Torque Máximo', value: '3,0 kgf.m a 9.000 rpm' },
          { label: 'Refrigeração', value: 'Líquida' },
          { label: 'Câmbio', value: '6 velocidades' }
        ]
      },
      {
        title: 'Freios & Suspensão',
        items: [
          { label: 'Freio Dianteiro', value: 'Disco flutuante de 298 mm com ABS' },
          { label: 'Freio Traseiro', value: 'Disco de 220 mm com ABS' },
          { label: 'Suspensão Dianteira', value: 'Garfo telescópico invertido (curso 130 mm)' },
          { label: 'Suspensão Traseira', value: 'Balança Monocross com regulagem (curso 125 mm)' }
        ]
      },
      {
        title: 'Dimensões & Peso',
        items: [
          { label: 'Tanque', value: '14,0 Litros' },
          { label: 'Peso em Ordem de Marcha', value: '171 kg' },
          { label: 'Pneu Dianteiro / Traseiro', value: '110/70 R17 M/C e 140/70 R17 M/C Metzeler Sportec M5' }
        ]
      }
    ],
    seoTitle: 'Yamaha R3 ABS Connected em Nanuque MG | Superesportiva 321cc GM Motos',
    seoDescription: 'Conheça a Yamaha R3 ABS Connected na GM Motos em Nanuque-MG. Motor 321cc de 42 cv, suspensão invertida, Y-Connect e consulte condições pelo WhatsApp.',
    whatsappMessage: 'Olá! Vi a Yamaha R3 ABS Connected no site da GM Motos e gostaria de consultar as condições disponíveis.',
    relatedSlugs: ['r15-abs', 'mt-03-connected', 'mt-07-connected']
  },

  // ==========================================
  // 6. MT-SERIES
  // ==========================================
  {
    slug: 'mt-03-connected',
    name: 'MT-03 Connected',
    fullName: 'Yamaha MT-03 Connected ABS',
    category: 'MT-Series',
    tagline: 'O Cavaleiro das Trevas da família Master of Torque com motor de 42 cv, suspensão invertida e projetor LED.',
    description: 'A naked bicilíndrica de 321cc com design agressivo "Dark Lightning", farol com projetor de LED bifuncional e luzes DRL tipo olhos de predador, suspensão invertida e Y-Connect.',
    overview: [
      'A Yamaha MT-03 Connected é a naked que domina o segmento com postura intimidadora, visual agressivo e respostas instantâneas ao acelerador.',
      'Compartilha o aclamado motor bicilíndrico de 321cc e 42 cv da R3, porém com posição de pilotagem ereta e guidão largo, ideal para agilidade incomparável no trânsito de Nanuque.',
      'Sua frente conta com projetor de LED central e duas luzes diurnas DRL afiladas, suspensão dianteira invertida de alto desempenho e freios ABS nas duas rodas.'
    ],
    idealFor: 'Motociclistas que amam a postura de pilotagem naked, acelerações empolgantes, visual futurista agressivo e agilidade pura nas curvas.',
    cylinderCapacity: '321 cc',
    engineType: '2 cilindros em linha, 4 tempos, DOHC, 8 válvulas, refrigeração líquida',
    power: '42,0 cv a 10.750 rpm',
    torque: '3,0 kgf.m a 9.000 rpm',
    brakes: 'Discos com ABS de 2 Canais',
    startingSystem: 'Elétrica',
    fuelCapacity: '14,0 Litros',
    weight: '169 kg',
    connected: true,
    featured: true,
    mainImage: '/images/motos/mt-03-racing-blue.webp',
    galleryImages: [
      '/images/motos/mt-03-racing-blue.webp',
      '/images/motos/mt-03-ice-fluo.webp',
      '/images/motos/mt-03-x-black.webp'
    ],
    colors: [
      { name: 'Icon Blue (Azul Metálico)', hex: '#002B7F', image: '/images/motos/mt-03-racing-blue.webp' },
      { name: 'Ice Fluo (Cinza Claro / Fluo)', hex: '#D6D6D6', image: '/images/motos/mt-03-ice-fluo.webp' },
      { name: 'X-Black (Preto Metálico)', hex: '#1C1C1E', image: '/images/motos/mt-03-x-black.webp' }
    ],
    highlights: [
      {
        title: 'Design Dark Lightning com Projetor LED',
        description: 'Canhão projetor de LED bifuncional e luzes diurnas DRL com visual agressivo futurista.',
        iconName: 'Sun',
        category: 'Iluminação'
      },
      {
        title: 'Motor Bicilíndrico de 42 cv',
        description: 'Respostas rápidas ao acelerador com aceleração empolgante em todas as marchas.',
        iconName: 'Zap',
        category: 'Motor'
      },
      {
        title: 'Suspensão Dianteira Invertida',
        description: 'Garfo invertido que proporciona estabilidade soberba em frenagens e precisão direcional.',
        iconName: 'Activity',
        category: 'Suspensão'
      },
      {
        title: 'Conectividade Y-Connect',
        description: 'Acompanhe no celular odômetro, histórico de consumo e pareamento com o painel digital.',
        iconName: 'Smartphone',
        category: 'Conectividade'
      }
    ],
    specifications: [
      {
        title: 'Motor & Desempenho',
        items: [
          { label: 'Cilindrada', value: '321 cc' },
          { label: 'Potência Máxima', value: '42,0 cv a 10.750 rpm' },
          { label: 'Torque Máximo', value: '3,0 kgf.m a 9.000 rpm' },
          { label: 'Câmbio', value: '6 velocidades' }
        ]
      },
      {
        title: 'Chassi & Freios',
        items: [
          { label: 'Tipo de Chassi', value: 'Diamante tubular em aço' },
          { label: 'Freio Dianteiro', value: 'Disco flutuante de 298 mm com ABS' },
          { label: 'Freio Traseiro', value: 'Disco de 220 mm com ABS' },
          { label: 'Suspensão Dianteira', value: 'Garfo telescópico invertido (curso 130 mm)' }
        ]
      },
      {
        title: 'Capacidades & Dimensões',
        items: [
          { label: 'Tanque de Combustível', value: '14,0 Litros' },
          { label: 'Peso em Ordem de Marcha', value: '169 kg' },
          { label: 'Altura do Assento', value: '780 mm' }
        ]
      }
    ],
    seoTitle: 'Yamaha MT-03 Connected em Nanuque MG | Moto Naked 321cc GM Motos',
    seoDescription: 'Conheça a Yamaha MT-03 Connected na GM Motos em Nanuque-MG. Motor bicilíndrico de 42 cv, projetor LED, suspensão invertida e consulte condições no WhatsApp.',
    whatsappMessage: 'Olá! Vi a Yamaha MT-03 Connected no site da GM Motos e gostaria de saber mais sobre ela.',
    relatedSlugs: ['mt-07-connected', 'r3-abs-connected', 'fz25-connected']
  },

  {
    slug: 'mt-07-connected',
    name: 'MT-07 Connected',
    fullName: 'Yamaha MT-07 Connected ABS',
    category: 'MT-Series',
    tagline: 'O lado sombrio do Japão com o lendário motor CP2 Crossplane de 74,8 cv e painel TFT colorido.',
    description: 'A naked média mais divertida do planeta com motor bicilíndrico CP2 de 689cc de torque explosivo, novo painel TFT colorido de 5 polegadas personalizável com Y-Connect e freios a disco duplos de 298 mm.',
    overview: [
      'A Yamaha MT-07 Connected é o coração da filosofia "Dark Side of Japan", famosa mundialmente pelo torque brutal e facilidade impressionante de pilotagem.',
      'Seu motor bicilíndrico CP2 de 689cc com intervalo de ignição a 270° produz uma sensação inconfundível de conexão direta entre o punho do piloto e a roda traseira.',
      'A versão conectada traz painel digital TFT colorido de 5 polegadas com opção de dois temas gráficos, conectividade com smartphone via Y-Connect, iluminação 100% LED e discos dianteiros ampliados para 298 mm.'
    ],
    idealFor: 'Motociclistas que buscam pura adrenalina, acelerações fulminantes e torque instantâneo em uma moto leve, compacta e extremamente ágil.',
    cylinderCapacity: '689 cc',
    engineType: '2 cilindros em linha, 4 tempos, DOHC, 8 válvulas, refrigeração líquida, Crossplane CP2',
    power: '74,8 cv a 8.750 rpm',
    torque: '6,9 kgf.m a 6.500 rpm',
    brakes: 'Disco Duplo c/ ABS 2 Canais',
    startingSystem: 'Elétrica',
    fuelCapacity: '14,0 Litros (reserva de 2,7L)',
    weight: '184 kg',
    connected: true,
    isNew: true,
    featured: true,
    mainImage: '/images/motos/mt-07-ice-fluo.webp',
    galleryImages: [
      '/images/motos/mt-07-ice-fluo.webp',
      '/images/motos/mt-07-racing-blue.webp',
      '/images/motos/mt-07-matt-dark.webp'
    ],
    colors: [
      { name: 'Ice Fluo (Cinza Claro / Fluo)', hex: '#D6D6D6', image: '/images/motos/mt-07-ice-fluo.webp' },
      { name: 'Icon Blue (Azul Metálico Yamaha)', hex: '#002B7F', image: '/images/motos/mt-07-racing-blue.webp' },
      { name: 'Matt Dark (Preto Fosco Tech)', hex: '#1C1C1E', image: '/images/motos/mt-07-matt-dark.webp' }
    ],
    highlights: [
      {
        title: 'Motor CP2 Crossplane de 74,8 cv',
        description: 'Torque potente e linear que transforma cada saída de curva em pura diversão.',
        iconName: 'Zap',
        category: 'Motor'
      },
      {
        title: 'Painel TFT Colorido de 5"',
        description: 'Tela de alta resolução com modos Street e Touring, integrado ao aplicativo Y-Connect.',
        iconName: 'Gauge',
        category: 'Painel'
      },
      {
        title: 'Freios Duplos com Discos de 298 mm',
        description: 'Discos dianteiros de 298 mm com pinças de 4 pistões e sistema ABS de dois canais.',
        iconName: 'ShieldCheck',
        category: 'Freios'
      },
      {
        title: 'Leveza e Agilidade (184 kg)',
        description: 'Chassi compacto que proporciona dirigibilidade intuitiva e extrema manobrabilidade.',
        iconName: 'Activity',
        category: 'Conforto'
      }
    ],
    specifications: [
      {
        title: 'Motor & Câmbio',
        items: [
          { label: 'Cilindrada', value: '689 cc' },
          { label: 'Potência Máxima', value: '74,8 cv a 8.750 rpm' },
          { label: 'Torque Máximo', value: '6,9 kgf.m a 6.500 rpm' },
          { label: 'Alimentação', value: 'Injeção Eletrônica' },
          { label: 'Câmbio', value: '6 marchas' }
        ]
      },
      {
        title: 'Freios & Rodas',
        items: [
          { label: 'Freio Dianteiro', value: 'Disco duplo flutuante de 298 mm com ABS' },
          { label: 'Freio Traseiro', value: 'Disco hidráulico de 245 mm com ABS' },
          { label: 'Pneu Dianteiro', value: '120/70 ZR17 M/C (58W) Michelin Road 5' },
          { label: 'Pneu Traseiro', value: '180/55 ZR17 M/C (73W) Michelin Road 5' }
        ]
      },
      {
        title: 'Dimensões & Peso',
        items: [
          { label: 'Tanque de Combustível', value: '14,0 Litros' },
          { label: 'Peso Líquido', value: '184 kg' },
          { label: 'Altura do Assento', value: '805 mm' }
        ]
      }
    ],
    seoTitle: 'Yamaha MT-07 Connected em Nanuque MG | Moto Naked 700cc GM Motos',
    seoDescription: 'Conheça a Yamaha MT-07 Connected na GM Motos em Nanuque-MG. Motor CP2 689cc de 74,8 cv, painel TFT, freios ABS e consulte condições no WhatsApp.',
    whatsappMessage: 'Olá! Vi a Yamaha MT-07 Connected no site da GM Motos e gostaria de saber mais sobre ela.',
    relatedSlugs: ['mt-03-connected', 'tenere-700', 'r3-abs-connected']
  },

  // ==========================================
  // 7. RACING
  // ==========================================
  {
    slug: 'tt-r-230',
    name: 'TT-R 230',
    fullName: 'Yamaha TT-R 230',
    category: 'Racing',
    tagline: 'A rainha das trilhas off-road e enduro: robusta, confiável e feita para pura terra.',
    description: 'Motocicleta off-road pura para trilhas e pistas fechadas, com motor 230cc 4 tempos refrigerado a ar, partida elétrica, chassi de berço semi-duplo e suspensões de longo curso.',
    overview: [
      'A Yamaha TT-R 230 é a moto off-road mais amada pelos trilheiros de Minas Gerais e de todo o Brasil.',
      'Seu motor 230cc de 4 tempos entrega torque forte e progressivo em baixas e médias rotações, permitindo superar subidas íngremes, pedras e lamaçais com facilidade e sem engasgos.',
      'Possui partida elétrica por botão, assento plano estilo competição de motocross, suspensão dianteira com 240 mm de curso e suspensão traseira Monocross com 220 mm de curso.'
    ],
    idealFor: 'Praticantes de trilha, enduro, lazer em propriedades rurais e quem busca uma máquina puramente off-road com manutenção simples e durabilidade lendária.',
    cylinderCapacity: '223 cc',
    engineType: 'Monocilíndrico 4 tempos, SOHC, 2 válvulas, refrigerado a ar',
    power: 'Aprox. 19 cv de torque trator para trilhas',
    torque: '1,8 kgf.m com foco em baixas rotações',
    brakes: 'Disco Dianteiro / Tambor Traseiro',
    startingSystem: 'Elétrica por botão',
    fuelCapacity: '7,2 Litros (reserva de 1,1L)',
    weight: '115 kg (peso seco aprox.)',
    featured: true,
    mainImage: '/images/motos/tt-r-230-competition-blue.webp',
    galleryImages: [
      '/images/motos/tt-r-230-competition-blue.webp'
    ],
    colors: [
      { name: 'Team Yamaha Blue (Azul Racing Oficial)', hex: '#002B7F', image: '/images/motos/tt-r-230-competition-blue.webp' }
    ],
    highlights: [
      {
        title: 'Partida Elétrica de Série',
        description: 'Ligue o motor com apenas um toque no botão, mesmo no meio de subidas difíceis na trilha.',
        iconName: 'Zap',
        category: 'Motor'
      },
      {
        title: 'Suspensão de Longo Curso',
        description: 'Garfo telescópico de 240 mm de curso na dianteira e Monocross de 220 mm na traseira.',
        iconName: 'Activity',
        category: 'Suspensão'
      },
      {
        title: 'Chassi Leve e Resistente',
        description: 'Quadro em aço tipo berço semi-duplo feito para aguentar impactos severos off-road.',
        iconName: 'ShieldCheck',
        category: 'Design'
      },
      {
        title: 'Pneus com Cravos para Terra',
        description: 'Pneu dianteiro aro 21 e traseiro aro 18 com cravos altos para tração total na lama.',
        iconName: 'Sliders',
        category: 'Freios'
      }
    ],
    specifications: [
      {
        title: 'Motor & Transmissão',
        items: [
          { label: 'Cilindrada', value: '223 cc' },
          { label: 'Tipo', value: 'Monocilíndrico, 4 tempos, SOHC, 2 válvulas, refrigeração a ar' },
          { label: 'Alimentação', value: 'Carburador Teikei Y26P' },
          { label: 'Câmbio', value: '6 velocidades com embreagem multidisco em banho de óleo' }
        ]
      },
      {
        title: 'Suspensão & Freios',
        items: [
          { label: 'Suspensão Dianteira', value: 'Garfo telescópico (curso de 240 mm)' },
          { label: 'Suspensão Traseira', value: 'Monocross com Link ajustável (curso de 220 mm)' },
          { label: 'Freio Dianteiro', value: 'Disco hidráulico de 220 mm' },
          { label: 'Freio Traseiro', value: 'Tambor mecânico de 130 mm' }
        ]
      },
      {
        title: 'Dimensões & Peso',
        items: [
          { label: 'Tanque de Combustível', value: '7,2 Litros' },
          { label: 'Peso Seco', value: '115 kg' },
          { label: 'Altura do Assento', value: '870 mm' },
          { label: 'Distância do Solo', value: '295 mm' },
          { label: 'Pneu Dianteiro / Traseiro', value: '80/100-21 51M e 100/100-18 59M Pirelli / Cheng Shin' }
        ]
      }
    ],
    seoTitle: 'Yamaha TT-R 230 em Nanuque MG | Moto de Trilha Off-Road GM Motos',
    seoDescription: 'Conheça a Yamaha TT-R 230 na GM Motos em Nanuque-MG. A clássica moto de trilha com partida elétrica, suspensão de 240mm e consulte condições no WhatsApp.',
    whatsappMessage: 'Olá! Vi a Yamaha TT-R 230 no site da GM Motos e gostaria de consultar as condições disponíveis.',
    relatedSlugs: ['lander-connected', 'crosser-150-z-abs']
  }
];

export const MOTORCYCLE_CATEGORIES: { id: Motorcycle['category']; label: string; count: number; description: string }[] = [
  { id: 'Ciclomotor', label: 'Ciclomotor', count: 1, description: 'Mobilidade elétrica prática, inteligente e sustentável' },
  { id: 'Scooter', label: 'Scooter', count: 5, description: 'Conveniência, câmbio automático e tecnologia de ponta' },
  { id: 'Street', label: 'Street', count: 4, description: 'Economia, robustez e agilidade para o trânsito diário' },
  { id: 'Trail', label: 'Trail', count: 4, description: 'Versatilidade total para encarar asfalto e terra com conforto' },
  { id: 'Esportiva', label: 'Esportiva', count: 2, description: 'DNA de corrida R-World, alta rotação e aerodinâmica' },
  { id: 'MT-Series', label: 'MT-Series', count: 2, description: 'Master of Torque com visual agressivo e acelerações brutais' },
  { id: 'Racing', label: 'Racing', count: 1, description: 'Pura terra, aventura em trilhas e pistas off-road' },
];

export function getMotorcycleBySlug(slug: string): Motorcycle | undefined {
  return MOTORCYCLES_DATA.find((m) => m.slug === slug);
}

export function getMotorcyclesByCategory(category: string): Motorcycle[] {
  if (category === 'Todas' || !category) return MOTORCYCLES_DATA;
  return MOTORCYCLES_DATA.filter((m) => m.category === category);
}
