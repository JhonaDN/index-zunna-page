export const colors = {
  rosa: '#D4537E',
  verde: '#5DCAA5',
  ambar: '#EF9F27',
  carbon: '#2C2C2A',
  crema: '#FAF6F1',
};

const { rosa, verde, ambar, carbon, crema } = colors;

export const servicios = [
  {
    titulo: 'Branding y logos',
    desc: 'Creamos o remodelamos tu logo y construimos una identidad completa: paleta de colores, tipografías y guía de usos para que tu marca se vea coherente en todos lados.',
    tags: 'logo · paleta · manual de marca',
    color: rosa,
    giro: '-0.6deg',
  },
  {
    titulo: 'Redes sociales y contenido',
    desc: 'Manejamos tus redes y creamos el contenido: diseño de posts, calendario editorial y una línea gráfica que hace que tu perfil se reconozca al instante.',
    tags: 'instagram · tiktok · calendario',
    color: verde,
    giro: '0.5deg',
  },
  {
    titulo: 'Edición de video',
    desc: 'Editamos tus videos para redes, promociones o presentaciones: ritmo, música, subtítulos y gráficos que mantienen a tu audiencia mirando.',
    tags: 'reels · promos · motion',
    color: ambar,
    giro: '0.4deg',
  },
  {
    titulo: 'Diseño y desarrollo web',
    desc: 'Diseñamos y desarrollamos tu sitio: rápido, responsive y alineado con tu marca, desde una landing sencilla hasta un sitio completo.',
    tags: 'landing · sitio completo · e-commerce',
    color: rosa,
    giro: '-0.4deg',
  },
];

export const fases = [
  {
    num: '01',
    titulo: 'Conversamos',
    desc: 'Nos cuentas tu idea, tu negocio y lo que necesitas. Escuchamos antes de proponer.',
    color: rosa,
    giro: '-0.8deg',
  },
  {
    num: '02',
    titulo: 'Proponemos',
    desc: 'Recibes una propuesta clara: alcance, tiempos y precio. Sin letra pequeña.',
    color: verde,
    giro: '0.6deg',
  },
  {
    num: '03',
    titulo: 'Creamos',
    desc: 'Diseñamos y te mostramos avances. Tu feedback forma parte del proceso.',
    color: ambar,
    giro: '-0.5deg',
  },
  {
    num: '04',
    titulo: 'Entregamos',
    desc: 'Recibes todos los archivos listos para usar, con guía de uso incluida.',
    color: rosa,
    giro: '0.7deg',
  },
];

export const piezas = [
  {
    id: 'port-1',
    nombre: 'Proyecto de branding',
    cat: 'branding',
    color: rosa,
    giro: '-0.7deg',
    placeholder: 'Arrastra aquí una imagen de un proyecto de branding',
  },
  {
    id: 'port-2',
    nombre: 'Contenido para redes',
    cat: 'social media',
    color: verde,
    giro: '0.5deg',
    placeholder: 'Arrastra aquí un diseño de post o feed',
  },
  {
    id: 'port-3',
    nombre: 'Sitio web',
    cat: 'web',
    color: ambar,
    giro: '-0.4deg',
    placeholder: 'Arrastra aquí un screenshot de un sitio web',
  },
  {
    id: 'port-4',
    nombre: 'Video promocional',
    cat: 'video',
    color: rosa,
    giro: '0.6deg',
    placeholder: 'Arrastra aquí un frame de un video',
  },
  {
    id: 'port-5',
    nombre: 'Rediseño de logo',
    cat: 'branding',
    color: verde,
    giro: '-0.5deg',
    placeholder: 'Arrastra aquí un antes/después de logo',
  },
  {
    id: 'port-6',
    nombre: 'Campaña completa',
    cat: 'integral',
    color: ambar,
    giro: '0.4deg',
    placeholder: 'Arrastra aquí una pieza de campaña',
  },
];

export const paquetes = [
  {
    nombre: 'Semilla',
    para: 'Para quien está empezando y necesita una base de marca sólida.',
    precio: '$150',
    destacado: false,
    giro: '-0.6deg',
    sombra: verde,
    fondo: crema,
    texto: carbon,
    check: verde,
    ctaFondo: carbon,
    ctaTexto: crema,
    incluye: [
      'Diseño o remodelación de logo',
      'Paleta de colores y tipografías',
      'Guía básica de usos',
      '2 rondas de cambios',
    ],
  },
  {
    nombre: 'Crecimiento',
    para: 'Para negocios que quieren presencia constante en redes.',
    precio: '$350',
    destacado: true,
    giro: '0deg',
    sombra: rosa,
    fondo: carbon,
    texto: crema,
    check: ambar,
    ctaFondo: ambar,
    ctaTexto: carbon,
    incluye: [
      'Todo lo del plan Semilla',
      'Manejo de redes (1 mes)',
      '12 posts diseñados + calendario',
      '4 videos editados para reels',
      'Reporte de resultados',
    ],
  },
  {
    nombre: 'Marca completa',
    para: 'Para marcas que quieren identidad, redes y web de una vez.',
    precio: '$700',
    destacado: false,
    giro: '0.6deg',
    sombra: ambar,
    fondo: crema,
    texto: carbon,
    check: rosa,
    ctaFondo: carbon,
    ctaTexto: crema,
    incluye: [
      'Todo lo del plan Crecimiento',
      'Sitio web (hasta 5 secciones)',
      'Diseño responsive',
      'Manual de marca completo',
      'Soporte 30 días post-entrega',
    ],
  },
];

export const contactos = [
  { canal: 'WhatsApp', valor: 'Próximamente', color: verde, giro: '-0.8deg' },
  { canal: 'Instagram', valor: 'Próximamente', color: rosa, giro: '0.6deg' },
  { canal: 'Email', valor: 'Próximamente', color: ambar, giro: '-0.5deg' },
];
