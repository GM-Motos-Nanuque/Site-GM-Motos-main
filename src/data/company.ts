import { CompanyInfo } from '../types';

export const COMPANY_DATA: CompanyInfo = {
  name: 'GM Motos',
  tradeName: 'GM Motos Nanuque',
  tagline: 'Sua loja de motos e oficina especializada em Nanuque e região',
  address: {
    street: 'Av. Geraldo Romano',
    number: '268',
    neighborhood: 'Centro',
    city: 'Nanuque',
    state: 'Minas Gerais',
    stateCode: 'MG',
    zipCode: '39860-000',
    fullFormatted: 'Av. Geraldo Romano, 268 - Centro, Nanuque - MG, 39860-000',
  },
  phoneDisplay: '(33) 9926-8692',
  phoneRaw: '3399268692',
  whatsappDisplay: '(33) 9926-8692',
  whatsappNumber: '553399268692',
  whatsappUrl: 'https://wa.me/553399268692',
  hours: {
    weekdays: 'Segunda a sexta: 08:00 às 18:00',
    saturday: 'Sábado: 08:00 às 12:00',
    sunday: 'Domingo: Fechado',
  },
  geo: {
    latitude: -17.8427,
    longitude: -40.3541,
  },
  googleMapsUrl: 'https://maps.google.com/?q=Av.+Geraldo+Romano,+268,+Centro,+Nanuque+-+MG,+39860-000',
  googleMapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.545731998592!2d-40.35628872398579!3d-17.842700083124806!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x74cf9787df03433%3A0x6a00f2791e2b694b!2sAv.%20Geraldo%20Romano%2C%20268%20-%20Centro%2C%20Nanuque%20-%20MG%2C%2039860-000!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr',
  socials: {
    instagram: 'https://instagram.com/gmmotosnanuque',
    facebook: 'https://facebook.com/gmmotosnanuque',
  },
};

export function getWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${COMPANY_DATA.whatsappNumber}?text=${encoded}`;
}

export const HOME_FAQS = [
  {
    question: 'A GM Motos vende motos Yamaha 0 km em Nanuque?',
    answer: 'Sim! A GM Motos é referência em Nanuque e região no fornecimento de motocicletas Yamaha 0 km, abrangendo toda a linha de Ciclomotores, Scooters, Street, Trail, Esportivas, MT-Series e Racing com garantia de fábrica.',
  },
  {
    question: 'A GM Motos trabalha com motos seminovas?',
    answer: 'Sim, dispomos de um estoque selecionado de motos seminovas revisadas pela nossa equipe técnica, com procedência garantida, documentação regularizada e excelentes opções de negociação.',
  },
  {
    question: 'Onde fica localizada a GM Motos?',
    answer: 'Estamos localizados no coração de Nanuque – MG, na Av. Geraldo Romano, 268 – Centro (CEP 39860-000), com fácil acesso para clientes de toda a cidade e municípios vizinhos do Vale do Mucuri e regiões adjacentes.',
  },
  {
    question: 'A GM Motos possui oficina própria e peças originais?',
    answer: 'Sim, contamos com oficina mecânica estruturada para revisões periódicas, manutenção preventiva e corretiva, diagnóstico eletrônico, troca de óleo Yamalube e reposição de peças de qualidade.',
  },
  {
    question: 'Como consultar as condições comerciais e simulações de financiamento de uma Yamaha?',
    answer: 'Basta entrar em contato diretamente com nossa equipe pelo WhatsApp no botão do site ou pelo número (33) 9926-8692. Nossos consultores apresentam as opções de financiamento, entrada facilitada e simulações em tempo real.',
  },
  {
    question: 'Quais cidades da região a GM Motos atende?',
    answer: 'Além de Nanuque, atendemos motociclistas de Carlos Chagas, Serra dos Aimorés, Teófilo Otoni, Mucurici, Montanha, Posto da Mata e todo o extremo nordeste mineiro e divisa capixaba/baiana.',
  },
];
