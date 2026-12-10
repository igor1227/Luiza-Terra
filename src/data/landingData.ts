export const PROFESSIONAL_INFO = {
  name: 'Dra. Luiza Terra',
  clinicName: 'Clínica Luiza Terra',
  profession: 'Cirurgiã-dentista',
  specialties: 'Endodontia e Reabilitação Oral',
  cro: 'CRO-MG 48271',
  role: 'Fundadora da Clínica Luiza Terra',
  location: 'Belo Horizonte/MG',
  locationFull: 'Belo Horizonte — Minas Gerais',
  whatsappUrl: 'https://wa.me/message/LNDIGI4GHFPDO1',
  instagramUrl: 'https://www.instagram.com/draluizaterra/',
  copyright: '© 2026 Dra. Luiza Terra.',
} as const;

export interface GalleryImageItem {
  id: string;
  src: string;
  alt: string;
  category: 'pessoas' | 'dentes';
}

export const HERO_IMAGE = {
  src: 'https://i.imgur.com/W5UmhdT.png',
  alt: 'Dra. Luiza Terra, cirurgiã-dentista em Belo Horizonte',
} as const;

export const ABOUT_PHOTO: GalleryImageItem = {
  id: 'luiza-terra-atendimento',
  src: 'https://i.imgur.com/M0YpwD2.png',
  alt: 'Dra. Luiza Terra, cirurgiã-dentista em Belo Horizonte',
  category: 'pessoas',
};

export const ROUTINE_PHOTO: GalleryImageItem = {
  id: 'luiza-terra-rotina',
  src: 'https://i.imgur.com/0UQxNAd.png',
  alt: 'Dra. Luiza Terra em sua rotina clínica na Clínica Luiza Terra',
  category: 'pessoas',
};

/**
 * Galeria organizada por categoria ("pessoas" e "dentes"),
 * preparada para receber novos registros futuramente.
 */
export const RESULT_GALLERY_IMAGES: GalleryImageItem[] = [
  {
    id: 'pessoas-01',
    src: 'https://i.imgur.com/Wfx6K4Q.png',
    alt: 'Registro de paciente sorrindo antes e depois',
    category: 'pessoas',
  },
  {
    id: 'pessoas-02',
    src: 'https://i.imgur.com/eIARIhn.png',
    alt: 'Registro de paciente com novo sorriso antes e depois',
    category: 'pessoas',
  },
  {
    id: 'pessoas-03',
    src: 'https://i.imgur.com/1zSrbAL.png',
    alt: 'Registro de sorriso feminino antes e depois',
    category: 'pessoas',
  },
  {
    id: 'pessoas-04',
    src: 'https://i.imgur.com/430E2gB.png',
    alt: 'Dra. Luiza Terra ao lado de paciente sorrindo',
    category: 'pessoas',
  },
  {
    id: 'dentes-01',
    src: 'https://i.imgur.com/Gzf4jOb.png',
    alt: 'Detalhe dental comparativo de sorriso 01',
    category: 'dentes',
  },
  {
    id: 'dentes-02',
    src: 'https://i.imgur.com/ilIQLD9.png',
    alt: 'Detalhe dental comparativo de sorriso 02',
    category: 'dentes',
  },
  {
    id: 'dentes-03',
    src: 'https://i.imgur.com/6YwP3l6.png',
    alt: 'Detalhe dental comparativo de sorriso 03',
    category: 'dentes',
  },
];

export interface NavTopic {
  label: string;
  href: string;
}

export const NAV_TOPICS: NavTopic[] = [
  {label: 'Sobre', href: '#sobre'},
  {label: 'Resultados', href: '#resultados'},
  {label: 'Diferenciais', href: '#diferenciais'},
  {label: 'Consulta', href: '#consulta'},
  {label: 'Rotina', href: '#rotina'},
  {label: 'Localização', href: '#localizacao'},
];

export interface TrustPillar {
  number: string;
  title: string;
  description: string;
  iconKey: 'user' | 'shield' | 'smile' | 'compass' | 'heart' | 'sparkles';
}

export const TRUST_PILLARS: TrustPillar[] = [
  {
    number: '01',
    title: 'Atendimento individualizado',
    description:
      'Cada paciente é ouvido com calma para que o cuidado respeite seu momento e suas expectativas.',
    iconKey: 'user',
  },
  {
    number: '02',
    title: 'Atuação em Endodontia',
    description:
      'Dedicação à preservação dental com condução cuidadosa e precisa em cada atendimento.',
    iconKey: 'shield',
  },
  {
    number: '03',
    title: 'Atuação em Reabilitação Oral',
    description:
      'Planejamento focado em devolver conforto, função e harmonia ao seu sorriso.',
    iconKey: 'smile',
  },
  {
    number: '04',
    title: 'Cuidado em cada etapa',
    description:
      'Acompanhamento próximo desde a primeira conversa até a conclusão de cada fase.',
    iconKey: 'compass',
  },
  {
    number: '05',
    title: 'Atenção a cada paciente',
    description:
      'Escuta ativa e orientações claras para que você compreenda cada possibilidade com tranquilidade.',
    iconKey: 'heart',
  },
  {
    number: '06',
    title: 'Experiência acolhedora',
    description:
      'Um ambiente pensado para oferecer respeito, conforto e serenidade durante toda a visita.',
    iconKey: 'sparkles',
  },
];

export interface ConsultationStep {
  number: string;
  title: string;
  description: string;
}

export const CONSULTATION_STEPS: ConsultationStep[] = [
  {
    number: '01',
    title: 'Entre em contato',
    description: 'Clique no botão e fale diretamente pelo WhatsApp.',
  },
  {
    number: '02',
    title: 'Agende seu horário',
    description: 'Combine o melhor horário para sua primeira consulta.',
  },
  {
    number: '03',
    title: 'Faça sua avaliação',
    description:
      'Tenha um primeiro contato para conversar sobre suas necessidades e conhecer as possibilidades de tratamento.',
  },
];
