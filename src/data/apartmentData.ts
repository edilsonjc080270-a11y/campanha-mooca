export const INTEREST_FORM_URL = 'https://forms.gle/ZRarpdqY5UL1kHYu5';

export interface FloorplanType {
  id: '2-suites' | '3-suites' | 'cobertura';
  tabLabel: string;
  title: string;
  area: string;
  areaSqm: number;
  suites: string;
  parking: string;
  ceiling: string;
  startingPrice: number;
  unitsAvailable: number;
  sunOrientation: string;
  summary: string;
  rooms: { name: string; dimensions: string }[];
  highlights: string[];
}

export interface GalleryItem {
  id: string;
  label: string;
  caption: string;
  areaTag: string;
  src: string;
  alt: string;
}

export interface ProximityItem {
  place: string;
  category: string;
  distance: string;
  time: string;
}

export const FLOORPLANS: FloorplanType[] = [
  {
    id: '2-suites',
    tabLabel: '2 Suítes · 78 m²',
    title: 'Apartamento Tipo — 2 Suítes',
    area: '78 m²',
    areaSqm: 78,
    suites: '2 suítes + lavabo',
    parking: '2 vagas cobertas',
    ceiling: '2,95 m livre',
    startingPrice: 1480000,
    unitsAvailable: 6,
    sunOrientation: 'Face Leste · Sol da manhã',
    summary:
      'Planta otimizada com living integrado à varanda gourmet nivelada, cozinha com iluminação natural direta e circulação íntima reservada.',
    rooms: [
      { name: 'Living e jantar integrados', dimensions: '6,40 × 3,85 m' },
      { name: 'Varanda gourmet coberta', dimensions: '5,20 × 2,10 m' },
      { name: 'Suíte principal com closet', dimensions: '4,10 × 3,45 m' },
      { name: 'Segunda suíte / escritório', dimensions: '3,60 × 3,15 m' },
    ],
    highlights: [
      'Hall social privativo com fechadura biométrica',
      'Infraestrutura completa para ar-condicionado VRF',
      'Piso nivelado entre sala e terraço sem desnível de soleira',
    ],
  },
  {
    id: '3-suites',
    tabLabel: '3 Suítes · 112 m²',
    title: 'Apartamento Amplo — 3 Suítes',
    area: '112 m²',
    areaSqm: 112,
    suites: '3 suítes + lavabo',
    parking: '2 vagas + depósito',
    ceiling: '2,95 m livre',
    startingPrice: 2150000,
    unitsAvailable: 4,
    sunOrientation: 'Face Norte · Iluminação contínua',
    summary:
      'Espaço generoso para famílias que valorizam ventilação cruzada, ilha central na cozinha aberta e varanda ampla voltada para a copa das árvores.',
    rooms: [
      { name: 'Living para 3 ambientes', dimensions: '7,80 × 4,20 m' },
      { name: 'Terraço gourmet panorâmico', dimensions: '6,90 × 2,40 m' },
      { name: 'Suíte master com 2 cubas', dimensions: '4,70 × 3,80 m' },
      { name: 'Suítes 2 e 3 independentes', dimensions: '3,75 × 3,30 m' },
    ],
    highlights: [
      'Elevador social direto no hall privativo da unidade',
      'Banho master com ventilação natural e ducha dupla',
      'Área de serviço reservada com acesso independente',
    ],
  },
  {
    id: 'cobertura',
    tabLabel: 'Cobertura · 142 m²',
    title: 'Cobertura Linear — Terraço Aberto',
    area: '142 m²',
    areaSqm: 142,
    suites: '3 suítes + terraço deck',
    parking: '3 vagas + carregador EV',
    ceiling: '3,20 m livre',
    startingPrice: 3190000,
    unitsAvailable: 2,
    sunOrientation: 'Vista 270° · Norte e Leste',
    summary:
      'Unidades exclusivas nos últimos pavimentos com pé-direito elevado de 3,20 m, terraço descoberto para spa privativo e vista desimpedida do bairro.',
    rooms: [
      { name: 'Salão social panorâmico', dimensions: '8,60 × 4,50 m' },
      { name: 'Terraço aberto com deck', dimensions: '8,60 × 3,60 m' },
      { name: 'Suíte master com varanda', dimensions: '5,10 × 4,00 m' },
      { name: 'Cozinha em ilha travertino', dimensions: '4,40 × 3,20 m' },
    ],
    highlights: [
      'Ponto estrutural reforçado para spa ou hidromassagem no terraço',
      '3 vagas determinadas com tomada individual de 22 kW',
      'Automação residencial entregue para iluminação e persianas',
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'fachada',
    label: 'Fachada Principal',
    caption: 'Concreto aparente, brises em madeira natural e floreiras irrigadas em todos os pavimentos.',
    areaTag: 'Arquitetura · Torneamento Leste-Norte',
    src: '/src/assets/images/hero_apartment_facade_1796947281371.jpg',
    alt: 'Fachada contemporânea do edifício Mirante Jardins com concreto aparente, brises de madeira e varandas arborizadas ao entardecer',
  },
  {
    id: 'living',
    label: 'Living e Varanda',
    caption: 'Integração total entre sala de estar em carvalho natural e varanda gourmet coberta.',
    areaTag: 'Unidade 112 m² · Piso-teto 2,95 m',
    src: '/src/assets/images/interior_living_balcony_1796947282645.jpg',
    alt: 'Sala de estar ampla integrada à varanda gourmet com mesa externa e vista para árvores urbanas',
  },
  {
    id: 'cozinha',
    label: 'Cozinha e Jantar',
    caption: 'Ilha escultórica em mármore travertino bruto, marcenaria fosca e esquadrias acústicas.',
    areaTag: 'Unidade 112 m² · Conceito aberto',
    src: '/src/assets/images/interior_kitchen_dining_1796947282705.jpg',
    alt: 'Cozinha integrada com ilha em travertino, armários em tom fendi fosco e mesa de jantar em carvalho',
  },
  {
    id: 'suite',
    label: 'Suíte Master',
    caption: 'Painel ripado em nogueira, iluminação difusa natural e isolamento acústico de 36 dB.',
    areaTag: 'Área íntima · Vidro duplo laminado',
    src: '/src/assets/images/interior_master_suite_1796947282803.jpg',
    alt: 'Suíte principal minimalista com painel de nogueira, roupa de cama clara e janelas amplas do piso ao teto',
  },
  {
    id: 'piscina',
    label: 'Raia no Rooftop',
    caption: 'Piscina aquecida com raia de 25 metros, deck em madeira cumaru e pergolado social no topo.',
    areaTag: '15º Pavimento · Lazer exclusivo',
    src: '/src/assets/images/amenity_rooftop_pool_1796947283707.jpg',
    alt: 'Piscina com raia de 25 metros na cobertura do edifício ao anoitecer com deck de madeira e pergolado de concreto',
  },
];

export const PROXIMITY_LIST: ProximityItem[] = [
  {
    place: 'Rua Oscar Freire',
    category: 'Gastronomia e compras',
    distance: '320 m',
    time: '4 min a pé',
  },
  {
    place: 'Estação Oscar Freire (Linha 4)',
    category: 'Mobilidade urbana',
    distance: '550 m',
    time: '7 min a pé',
  },
  {
    place: 'Parque Ibirapuera',
    category: 'Área verde e esporte',
    distance: '1,8 km',
    time: '6 min de bicicleta',
  },
  {
    place: 'Hospital Sírio-Libanês',
    category: 'Saúde de referência',
    distance: '3,1 km',
    time: '9 min de carro',
  },
];

export function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value);
}
