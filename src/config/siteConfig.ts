export type HighlightIconName =
  | 'sparkles'
  | 'instagram'
  | 'message-circle'
  | 'star'
  | 'bookmark'
  | 'map-pin'
  | 'calendar'
  | 'info'
  | 'receipt';

export type ServiceIconName =
  | 'brush'
  | 'sparkles'
  | 'eye'
  | 'palette'
  | 'heart'
  | 'crown';

export interface CategoryLink {
  id: string;
  label: string;
  href: string;
}

export interface HighlightCardItem {
  id: string;
  icon: HighlightIconName;
  title: string;
  description: string;
  href: string;
}

export type ServiceCategoryId =
  | 'noivas'
  | 'formandas'
  | 'maquiagens'
  | 'penteados'
  | 'cursos';

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
}

export interface ServiceGridItem {
  id: string;
  category: ServiceCategoryId;
  icon: ServiceIconName;
  label: string;
  pricePrefix?: string;
  price?: string;
  duration?: string;
  href: string;
}

export interface ProductionItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  postUrl: string;
}

export interface FeedbackItem {
  id: string;
  alt: string;
  imageUrl: string;
}

export interface FloatingContactConfig {
  enabled: boolean;
  label: string;
  href: string;
  backgroundColor: string;
  iconColor: string;
  icon: 'whatsapp' | 'message-circle' | 'phone' | 'calendar' | 'instagram';
}

export interface NoticeItem {
  id: string;
  title: string;
  description: string;
}

export interface JanaMakeupConfig {
  brand: {
    name: string;
    subtitle: string;
    artistPhotoUrl: string;
    logoUrl: string;
    monogram: string;
  };
  categories: CategoryLink[];
  booking: {
    title: string;
    subtitle: string;
    href: string;
  };
  highlights: HighlightCardItem[];
  servicesSection: {
    titlePrefix: string;
    titleHighlight: string;
    categories: ServiceCategory[];
    items: ServiceGridItem[];
  };
  feedbacksSection: {
    titlePrefix: string;
    titleHighlight: string;
    viewAllLabel: string;
    items: FeedbackItem[];
  };
  productionsSection: {
    titlePrefix: string;
    titleHighlight: string;
    viewAllLabel: string;
    viewAllHref: string;
    items: ProductionItem[];
  };
  locationSection: {
    titlePrefix: string;
    titleHighlight: string;
    studioPhotoUrl: string;
    studioPhotoCaption: string;
    mapEmbedUrl: string;
    addressLabel: string;
    addressValue: string;
    directionsLabel: string;
    directionsHref: string;
  };
  noticesSection: {
    titlePrefix: string;
    titleHighlight: string;
    items: NoticeItem[];
  };
  footer: {
    brandName: string;
    copyright: string;
  };
  floatingContact: FloatingContactConfig;
}

/**
 * Arquivo central de configuração da Jana Makeup.
 * Substitua os campos vazios ("") e textos neutros pelos dados,
 * fotos, links e endereço oficiais assim que estiverem definidos.
 */
export const siteConfig: JanaMakeupConfig = {
  brand: {
    name: 'Daisy Pamplona',
    subtitle: 'maquiadora e penteadista profissional com atendimento a domicilio',
    artistPhotoUrl: '/assets/aistudio/maquiadora_35c3e95a.png',
    logoUrl: '',
    monogram: 'JM',
  },

  categories: [],

  booking: {
    title: 'Agendar meu horário',
    subtitle: 'Atendimento pelo WhatsApp',
    href: 'https://wa.me/558694399057',
  },

  highlights: [
    {
      id: 'destaque-1',
      icon: 'sparkles',
      title: 'Minhas produções',
      description: 'Confira os trabalhos realizados',
      href: '#producoes',
    },
    {
      id: 'destaque-2',
      icon: 'receipt',
      title: 'Tabela de preços',
      description: 'Consulte serviços e valores',
      href: '#servicos',
    },
    {
      id: 'destaque-feedbacks',
      icon: 'star',
      title: 'Feedbacks',
      description: 'Veja depoimentos de clientes e alunas',
      href: '#feedbacks',
    },
    {
      id: 'destaque-3',
      icon: 'instagram',
      title: 'Instagram oficial',
      description: 'Acompanhe novidades e bastidores',
      href: 'https://www.instagram.com/atelierdaisypamplona?utm_source=ig_web_button_share_sheet&evlk=ZDNlZDc0MzIxNw==',
    },
    {
      id: 'destaque-4',
      icon: 'info',
      title: 'Avisos importantes',
      description: 'Políticas de agendamento e atendimento',
      href: '#avisos-importantes',
    },
  ],

  feedbacksSection: {
    titlePrefix: 'Feedback das',
    titleHighlight: 'Clientes e Alunas',
    viewAllLabel: 'Ver todos',
    items: [
      { id: 'fb-01', alt: 'Feedback de cliente 01', imageUrl: '/assets/aistudio/feedbac_01_f853df7a.jpeg' },
      { id: 'fb-02', alt: 'Feedback de cliente 02', imageUrl: '/assets/aistudio/feedbac_02_47b12a10.jpeg' },
      { id: 'fb-03', alt: 'Feedback de aluna 03', imageUrl: '/assets/aistudio/feedbac_03_aff8676a.jpeg' },
      { id: 'fb-04', alt: 'Feedback de cliente 04', imageUrl: '/assets/aistudio/feedbac_04_49a77d97.jpeg' },
      { id: 'fb-05', alt: 'Feedback de cliente 05', imageUrl: '/assets/aistudio/feedbac_05_d608e050.jpeg' },
      { id: 'fb-06', alt: 'Feedback de cliente 06', imageUrl: '/assets/aistudio/feedbac_06_89bc2c64.jpeg' },
      { id: 'fb-07', alt: 'Feedback de cliente 07', imageUrl: '/assets/aistudio/feedbac_07_dc41665d.jpeg' },
      { id: 'fb-08', alt: 'Feedback de cliente 08', imageUrl: '/assets/aistudio/feedbac_08_637de4cc.jpeg' },
      { id: 'fb-09', alt: 'Feedback de cliente 09', imageUrl: '/assets/aistudio/feedbac_09_71e25fd5.jpeg' },
      { id: 'fb-10', alt: 'Feedback de noiva 10', imageUrl: '/assets/aistudio/feedbac_10_2fda5a34.jpeg' },
    ],
  },

  servicesSection: {
    titlePrefix: 'Nossos',
    titleHighlight: 'serviços',
    categories: [
      { id: 'noivas', label: 'Noivas' },
      { id: 'formandas', label: 'Formandas' },
      { id: 'maquiagens', label: 'Maquiagens' },
      { id: 'penteados', label: 'Penteados' },
      { id: 'cursos', label: 'Cursos' },
    ],
    items: [
      {
        id: 'srv-1',
        category: 'noivas',
        icon: 'heart',
        label: 'Noiva civil',
        price: 'R$ 250',
        duration: '1h30',
        href: 'https://wa.me/558694399057?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20Noiva%20civil%20(R%24%20250).',
      },
      {
        id: 'srv-2',
        category: 'noivas',
        icon: 'sparkles',
        label: 'Noiva ar livre',
        price: 'R$ 350',
        duration: '2h',
        href: 'https://wa.me/558694399057?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20Noiva%20ar%20livre%20(R%24%20350).',
      },
      {
        id: 'srv-3',
        category: 'noivas',
        icon: 'crown',
        label: 'Noiva clássica',
        price: 'R$ 450',
        duration: '2h30',
        href: 'https://wa.me/558694399057?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20Noiva%20cl%C3%A1ssica%20(R%24%20450).',
      },
      {
        id: 'srv-4',
        category: 'formandas',
        icon: 'crown',
        label: 'Make formanda clássica',
        price: 'R$ 180',
        duration: '1h30',
        href: 'https://wa.me/558694399057?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20Make%20formanda%20cl%C3%A1ssica%20(R%24%20180).',
      },
      {
        id: 'srv-5',
        category: 'formandas',
        icon: 'sparkles',
        label: 'Make formanda premium',
        price: 'R$ 230',
        duration: '2h',
        href: 'https://wa.me/558694399057?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20Make%20formanda%20premium%20(R%24%20230).',
      },
      {
        id: 'srv-7',
        category: 'maquiagens',
        icon: 'palette',
        label: 'Make natural soft',
        price: 'R$ 100,00',
        duration: '1h',
        href: 'https://wa.me/558694399057?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20Make%20natural%20soft%20(R%24%20100%2C00).',
      },
      {
        id: 'srv-8',
        category: 'maquiagens',
        icon: 'sparkles',
        label: 'Make glow',
        price: 'R$ 180',
        duration: '1h30',
        href: 'https://wa.me/558694399057?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20Make%20glow%20(R%24%20180).',
      },
      {
        id: 'srv-9',
        category: 'maquiagens',
        icon: 'brush',
        label: 'Make soft glam',
        price: 'R$ 160',
        duration: '1h',
        href: 'https://wa.me/558694399057?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20Make%20soft%20glam%20(R%24%20160).',
      },
      {
        id: 'srv-10',
        category: 'maquiagens',
        icon: 'eye',
        label: 'Make social noturna',
        price: 'R$ 130',
        duration: '1h',
        href: 'https://wa.me/558694399057?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20Make%20social%20noturna%20(R%24%20130).',
      },
      {
        id: 'srv-11',
        category: 'maquiagens',
        icon: 'eye',
        label: 'Make social olho marrom',
        price: 'R$ 150',
        duration: '1h30',
        href: 'https://wa.me/558694399057?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20Make%20social%20olho%20marrom%20(R%24%20150).',
      },
      {
        id: 'srv-12',
        category: 'penteados',
        icon: 'crown',
        label: 'Penteado Social',
        pricePrefix: 'A partir de',
        price: 'R$ 150,00',
        duration: '1h30',
        href: 'https://wa.me/558694399057?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20Penteado%20Social%20(a%20partir%20de%20R%24%20150%2C00).',
      },
      {
        id: 'srv-13',
        category: 'penteados',
        icon: 'sparkles',
        label: 'Semi-preso ou Ondas',
        price: 'R$ 120,00',
        duration: '1h',
        href: 'https://wa.me/558694399057?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20Semi-preso%20ou%20Ondas%20(R%24%20120%2C00).',
      },
      {
        id: 'srv-14',
        category: 'penteados',
        icon: 'brush',
        label: 'Escova Modelada ou Ondas',
        pricePrefix: 'A partir de',
        price: 'R$ 80,00',
        duration: '1h',
        href: 'https://wa.me/558694399057?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20Escova%20Modelada%20ou%20Ondas%20(a%20partir%20de%20R%24%2080%2C00).',
      },
      {
        id: 'srv-15',
        category: 'penteados',
        icon: 'sparkles',
        label: 'Penteado cacheado semi preso',
        price: 'R$ 150,00',
        duration: '1h',
        href: 'https://wa.me/558694399057?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20Penteado%20cacheado%20semi%20preso%20(R%24%20150%2C00).',
      },
      {
        id: 'srv-16',
        category: 'penteados',
        icon: 'crown',
        label: 'Penteado cacheado',
        price: 'R$ 180,00',
        duration: '1h',
        href: 'https://wa.me/558694399057?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20Penteado%20cacheado%20(R%24%20180%2C00).',
      },
      {
        id: 'srv-17',
        category: 'penteados',
        icon: 'heart',
        label: 'Penteado cacheado social',
        price: 'R$ 150,00',
        duration: '1h',
        href: 'https://wa.me/558694399057?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20Penteado%20cacheado%20social%20(R%24%20150%2C00).',
      },
      {
        id: 'srv-18',
        category: 'cursos',
        icon: 'palette',
        label: 'Curso de automaquiagem',
        price: 'R$ 350,00',
        href: 'https://wa.me/558694399057?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20Curso%20de%20automaquiagem%20(R%24%20350%2C00).',
      },
    ],
  },

  productionsSection: {
    titlePrefix: 'Minhas',
    titleHighlight: 'produções',
    viewAllLabel: 'Ver todos',
    viewAllHref: 'https://www.instagram.com/atelierdaisypamplona?utm_source=ig_web_button_share_sheet&evlk=ZDNlZDc0MzIxNw==',
    items: [
      {
        id: 'prod-1',
        title: 'Produção 01',
        subtitle: 'Ver no Instagram',
        imageUrl: '/assets/aistudio/produ__o__1_da3ccdbc.png',
        postUrl: 'https://www.instagram.com/p/DWSUG1mFBUK/?utm_source=ig_web_copy_link&fqnt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
      },
      {
        id: 'prod-2',
        title: 'Produção 02',
        subtitle: 'Ver no Instagram',
        imageUrl: '/assets/aistudio/produ__o_2_5d01fa0b.png',
        postUrl: 'https://www.instagram.com/p/DWH5QydCYSR/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
      },
      {
        id: 'prod-3',
        title: 'Produção 03',
        subtitle: 'Ver no Instagram',
        imageUrl: '/assets/aistudio/produ__o_3_51d3afd1.png',
        postUrl: 'https://www.instagram.com/p/DV6icIYDjNw/?utm_source=ig_web_copy_link&knvt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
      },
      {
        id: 'prod-4',
        title: 'Produção 04',
        subtitle: 'Ver no Instagram',
        imageUrl: '/assets/aistudio/produ__o_4_0fb49813.png',
        postUrl: 'https://www.instagram.com/p/Dgnn46AmXQ_/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
      },
      {
        id: 'prod-5',
        title: 'Produção 05',
        subtitle: 'Ver no Instagram',
        imageUrl: '/assets/aistudio/produ__o_5_c25f8380.png',
        postUrl: 'https://www.instagram.com/p/DZnDvyYEW-s/?utm_source=ig_web_copy_link&knvt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
      },
      {
        id: 'prod-6',
        title: 'Produção 06',
        subtitle: 'Ver no Instagram',
        imageUrl: '/assets/aistudio/produ__o_6_7836e469.png',
        postUrl: 'https://www.instagram.com/p/DgNxXidFmzG/?utm_source=ig_web_copy_link&bqrl=NTc4MTIwNjQ2YQ==',
      },
    ],
  },

  locationSection: {
    titlePrefix: 'Venha nos',
    titleHighlight: 'visitar',
    studioPhotoUrl: '',
    studioPhotoCaption: 'Foto do ambiente a inserir',
    mapEmbedUrl: '',
    addressLabel: 'Endereço',
    addressValue: 'Endereço oficial a definir',
    directionsLabel: 'Como chegar',
    directionsHref: '',
  },

  noticesSection: {
    titlePrefix: 'Avisos',
    titleHighlight: 'importantes',
    items: [
      {
        id: 'aviso-sinal',
        title: 'Sinal de agendamento',
        description:
          'O horário será reservado após o pagamento do sinal de 30% do valor total. O valor será descontado do total do procedimento.',
      },
      {
        id: 'aviso-acompanhantes',
        title: 'Acompanhantes',
        description:
          'Para maior conforto e organização do espaço, não é permitida a presença de acompanhantes.',
      },
      {
        id: 'aviso-horario',
        title: 'Horário de atendimento',
        description: 'Atendo somente com horários marcados.',
      },
      {
        id: 'aviso-atrasos',
        title: 'Atrasos',
        description:
          'Atrasos poderão gerar uma taxa adicional de R$ 15,00 e comprometer o tempo do atendimento.',
      },
      {
        id: 'aviso-desistencia',
        title: 'Desistência',
        description:
          'Em caso de desistência, o valor pago no momento de fechamento do horário não será devolvido.',
      },
    ],
  },

  footer: {
    brandName: 'Daisy Pamplona',
    copyright: '© 2026 Jana Makeup · Todos os direitos reservados',
  },

  floatingContact: {
    enabled: true,
    label: 'WhatsApp',
    href: 'https://wa.me/558694399057',
    backgroundColor: '#C99D36',
    iconColor: '#1C1508',
    icon: 'whatsapp',
  },
};
