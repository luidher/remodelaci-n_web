import { publicAssetUrl } from '../utils/publicAssetUrl.js'

export const METAL_FINISHES = [
  {
    id: 'gold-14k',
    name: 'Oro Amarillo 14K',
    shortName: 'Oro 14K',
    swatch: 'linear-gradient(135deg, #f6e29c 0%, #d4af37 52%, #9a7418 100%)',
    color: 0xd9b24c,
    metalness: 0.96,
    roughness: 0.18,
    clearcoat: 0.25
  },
  {
    id: 'gold-10k',
    name: 'Oro Clásico 10K',
    shortName: 'Oro 10K',
    swatch: 'linear-gradient(135deg, #efd789 0%, #c69a2c 55%, #8a6614 100%)',
    color: 0xc99f38,
    metalness: 0.92,
    roughness: 0.24,
    clearcoat: 0.18
  },
  {
    id: 'white-gold',
    name: 'Oro Blanco 14K',
    shortName: 'Oro Blanco',
    swatch: 'linear-gradient(135deg, #ffffff 0%, #dbe2ea 55%, #9aa6b8 100%)',
    color: 0xe3e8ef,
    metalness: 0.96,
    roughness: 0.14,
    clearcoat: 0.35
  },
  {
    id: 'rose-gold',
    name: 'Oro Rosa 14K',
    shortName: 'Oro Rosa',
    swatch: 'linear-gradient(135deg, #f8d4c4 0%, #d8947b 55%, #a45e47 100%)',
    color: 0xdca087,
    metalness: 0.95,
    roughness: 0.19,
    clearcoat: 0.25
  }
]

export const GEM_STONES = [
  {
    id: 'ruby',
    name: 'Rubí Carmesí',
    color: 0x9e1129,
    emissive: 0x240208,
    swatch: '#a6122c',
    transmission: 0.45,
    roughness: 0.1,
    ior: 1.77
  },
  {
    id: 'sapphire',
    name: 'Zafiro Real',
    color: 0x13388f,
    emissive: 0x051136,
    swatch: '#163d99',
    transmission: 0.5,
    roughness: 0.09,
    ior: 1.77
  },
  {
    id: 'diamond',
    name: 'Diamante / Zircón',
    color: 0xf4f8ff,
    emissive: 0x101828,
    swatch: '#eef4ff',
    transmission: 0.82,
    roughness: 0.04,
    ior: 2.41
  },
  {
    id: 'onyx',
    name: 'Ónix Imperial',
    color: 0x13161f,
    emissive: 0x040507,
    swatch: '#1a1f2b',
    transmission: 0.0,
    roughness: 0.14,
    ior: 1.54
  },
  {
    id: 'emerald',
    name: 'Esmeralda',
    color: 0x0c6b47,
    emissive: 0x021f14,
    swatch: '#0f7a52',
    transmission: 0.48,
    roughness: 0.11,
    ior: 1.58
  }
]

export const CATEGORIES = [
  { id: 'all', label: 'Toda la Colección' },
  { id: 'graduacion', label: 'Anillos de Graduación' },
  { id: 'bodas', label: 'Bodas y Compromiso' },
  { id: 'heraldicos', label: 'Heráldicos' },
  { id: 'internacional', label: 'Internacionales y Zamorano' }
]

export const RING_MODELS_3D = [
  {
    id: 'engagement-9mm',
    label: 'Solitario 9mm',
    fileName: 'engagement-9mm.glb',
    url: publicAssetUrl('models/engagement-9mm.glb'),
    hasSeparateGem: false
  },
  {
    id: 'sample-band01',
    label: 'Argolla Clásica',
    fileName: 'sample-band01.glb',
    url: publicAssetUrl('models/sample-band01.glb'),
    hasSeparateGem: false
  },
  {
    id: 'jewelry',
    label: 'Graduación 3D',
    fileName: 'jewelry.glb',
    url: publicAssetUrl('models/jewelry.glb'),
    hasSeparateGem: true
  }
]

export function getRingModel3D(modelId) {
  return RING_MODELS_3D.find((m) => m.id === modelId) || RING_MODELS_3D[2]
}

export const RINGS_CATALOG = [
  {
    id: 'clasico-1946',
    name: 'Clásico Fundador 1946',
    category: 'graduacion',
    categoryLabel: 'Graduación · Diversificado',
    badge: 'Edición Histórica',
    year: '1946',
    image: publicAssetUrl('images/rings/clasico-1946.jpg'),
    imageAlt:
      'Anillo de graduación Clásico Fundador 1946 en oro amarillo 10K con piedra cabujón rubí carmesí sobre terciopelo azul marino',
    metalId: 'gold-10k',
    gemId: 'ruby',
    modelId: 'jewelry',
    initialAngle: { theta: 0.55, phi: 1.05 },
    specs: ['Oro 10K / 14K', 'Cabujón Rubí Carmesí', 'Grabado interior personalizado'],
    priceNote: 'Fabricación a medida · Garantía de por vida',
    description:
      'Inspirado en el primer anillo de graduación fabricado por De La Riva en Guatemala en 1946. Relieve lateral cincelado a mano con acabado antiguo y bisel pulido a espejo.'
  },
  {
    id: 'soberano-2000',
    name: 'Soberano Edición 2000',
    category: 'graduacion',
    categoryLabel: 'Graduación · Universitarios',
    badge: 'Más Solicitado',
    year: '2000',
    image: publicAssetUrl('images/rings/soberano-2000.jpg'),
    imageAlt:
      'Anillo universitario Soberano Edición 2000 en oro amarillo 14K con laureles académicos y gema zafiro azul real',
    metalId: 'gold-14k',
    gemId: 'sapphire',
    modelId: 'jewelry',
    initialAngle: { theta: -0.65, phi: 1.0 },
    specs: ['Oro 14K / 10K', 'Zafiro Azul Facetado', 'Emblema de carrera y promoción'],
    priceNote: 'Diseño universitario insignia · Garantía de por vida',
    description:
      'Evolución del icónico diseño del año 2000 para graduandos universitarios. Combina laureles en alto relieve oxidado con una gema zafiro real tallada en bisel acanalado.'
  },
  {
    id: 'imperial-highschool',
    name: 'Imperial High School',
    category: 'graduacion',
    categoryLabel: 'Graduación · High School',
    badge: 'Contemporáneo',
    year: '2026',
    image: publicAssetUrl('images/rings/imperial-highschool.jpg'),
    imageAlt:
      'Anillo High School en oro blanco 14K con piedra zafiro azul profundo en corte cojín y hombros arquitectónicos',
    metalId: 'white-gold',
    gemId: 'sapphire',
    modelId: 'jewelry',
    initialAngle: { theta: 0.35, phi: 0.95 },
    specs: ['Oro Blanco 14K / Plata', 'Corte Cojín Zafiro', 'Bisel con graneado fino'],
    priceNote: 'Personalizable en talla y gema · Garantía de por vida',
    description:
      'Líneas arquitectónicas contemporáneas pensadas para promociones de High School y Secundaria. Su perfil estilizado equilibra sobriedad moderna con presencia académica.'
  },
  {
    id: 'zamorano-onyx',
    name: 'Zamorano & Internacional',
    category: 'internacional',
    categoryLabel: 'Internacionales · Zamorano',
    badge: 'Emblema Incrustado',
    year: '1970',
    image: publicAssetUrl('images/rings/zamorano-onyx.jpg'),
    imageAlt:
      'Anillo académico Zamorano en oro amarillo 14K con mesa plana de ónix negro e incrustación de laureles en oro',
    metalId: 'gold-14k',
    gemId: 'onyx',
    modelId: 'jewelry',
    initialAngle: { theta: -0.4, phi: 1.1 },
    specs: ['Oro 14K', 'Ónix Negro Natural', 'Incrustación de escudo en oro'],
    priceNote: 'Estándar internacional · Garantía de por vida',
    description:
      'Pieza distinguida para graduados internacionales y del Zamorano. Mesa superior en ónix negro pulido con incrustación metálica de precisión y hombros geométricos satinados.'
  },
  {
    id: 'escudo-heraldico',
    name: 'Escudo Heráldico Real',
    category: 'heraldicos',
    categoryLabel: 'Heráldicos · Linaje',
    badge: 'Alta Orfebrería',
    year: '1886',
    image: publicAssetUrl('images/rings/escudo-heraldico.jpg'),
    imageAlt:
      'Anillo sello heráldico en oro amarillo 18K con escudo coronado grabado en relieve sobre terciopelo azul marino',
    metalId: 'gold-14k',
    gemId: 'gold-14k',
    modelId: 'jewelry',
    isSignet: true,
    initialAngle: { theta: 0.8, phi: 1.05 },
    specs: ['Oro 18K / 14K', 'Relieve heráldico profundo', 'Acabado satinado y espejo'],
    priceNote: 'Grabado personalizado de apellido o institución',
    description:
      'Anillo tipo sello clásico forjado bajo tradición familiar. Grabado profundo de escudos de armas, monogramas o insignias corporativas con fidelidad museográfica.'
  },
  {
    id: 'promesa-solitario',
    name: 'Promesa Eterna Solitario',
    category: 'bodas',
    categoryLabel: 'Bodas · Compromiso',
    badge: 'Alta Joyería',
    year: '1988',
    image: publicAssetUrl('images/rings/promesa-solitario.jpg'),
    imageAlt:
      'Anillo de compromiso solitario en oro blanco 18K con diamante brillante en seis uñas sobre seda azul noche',
    metalId: 'white-gold',
    gemId: 'diamond',
    modelId: 'engagement-9mm',
    initialAngle: { theta: 0.25, phi: 0.88 },
    specs: ['Oro Blanco 18K', 'Montura catedral 6 uñas', 'Diamante / Moissanita certificada'],
    priceNote: 'Asesoría privada de quilataje y talla',
    description:
      'Elegancia atemporal de la línea Contigo en tu Boda. Brazos catedral que elevan la piedra central para maximizar la entrada de luz y el destello en 360 grados.'
  },
  {
    id: 'alianza-matrimonio',
    name: 'Alianza Clásica Oro',
    category: 'bodas',
    categoryLabel: 'Bodas · Argollas',
    badge: 'Par de Argollas',
    year: '1988',
    image: publicAssetUrl('images/rings/alianza-matrimonio.jpg'),
    imageAlt:
      'Par de argollas de matrimonio en oro amarillo 18K con centro satinado, biseles pulidos y canal pavé',
    metalId: 'gold-14k',
    gemId: 'diamond',
    modelId: 'sample-band01',
    initialAngle: { theta: -0.9, phi: 1.0 },
    specs: ['Oro 18K / 14K', 'Interior Comfort-Fit', 'Opción pavé de diamantes'],
    priceNote: 'Grabado de nombres y fecha incluido',
    description:
      'Argollas de matrimonio forjadas sin soldaduras visibles para simbolizar unión perpetua. Combinan textura cepillada sedosa con biseles pulidos a espejo.'
  }
]

export const HERITAGE_TIMELINE = [
  {
    year: '1886',
    title: 'El Guadalete y la Visión Fundadora',
    text: 'Don Luis de la Riva y Ruíz inicia la trayectoria empresarial en Guatemala, sembrando los valores de excelencia y confianza que distinguen a la familia.'
  },
  {
    year: '1913',
    title: 'De La Riva Hnos.',
    text: 'Sus hijos Julio y Enrique fundan De La Riva Hnos., consolidando talleres artesanales de alta precisión.'
  },
  {
    year: '1946',
    title: 'Nace la Tradición del Anillo de Graduación',
    text: 'Don Enrique de la Riva, junto a L.G. Balfour Co. de Massachusetts, introduce en Guatemala y Centroamérica la tradición del anillo de graduación.'
  },
  {
    year: '1970',
    title: 'Primera Fábrica en Centroamérica',
    text: 'Juan Manuel de la Riva establece en Guatemala la primera fábrica de anillos de graduación, dominando el diseño de troqueles y fundición fina.'
  },
  {
    year: '1991–1997',
    title: 'Compromiso Educativo y Galardón De La Riva',
    text: 'Se funda el Concurso Nacional de Ortografía (1991) y el Galardón De La Riva a la Excelencia Estudiantil (1997) para honrar a los graduandos destacados.'
  },
  {
    year: 'Hoy',
    title: 'Más de 75 Años de Tradición Viva',
    text: 'Industrias De La Riva combina orfebrería tradicional con tecnología moderna y garantía de por vida en cada pieza.'
  }
]

export const LEGACY_COLLECTIONS = [
  {
    group: 'Anillos de Graduación',
    items: [
      'Diversificado',
      'High School',
      'Universitarios',
      'Preparatoria y 6to. Primaria',
      '3ro. Básico',
      'Anillos Internacionales',
      'Anillo Zamorano'
    ]
  },
  {
    group: 'Contigo en tu Boda',
    items: [
      'Argollas de Matrimonio',
      'Anillos de Compromiso',
      'Anillos de Promesa',
      'Argollas de Caballero',
      'Anillos tipo Jackets',
      'Copas Grabadas, Arras y Lazo'
    ]
  },
  {
    group: 'Líneas Especiales',
    items: [
      'Anillos Heráldicos',
      'Joyería de 15 Años',
      'Anillos de 18 Años',
      'Anillo y Dije de la Madre',
      'Joyería de Plata y Aretes de Bebé',
      'Reconocimientos Empresariales'
    ]
  }
]
