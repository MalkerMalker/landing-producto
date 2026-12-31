/* ==========================================================================
   Kaliber Chile — Catálogo completo, búsqueda, filtros, galería y pagos
   ========================================================================== */

const STORE_CONFIG = {
  name: 'Kaliber Chile',
  phone: '56931925956',
  email: 'kaliberchile@gmail.com',
  instagram: 'https://www.instagram.com/kaliberchile/'
};

const TRANSFER_CONFIG = {
  holder: 'Rodrigo Javier Manríquez Bastias',
  rut: '22.014.997-8',
  bank: 'Mercado Pago',
  accountType: 'Cuenta Vista',
  accountNumber: '1035048412',
  email: 'kaliberchile@gmail.com'
};

// Pega tus IDs cuando los tengas para activar analítica automática
const ANALYTICS_CONFIG = {
  metaPixelId: '',      // Ej: '123456789012345'
  ga4MeasurementId: ''  // Ej: 'G-XXXXXXXXXX'
};

const WARRANTY_POINTS = [
  {
    title: 'Falla de fábrica',
    detail: 'Si el producto presenta algún defecto al encenderlo o probarlo, gestionamos cambio o solución sin trámites complejos.'
  },
  {
    title: 'Daño en el transporte',
    detail: 'Si el paquete llega golpeado o con alguna pieza dañada, envíanos foto por WhatsApp al recibirlo.'
  },
  {
    title: 'Pedido incompleto o distinto',
    detail: 'Si falta algún accesorio indicado o recibes otro modelo, lo corregimos de inmediato.'
  },
  {
    title: 'Atención directa en Chile',
    detail: 'Soporte real por WhatsApp (+56 9 3192 5956) o correo (kaliberchile@gmail.com).'
  }
];

const FAQS = [
  {
    q: '¿Cómo pago por transferencia con Mercado Pago?',
    a: 'Dentro de cada producto haz clic en “Pagar por transferencia (Mercado Pago)” para ver los datos de la cuenta y copiarlos en un toque. Luego envíanos el comprobante y tu dirección por WhatsApp para coordinar el despacho.'
  },
  {
    q: '¿A qué zonas envían y cuánto demora?',
    a: 'Realizamos envíos exclusivamente dentro de la Región Metropolitana (Santiago y comunas de la RM). El despacho se coordina en 24 a 48 horas hábiles y suele llegar en 1 a 3 días hábiles. Por el momento no realizamos envíos a otras regiones.'
  },
  {
    q: '¿El envío dentro de la Región Metropolitana tiene costo?',
    a: 'No. Todos los productos del catálogo incluyen envío gratis exclusivamente dentro de la Región Metropolitana.'
  },
  {
    q: '¿Qué pasa si mi producto llega con alguna falla o daño?',
    a: 'Cuentas con nuestra garantía directa de compra protegida. Solo escríbenos por WhatsApp con foto o video del inconveniente al recibirlo y gestionamos el cambio o solución.'
  }
];

const PRODUCTS = [
  /* ==================== HERRAMIENTAS ==================== */
  {
    id: 'kit-taladro-bateria',
    sku: 'KLB-TL01',
    category: 'Herramientas',
    name: 'Kit Taladro Inalámbrico + Batería y Maletín',
    shortName: 'Kit Taladro + Batería',
    images: [
      'images/kit-taladro-bateria.jpg',
      'images/kit-taladro-bateria-2.jpg',
      'images/kit-taladro-bateria-3.jpg'
    ],
    outOfStock: false,
    showLowStock: true,
    stock: 3,
    stockBadge: 'Últimas 3 unidades',
    stockPercent: 25,
    rating: 4.9,
    buyers: 59,
    price1: 50990,
    compare1: 67990,
    price2: 92990,
    compare2: 135980,
    subtitle: 'Taladro percutor/atornillador inalámbrico con maletín rígido, batería recargable y set de herramientas.',
    description:
      'Pensado para resolver instalaciones, armado de muebles y mantenciones del hogar o taller sin depender de cables. Incluye maletín rígido organizador, batería recargable y accesorios esenciales.',
    specs: [
      'Doble sentido de giro (avance y reversa) para perforar, apretar y aflojar.',
      'Gatillo de velocidad variable con control de torque ajustable.',
      'Bloqueo de seguridad integrado y sistema de ventilación para el motor.',
      'Empuñadura ergonómica con recubrimiento de goma antideslizante.',
      'Batería recargable de ion de litio con cargador incluido.',
      'Maletín rígido con brocas, puntas, dados y herramientas manuales.'
    ],
    reviews: [
      { name: 'Marcelo Fuentes', city: 'Maipú, RM', rating: 5, date: 'Hace 4 días', comment: 'Lo usé para instalar cortinas y armar un mueble de cocina. Cómodo el mango y la batería aguanta harto.' },
      { name: 'Carolina Muñoz', city: 'Providencia, RM', rating: 5, date: 'Hace 1 semana', comment: 'Llegó rápido y bien embalado. El maletín trae lo justo para resolver todo en la casa.' },
      { name: 'Cristián Rojas', city: 'Ñuñoa, RM', rating: 5, date: 'Hace 2 semanas', comment: 'Buena fuerza para trabajos domésticos y el modo reversible responde muy bien.' }
    ]
  },
  {
    id: 'rotomartillo-rk26-professional',
    sku: 'KLB-RM26',
    category: 'Herramientas',
    name: 'Rotomartillo RK26 Professional',
    shortName: 'Rotomartillo RK26',
    images: [
      'images/rotomartillo-rk26-professional-1.jpg',
      'images/rotomartillo-rk26-professional-2.jpg',
      'images/rotomartillo-rk26-professional-3.jpg'
    ],
    outOfStock: false,
    showLowStock: true,
    stock: 2,
    stockBadge: 'Últimas 2 unidades',
    stockPercent: 20,
    rating: 4.9,
    buyers: 18,
    price1: 199990,
    compare1: 269990,
    price2: 369990,
    compare2: 539980,
    subtitle: 'Herramienta eléctrica de percusión para perforación y cincelado en hormigón, concreto y ladrillo.',
    description:
      'Rotomartillo eléctrico diseñado para trabajos exigentes de perforación y demolición ligera. Su sistema de percusión y empuñadura auxiliar entregan estabilidad y potencia en construcción, instalaciones y mantención.',
    specs: [
      'Herramienta eléctrica diseñada para trabajos de perforación y demolición.',
      'Sistema de percusión para perforar materiales de alta resistencia.',
      'Ideal para trabajos en concreto, hormigón, ladrillo y mampostería.',
      'Permite realizar trabajos de perforación y cincelado, según configuración.',
      'Empuñadura auxiliar frontal para mayor estabilidad y control.',
      'Diseño ergonómico y robusto para aplicaciones profesionales y de construcción.'
    ],
    reviews: [
      { name: 'Rodrigo Paredes', city: 'Puente Alto, RM', rating: 5, date: 'Hace 5 días', comment: 'Lo ocupamos en instalación de soportes en muro de hormigón y respondió firme, buen agarre auxiliar.' },
      { name: 'Hernán Figueroa', city: 'La Florida, RM', rating: 5, date: 'Hace 1 semana', comment: 'Sólido y muy cómodo para trabajar jornadas largas. Llegó rápido y bien protegido.' },
      { name: 'Patricio Leiva', city: 'San Miguel, RM', rating: 5, date: 'Hace 2 semanas', comment: 'Excelente fuerza de impacto para ladrillo y concreto. Cumple totalmente con lo que necesitaba.' }
    ]
  },
  {
    id: 'balanza-industrial-300kg',
    sku: 'KLB-BL30',
    category: 'Herramientas',
    name: 'Balanza Comercial Industrial Digital 300 kg',
    shortName: 'Balanza Industrial 300 kg',
    images: [
      'images/balanza-industrial-300kg-3.jpg',
      'images/balanza-industrial-300kg-2.jpg',
      'images/balanza-industrial-300kg-1.png'
    ],
    outOfStock: false,
    showLowStock: true,
    stock: 4,
    stockBadge: 'Últimas 4 unidades',
    stockPercent: 30,
    rating: 4.9,
    buyers: 27,
    price1: 79900,
    compare1: 109900,
    price2: 149900,
    compare2: 219800,
    subtitle: 'Sistema de pesaje electrónico digital de plataforma hasta 300 kg con indicador luminoso para comercio y bodega.',
    description:
      'Balanza electrónica de plataforma diseñada para negocios, ferias, bodegas y despachos comerciales. Permite pesar cajas, sacos y mercancías de distintos tamaños con lectura clara en su visor digital.',
    specs: [
      'Sistema de pesaje electrónico digital de alta precisión.',
      'Capacidad máxima de pesaje de hasta 300 kg.',
      'Plataforma metálica resistente para cajas, sacos y mercancías.',
      'Indicador digital con teclado numérico para visualizar el peso con claridad.',
      'Estructura robusta diseñada para uso comercial e industrial.',
      'Apta para pesaje de cargas y productos de distintos tamaños.'
    ],
    reviews: [
      { name: 'Jorge Salgado', city: 'Quilicura, RM', rating: 5, date: 'Hace 3 días', comment: 'La usamos en nuestra bodega para pesar encomiendas y cajas antes de despachar. Muy precisa y firme.' },
      { name: 'Paola Riquelme', city: 'Estación Central, RM', rating: 5, date: 'Hace 1 semana', comment: 'Excelente para mi verdulería, la pantalla se lee clarito y aguanta sacos pesados sin moverse.' },
      { name: 'Luis Espinoza', city: 'San Bernardo, RM', rating: 5, date: 'Hace 2 semanas', comment: 'Buena plataforma metálica y súper práctica para guardar cuando se pliega el mástil.' }
    ]
  },

  /* ==================== TECNOLOGÍA ==================== */
  {
    id: 'drone-998-pro',
    sku: 'KLB-DR98',
    category: 'Tecnología',
    name: 'Drone 998 Pro Plegable con Cámara Dual WiFi',
    shortName: 'Drone 998 Pro',
    images: [
      'images/drone-998-pro.jpg',
      'images/drone-998-pro-2.jpg',
      'images/drone-998-pro-3.jpg'
    ],
    outOfStock: false,
    showLowStock: true,
    stock: 4,
    stockBadge: 'Últimas 4 unidades',
    stockPercent: 32,
    rating: 4.8,
    buyers: 45,
    price1: 39990,
    compare1: 53990,
    price2: 71990,
    compare2: 107980,
    subtitle: 'Drone plegable recreativo con cámara dual WiFi en tiempo real, giroscopio de 6 ejes y luces LED.',
    description:
      'Ideal para iniciarse en el vuelo de drones recreativos. Su diseño plegable cabe en cualquier mochila y se conecta por WiFi a iOS o Android para ver y grabar desde el celular.',
    specs: [
      'Cámara dual con transmisión WiFi 2.4 GHz en tiempo real a iOS y Android.',
      'Giroscopio de 6 ejes y barómetro para mantener estabilidad en vuelo.',
      'Alcance aproximado de 80 a 100 metros en espacios despejados.',
      'Autonomía de vuelo: 10 a 12 minutos por carga (batería 3.7V 500 mAh incluida).',
      'Control remoto 2.4 GHz con soporte para teléfono (usa 3 pilas AA, no incluidas).',
      'Brazos plegables en ABS liviano y luces LED para vuelo al atardecer. Edad recomendada: 14+.'
    ],
    reviews: [
      { name: 'Felipe Contreras', city: 'San Bernardo, RM', rating: 5, date: 'Hace 2 días', comment: 'Ideal para partir con drones. Es estable con poco viento y las luces LED se ven geniales al atardecer.' },
      { name: 'Camila Navarro', city: 'Las Condes, RM', rating: 5, date: 'Hace 1 semana', comment: 'Se lo regalé a mi hermano y se conectó fácil al iPhone. Llegó bien protegido.' },
      { name: 'Matías Valenzuela', city: 'Macul, RM', rating: 4, date: 'Hace 2 semanas', comment: 'Entretenido y liviano para volar en el parque. Ojo con tener 3 pilas AA a mano para el control.' }
    ]
  },
  {
    id: 'timbre-inteligente-wifi',
    sku: 'KLB-TW01',
    category: 'Tecnología',
    name: 'Timbre Inteligente con WiFi y Cámara',
    shortName: 'Timbre Inteligente WiFi',
    images: [
      'images/timbre-inteligente-wifi-3.jpg',
      'images/timbre-inteligente-wifi-2.jpg',
      'images/timbre-inteligente-wifi-1.png'
    ],
    outOfStock: false,
    showLowStock: false,
    rating: 4.8,
    buyers: 34,
    price1: 19990,
    compare1: 26990,
    price2: 35990,
    compare2: 53980,
    subtitle: 'Supervisión remota desde el celular con cámara integrada, audio bidireccional y alertas en tiempo real.',
    description:
      'Controla quién toca la puerta desde cualquier lugar directamente en tu teléfono. Diseñado para casas, departamentos y oficinas que buscan mayor seguridad y comodidad con instalación rápida.',
    specs: [
      'Conectividad WiFi para supervisión y comunicación remota.',
      'Permite visualizar quién está en la puerta desde el teléfono móvil mediante app compatible.',
      'Cámara integrada para monitoreo de visitantes.',
      'Micrófono y altavoz integrados para comunicación bidireccional.',
      'Notificaciones de movimiento y llamadas directo al dispositivo móvil.',
      'Diseño compacto y moderno para puertas de viviendas, oficinas y departamentos.'
    ],
    reviews: [
      { name: 'Andrea Morales', city: 'Ñuñoa, RM', rating: 5, date: 'Hace 3 días', comment: 'Súper útil cuando llegan encomiendas y no estoy en el depto. Se instaló en 5 minutos.' },
      { name: 'Claudio Vega', city: 'Santiago Centro, RM', rating: 5, date: 'Hace 1 semana', comment: 'Avisa al tiro al celular cuando tocan el timbre y se escucha claro al hablar con quien está afuera.' },
      { name: 'Francisca Díaz', city: 'La Reina, RM', rating: 4, date: 'Hace 2 semanas', comment: 'Compacto, fácil de vincular al WiFi y da mucha tranquilidad en la entrada de la casa.' }
    ]
  },
  {
    id: 'mouse-vertical-inalambrico',
    sku: 'KLB-MV01',
    category: 'Tecnología',
    name: 'Mouse Vertical Inalámbrico Ergonómico',
    shortName: 'Mouse Vertical Inalámbrico',
    images: [
      'images/mouse-vertical-inalambrico-3.jpg',
      'images/mouse-vertical-inalambrico-2.jpg',
      'images/mouse-vertical-inalambrico-1.jpg'
    ],
    outOfStock: false,
    showLowStock: false,
    rating: 4.9,
    buyers: 42,
    price1: 18990,
    compare1: null,
    price2: 33990,
    compare2: 37980,
    subtitle: 'Diseño vertical ergonómico que mantiene una postura natural de la muñeca en oficina, estudio y teletrabajo.',
    description:
      'Reduce la fatiga y la tensión en la muñeca durante jornadas largas frente al computador. Su formato vertical inalámbrico ofrece un agarre natural y desplazamiento preciso con sensor óptico.',
    specs: [
      'Diseño vertical ergonómico que favorece una posición más natural de la mano y la muñeca.',
      'Conectividad inalámbrica para mayor libertad de movimiento sin cables.',
      'Sensor óptico de respuesta precisa para trabajo diario.',
      'Ayuda a reducir la tensión asociada al uso prolongado de mouse tradicionales.',
      'Formato compacto y cómodo para jornadas extensas de oficina, teletrabajo y estudio.',
      'Compatible con computadores de escritorio y notebooks.'
    ],
    reviews: [
      { name: 'Ignacio Vera', city: 'Las Condes, RM', rating: 5, date: 'Hace 2 días', comment: 'Trabajo 9 horas al día en PC y se nota altiro el alivio en la muñeca. Al segundo día ya te acostumbras.' },
      { name: 'Daniela Ortiz', city: 'Providencia, RM', rating: 5, date: 'Hace 6 días', comment: 'Muy suave al tacto, liviano y responde súper preciso en mi notebook.' },
      { name: 'Tomás Reyes', city: 'Ñuñoa, RM', rating: 5, date: 'Hace 2 semanas', comment: 'Excelente relación precio-calidad para teletrabajo, los botones laterales son muy prácticos.' }
    ]
  },
  {
    id: 'audifono-mono-manos-libres',
    sku: 'KLB-AM01',
    category: 'Tecnología',
    name: 'Audífono Inalámbrico Mono Manos Libres Bluetooth',
    shortName: 'Audífono Mono Bluetooth',
    images: [
      'images/audifono-mono-manos-libres-3.jpg',
      'images/audifono-mono-manos-libres-2.jpg',
      'images/audifono-mono-manos-libres-1.jpg'
    ],
    outOfStock: false,
    showLowStock: false,
    rating: 4.8,
    buyers: 38,
    price1: 17990,
    compare1: 23990,
    price2: 31990,
    compare2: 47980,
    subtitle: 'Auricular inalámbrico de un solo oído ideal para llamadas manos libres al conducir o trabajar.',
    description:
      'Pensado para mantener llamadas claras sin soltar el volante ni interrumpir tu trabajo. Liviano, discreto y compatible con cualquier teléfono o dispositivo con Bluetooth.',
    specs: [
      'Tipo: audífono inalámbrico mono de un solo auricular.',
      'Conectividad Bluetooth para comunicación sin cables.',
      'Uso diseñado para llamadas manos libres con total comodidad.',
      'Colocación ergonómica en una sola oreja para mantener atención al entorno.',
      'Compatible con smartphones y dispositivos con tecnología Bluetooth.'
    ],
    reviews: [
      { name: 'Sergio Bustos', city: 'La Florida, RM', rating: 5, date: 'Hace 4 días', comment: 'Lo uso manejando todo el día en reparto y es súper cómodo, no se cae y se vincula rápido.' },
      { name: 'Mauricio Peña', city: 'Independencia, RM', rating: 5, date: 'Hace 1 semana', comment: 'Liviano y práctico para contestar llamadas de la oficina sin andar con ambos oídos tapados.' },
      { name: 'Lorena Campos', city: 'Santiago Centro', rating: 4, date: 'Hace 2 semanas', comment: 'Cumple perfecto para llamadas diarias, muy fácil de emparejar.' }
    ]
  },
  {
    id: 'audifonos-gamer-bluetooth',
    sku: 'KLB-AG01',
    category: 'Tecnología',
    name: 'Audífonos Gamer Bluetooth Inalámbricos',
    shortName: 'Audífonos Gamer Bluetooth',
    images: [
      'images/audifonos-gamer-bluetooth-3.jpg',
      'images/audifonos-gamer-bluetooth-2.jpg',
      'images/audifonos-gamer-bluetooth-1.png'
    ],
    outOfStock: false,
    showLowStock: false,
    rating: 4.7,
    buyers: 29,
    price1: 11990,
    compare1: 15990,
    price2: 21990,
    compare2: 31980,
    subtitle: 'Auriculares inalámbricos Bluetooth ligeros orientados a videojuegos, sesiones prolongadas y uso diario.',
    description:
      'Auriculares inalámbricos de diseño liviano con conectividad Bluetooth para jugar, ver contenido o comunicarte sin enredos de cables.',
    specs: [
      'Conectividad inalámbrica Bluetooth de emparejamiento rápido.',
      'Compatibilidad con adaptador para conexión inalámbrica (según versión).',
      'Diseño liviano orientado a videojuegos y sesiones prolongadas.',
      'Formato de sujeción trasera cómodo y estable.',
      'Ideal para celular, tablet, notebook y dispositivos Bluetooth.'
    ],
    reviews: [
      { name: 'Bastián Castro', city: 'Maipú, RM', rating: 5, date: 'Hace 3 días', comment: 'Por el precio están súper buenos, muy livianos y no molestan después de varias horas.' },
      { name: 'Nicolás Godoy', city: 'Pudahuel, RM', rating: 5, date: 'Hace 1 semana', comment: 'Se conectaron rápido al teléfono y al PC. Llegaron bien embalados.' },
      { name: 'Javiera Pinto', city: 'Peñalolén, RM', rating: 4, date: 'Hace 2 semanas', comment: 'Cómodos y prácticos para jugar en el celular y caminar sin cables.' }
    ]
  },

  /* ==================== HOGAR ==================== */
  {
    id: 'cafetera-automatica-15l',
    sku: 'KLB-CF15',
    category: 'Hogar',
    name: 'Cafetera Multifuncional Automática 1,5 L',
    shortName: 'Cafetera Automática 1,5 L',
    images: [
      'images/cafetera-automatica-15l-3.jpg',
      'images/cafetera-automatica-15l-2.jpg',
      'images/cafetera-automatica-15l-1.png'
    ],
    outOfStock: false,
    showLowStock: true,
    stock: 5,
    stockBadge: 'Últimas 5 unidades',
    stockPercent: 35,
    rating: 4.9,
    buyers: 51,
    price1: 25990,
    compare1: 34990,
    price2: 47990,
    compare2: 69980,
    subtitle: 'Cafetera eléctrica automática de sobremesa con jarra de vidrio de 1,5 litros para hogar u oficina.',
    description:
      'Prepara café recién pasado para toda la familia o tu equipo de oficina en minutos. Su jarra de vidrio de 1,5 litros con visor lateral de nivel y operación automática simplifican tus mañanas.',
    specs: [
      'Tipo: cafetera multifuncional automática de sobremesa.',
      'Capacidad amplia de 1,5 litros (jarra de vidrio con asa ergonómica).',
      'Funcionamiento automático simple con interruptor lateral iluminado.',
      'Indicador visible de nivel de agua para dosificar fácilmente.',
      'Alimentación eléctrica pensada para uso doméstico y oficina.',
      'Diseño compacto en color negro fácil de limpiar.'
    ],
    reviews: [
      { name: 'Verónica Bravo', city: 'Providencia, RM', rating: 5, date: 'Hace 2 días', comment: 'Calienta rápido y rinde perfecto para las mañanas en la casa. La jarra de 1,5L es súper práctica.' },
      { name: 'Esteban Tapia', city: 'Vitacura, RM', rating: 5, date: 'Hace 1 semana', comment: 'La compramos para la oficina y funciona impecable todos los días. Muy buen precio.' },
      { name: 'Claudia Herrera', city: 'La Cisterna, RM', rating: 5, date: 'Hace 2 semanas', comment: 'Simple de usar, elegante en la cocina y llegó rapidísimo.' }
    ]
  },
  {
    id: 'guirnalda-solar-estrellas-5m',
    sku: 'KLB-GS05',
    category: 'Hogar',
    name: 'Guirnalda Solar LED Estrellas 5 Metros',
    shortName: 'Guirnalda Solar 5 m',
    images: [
      'images/guirnalda-solar-estrellas-5m-2.jpg',
      'images/guirnalda-solar-estrellas-5m-3.jpg',
      'images/guirnalda-solar-estrellas-5m-1.jpg'
    ],
    outOfStock: false,
    showLowStock: false,
    rating: 4.8,
    buyers: 47,
    price1: 17990,
    compare1: 23990,
    price2: 31990,
    compare2: 47980,
    subtitle: 'Guirnalda decorativa LED de 5 metros con panel solar recargable y encendido automático al anochecer.',
    description:
      'Ilumina terrazas, balcones, patios o jardines sin enchufes ni cables eléctricos. Se recarga durante el día con luz solar y se enciende automáticamente al caer la tarde gracias a su sensor de luz.',
    specs: [
      'Guirnalda decorativa LED con estrellas translúcidas facetadas.',
      'Longitud aproximada de 5 metros.',
      'Alimentación 100% solar con panel para recarga de batería interna.',
      'Encendido y apagado automático mediante sensor de luz.',
      'No requiere conexión directa a la red eléctrica.',
      'Ideal para terrazas, jardines, balcones, ventanas y eventos al aire libre.'
    ],
    reviews: [
      { name: 'Constanza Lagos', city: 'Peñalolén, RM', rating: 5, date: 'Hace 3 días', comment: 'Quedó preciosa en la baranda del balcón, se prende sola apenas oscurece y da una luz súper cálida.' },
      { name: 'Pablo Mendoza', city: 'Colina, RM', rating: 5, date: 'Hace 1 semana', comment: 'Excelente no tener que tirar alargadores al patio. Compré dos para cubrir toda la terraza.' },
      { name: 'Natalia Silva', city: 'La Reina, RM', rating: 5, date: 'Hace 2 semanas', comment: 'Muy lindas las estrellas y el panel solar carga súper bien incluso en días nublados.' }
    ]
  },

  /* ==================== OUTDOOR ==================== */
  {
    id: 'bote-inflable-2-personas',
    sku: 'KLB-BT02',
    category: 'Outdoor',
    name: 'Bote Inflable Recreativo para 2 Personas (193 cm)',
    shortName: 'Bote Inflable 2 Personas',
    images: [
      'images/bote-inflable-2-personas-2.jpg',
      'images/bote-inflable-2-personas-3.jpg',
      'images/bote-inflable-2-personas-1.png'
    ],
    outOfStock: false,
    showLowStock: true,
    stock: 3,
    stockBadge: 'Últimas 3 unidades',
    stockPercent: 25,
    rating: 4.9,
    buyers: 24,
    price1: 54990,
    compare1: 73990,
    price2: 101990,
    compare2: 147980,
    subtitle: 'Bote inflable en PVC de alta resistencia para 2 adultos (hasta 168 kg) con cámaras de aire independientes.',
    description:
      'Disfruta lagos, ríos tranquilos y vacaciones de verano con un bote recreativo estable, liviano y plegable. Fabricado en PVC de alta resistencia con piso inflable tubular y cámaras independientes.',
    specs: [
      'Capacidad para 2 personas · Carga máxima soportada: 168 kg.',
      'Dimensiones: 193 cm de largo × 118 cm de ancho × 37 cm de alto.',
      'Material: PVC de alta resistencia · Peso aproximado: 4,5 kg.',
      'Piso inflable tubular para mayor comodidad y estabilidad.',
      'Cámaras de aire independientes para mayor seguridad en el agua.',
      'Plegable y portátil para transportar fácilmente en el maletero.'
    ],
    reviews: [
      { name: 'Sebastián Molina', city: 'Buin, RM', rating: 5, date: 'Hace 4 días', comment: 'Lo estrenamos el fin de semana, súper estable para dos adultos y cabe doblado sin problema en el auto.' },
      { name: 'Giselle Alarcón', city: 'Santiago, RM', rating: 5, date: 'Hace 1 semana', comment: 'Material grueso y firme, se infla rápido y el piso tubular lo hace mucho más cómodo.' },
      { name: 'Diego Sandoval', city: 'Puente Alto, RM', rating: 5, date: 'Hace 2 semanas', comment: 'Excelente para paseos tranquilos en verano, muy buena capacidad de carga.' }
    ]
  },
  {
    id: 'sofa-inflable-camping',
    sku: 'KLB-SF01',
    category: 'Outdoor',
    name: 'Sofá Inflable Largo de Camping y Playa',
    shortName: 'Sofá Inflable Camping',
    images: [
      'images/sofa-inflable-camping-2.jpg',
      'images/sofa-inflable-camping-3.jpg',
      'images/sofa-inflable-camping-1.png'
    ],
    outOfStock: false,
    showLowStock: false,
    rating: 4.8,
    buyers: 63,
    price1: 10990,
    compare1: null,
    price2: 19990,
    compare2: 21980,
    subtitle: 'Sofá inflable liviano y alargado, fácil de inflar y guardar para playa, camping, piscina y parques.',
    description:
      'Descansa cómodo donde vayas sin cargar sillas pesadas. Su diseño ergonómico y alargado se infla en segundos y se guarda de forma compacta para llevar a camping, playa, piscina o paseos al aire libre.',
    specs: [
      'Diseño ergonómico y alargado para descansar cómodamente.',
      'Fabricado con materiales resistentes y ultralivianos.',
      'Estructura inflable fácil de inflar y desinflar en pocos momentos.',
      'Portátil y compacto para transportar en viajes, camping y excursiones.',
      'Ideal para playa, piscina, parques, camping e interiores.'
    ],
    reviews: [
      { name: 'Fernanda Rojas', city: 'Las Condes, RM', rating: 5, date: 'Hace 2 días', comment: 'Súper cómodo para llevar de paseo y no pesa nada en la mochila. A ese precio vale totalmente la pena.' },
      { name: 'Lucas Morales', city: 'Maipú, RM', rating: 5, date: 'Hace 5 días', comment: 'Llevamos dos al camping y fueron un éxito, se arman rapidísimo.' },
      { name: 'Sofía Guzmán', city: 'Providencia, RM', rating: 4, date: 'Hace 2 semanas', comment: 'Práctico y cómodo para ir al parque en la tarde.' }
    ]
  },

  /* ==================== AGOTADOS ==================== */
  {
    id: 'lentes-inteligentes-fg713',
    sku: 'KLB-LN06',
    category: 'Tecnología',
    name: 'Lentes Inteligentes Bluetooth Fg713 / F-06',
    shortName: 'Lentes Bluetooth Fg713',
    images: ['images/lentes-inteligentes-fg713.png'],
    outOfStock: true,
    showLowStock: false,
    rating: 4.8,
    buyers: 31,
    price1: 27990,
    compare1: 37990,
    price2: 49990,
    compare2: 75980,
    subtitle: 'Gafas polarizadas UV400 con audio Bluetooth integrado, micrófono para llamadas y control táctil.',
    description:
      'Gafas inalámbricas F-06 (Fg713) con altavoces integrados en las patillas, control táctil y protección solar polarizada UV400.',
    specs: [
      'Llamadas y música Bluetooth con altavoces integrados.',
      'Control táctil en la patilla y micrófono integrado.',
      'Lentes polarizadas con filtro UV400 y resistencia a salpicaduras IPX4.',
      'Hasta 120 minutos de uso continuo por carga.'
    ],
    reviews: [
      { name: 'Sebastián Araya', city: 'Providencia, RM', rating: 5, date: 'Hace 3 días', comment: 'Los uso caminando a la pega y para contestar llamadas sin sacar el teléfono.' }
    ]
  }
];

let currentCategory = 'Todos';
let currentSearch = '';
let currentSort = 'featured';
let currentProduct = null;
let currentBundle = 1;
let currentImageIndex = 0;
let toastTimer = null;

/* ==========================================================================
   Utilidades
   ========================================================================== */

function formatCLP(value) {
  return '$' + Number(value).toLocaleString('es-CL');
}

function getDiscountPercent(price, compare) {
  return Math.round(((compare - price) / compare) * 100);
}

function renderStars(rating) {
  const full = Math.round(rating);
  return '★'.repeat(full) + '☆'.repeat(5 - full);
}

function getInitials(fullName) {
  return fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0].toUpperCase())
    .join('');
}

function normalizeText(str) {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function buildWhatsAppUrl(message) {
  return 'https://wa.me/' + STORE_CONFIG.phone + '?text=' + encodeURIComponent(message);
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2200);
}

function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve) => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    resolve();
  });
}

/* ==========================================================================
   Analítica opcional (Meta Pixel + GA4)
   ========================================================================== */

function initAnalytics() {
  if (ANALYTICS_CONFIG.metaPixelId) {
    !(function(f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function() { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n;
      n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = true; t.src = v;
      s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', ANALYTICS_CONFIG.metaPixelId);
    window.fbq('track', 'PageView');
  }

  if (ANALYTICS_CONFIG.ga4MeasurementId) {
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ANALYTICS_CONFIG.ga4MeasurementId);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ANALYTICS_CONFIG.ga4MeasurementId);
  }
}

function trackEvent(eventName, params = {}) {
  if (typeof window.fbq === 'function') {
    window.fbq('track', eventName, params);
  }
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName.toLowerCase(), params);
  }
}

/* ==========================================================================
   URL compartible y navegación (History API)
   ========================================================================== */

function getProductIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const queryId = params.get('p');
  if (queryId) return queryId;

  const hash = window.location.hash.replace(/^#/, '');
  if (hash.startsWith('p=')) return hash.slice(2);
  return null;
}

function updateBrowserUrl(productId, replace = false) {
  if (window.location.protocol === 'file:') {
    const nextHash = productId ? '#p=' + productId : '';
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    return;
  }

  const url = new URL(window.location.href);
  if (productId) {
    url.searchParams.set('p', productId);
  } else {
    url.searchParams.delete('p');
  }
  url.hash = '';

  const method = replace ? 'replaceState' : 'pushState';
  window.history[method]({ productId }, '', url.toString());
}

/* ==========================================================================
   Filtros, búsqueda y renderizado de catálogo
   ========================================================================== */

function renderCategoryFilters() {
  const container = document.getElementById('category-filters');
  if (!container) return;

  const categories = ['Todos', ...new Set(PRODUCTS.map(p => p.category))];
  container.innerHTML = categories.map(cat => {
    const count = cat === 'Todos'
      ? PRODUCTS.length
      : PRODUCTS.filter(p => p.category === cat).length;
    const isActive = cat === currentCategory;
    return `
      <button
        type="button"
        role="tab"
        aria-selected="${isActive}"
        class="cat-pill-btn ${isActive ? 'active' : ''}"
        onclick="setCategory('${cat}')"
      >
        ${cat} (${count})
      </button>
    `;
  }).join('');
}

function setCategory(category) {
  currentCategory = category;
  renderCategoryFilters();
  renderLobby();
}

function setSearchQuery(value) {
  currentSearch = value.trim();
  renderLobby();
}

function setSortOrder(order) {
  currentSort = order;
  renderLobby();
}

function resetCatalogFilters() {
  currentCategory = 'Todos';
  currentSearch = '';
  currentSort = 'featured';
  const input = document.getElementById('catalog-search');
  if (input) input.value = '';
  const select = document.getElementById('catalog-sort');
  if (select) select.value = 'featured';
  renderCategoryFilters();
  renderLobby();
}

function renderLobby() {
  const grid = document.getElementById('products-grid');
  const queryNorm = normalizeText(currentSearch);

  let filtered = PRODUCTS.filter(p => {
    const matchCat = currentCategory === 'Todos' || p.category === currentCategory;
    if (!matchCat) return false;
    if (!queryNorm) return true;
    const haystack = normalizeText(`${p.name} ${p.subtitle} ${p.category} ${p.sku}`);
    return haystack.includes(queryNorm);
  });

  // Siempre deja disponibles primero y agotados al final
  filtered = [...filtered].sort((a, b) => {
    if (Boolean(a.outOfStock) !== Boolean(b.outOfStock)) {
      return Number(a.outOfStock) - Number(b.outOfStock);
    }
    if (currentSort === 'price-asc') return a.price1 - b.price1;
    if (currentSort === 'price-desc') return b.price1 - a.price1;
    return 0;
  });

  const availableCount = filtered.filter(p => !p.outOfStock).length;
  const countEl = document.getElementById('catalog-count');
  if (countEl) {
    countEl.textContent = `${availableCount} disponibles · ${filtered.length} mostrados`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-catalog">
        <p>No encontramos productos para “${currentSearch}”.</p>
        <button type="button" class="btn-outline" onclick="resetCatalogFilters()">Ver todo el catálogo</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const hasDiscount = Boolean(p.compare1 && p.compare1 > p.price1);
    const discountPct = hasDiscount ? getDiscountPercent(p.price1, p.compare1) : 0;
    const isOut = Boolean(p.outOfStock);
    const coverImage = p.images[0];
    const photoCount = p.images ? p.images.length : 1;

    const stockBadgeHtml = !isOut && p.showLowStock
      ? `<span class="badge-stock"><span class="pulse-dot"></span>${p.stockBadge}</span>`
      : '';

    const discountBadgeHtml = isOut || !hasDiscount
      ? ''
      : `<span class="badge-discount">-${discountPct}%</span>`;

    const photoCountHtml = !isOut && photoCount > 1
      ? `<span class="card-photo-count">${photoCount} fotos</span>`
      : '';

    const soldOutOverlayHtml = isOut
      ? `
        <div class="sold-out-overlay">
          <span class="sold-out-stamp">Agotado</span>
          <span class="sold-out-sub">Sin stock temporal</span>
        </div>
      `
      : '';

    const stockPillHtml = isOut
      ? `<span class="card-stock-pill is-out">Sin stock</span>`
      : p.showLowStock
      ? `<span class="card-stock-pill is-low">${p.stock} en bodega</span>`
      : `<span class="card-stock-pill is-ok">Envío gratis solo RM</span>`;

    return `
      <article
        ${isOut ? 'aria-disabled="true"' : `onclick="openProduct('${p.id}')"`}
        class="product-card ${isOut ? 'is-sold-out' : 'is-available'}"
      >
        <div class="card-top-spec">
          <span class="card-sku">${p.sku}</span>
          <span class="card-cat-pill">${p.category}</span>
        </div>

        <div class="card-media-wrap">
          <div class="card-media">
            ${stockBadgeHtml}
            ${discountBadgeHtml}
            ${photoCountHtml}
            ${soldOutOverlayHtml}
            <img
              src="${encodeURI(coverImage)}"
              alt="${p.name}"
              loading="lazy"
              class="${isOut ? 'is-grayscale' : ''}"
            />
          </div>
        </div>

        <div class="card-body">
          <div class="card-rating-row">
            <span class="card-rating">
              <span class="star">★</span> ${p.rating.toFixed(1)}
              <span class="buyers">(${p.buyers})</span>
            </span>
            ${stockPillHtml}
          </div>

          <h3 class="card-title">${p.name}</h3>
          <p class="card-subtitle">${p.subtitle}</p>

          <div class="card-footer">
            <div class="price-block ${isOut ? 'is-muted' : ''}">
              ${hasDiscount ? `<span class="price-old">${formatCLP(p.compare1)}</span>` : ''}
              <span class="price-now">${formatCLP(p.price1)}</span>
            </div>
            ${
              isOut
                ? `<span class="card-cta is-disabled">Agotado</span>`
                : `<span class="card-cta">Ver ficha <span aria-hidden="true">→</span></span>`
            }
          </div>
        </div>
      </article>
    `;
  }).join('');
}

/* ==========================================================================
   Vista de detalle de producto y galería interactiva
   ========================================================================== */

function renderGallery(product) {
  const mainImg = document.getElementById('detail-img');
  const thumbs = document.getElementById('detail-thumbs');
  const prevBtn = document.getElementById('gallery-prev-btn');
  const nextBtn = document.getElementById('gallery-next-btn');
  const counter = document.getElementById('detail-photo-counter');
  const images = product.images && product.images.length ? product.images : [''];

  currentImageIndex = 0;
  mainImg.src = encodeURI(images[0]);
  mainImg.alt = product.name;

  const hasMulti = images.length > 1;
  if (prevBtn) prevBtn.classList.toggle('hidden', !hasMulti);
  if (nextBtn) nextBtn.classList.toggle('hidden', !hasMulti);
  if (counter) {
    counter.classList.toggle('hidden', !hasMulti);
    counter.textContent = `1 / ${images.length}`;
  }

  if (hasMulti) {
    thumbs.classList.remove('hidden');
    thumbs.innerHTML = images.map((src, idx) => `
      <button
        type="button"
        class="gallery-thumb ${idx === 0 ? 'active' : ''}"
        onclick="selectGalleryImage(${idx})"
        aria-label="Ver foto ${idx + 1} de ${product.shortName}"
      >
        <img src="${encodeURI(src)}" alt="${product.name} vista ${idx + 1}" />
      </button>
    `).join('');
  } else {
    thumbs.classList.add('hidden');
    thumbs.innerHTML = '';
  }
}

function selectGalleryImage(index) {
  if (!currentProduct || !currentProduct.images || !currentProduct.images[index]) return;
  currentImageIndex = index;
  document.getElementById('detail-img').src = encodeURI(currentProduct.images[index]);

  const counter = document.getElementById('detail-photo-counter');
  if (counter && currentProduct.images.length > 1) {
    counter.textContent = `${index + 1} / ${currentProduct.images.length}`;
  }

  document.querySelectorAll('#detail-thumbs .gallery-thumb').forEach((btn, i) => {
    btn.classList.toggle('active', i === index);
  });
}

function stepGalleryImage(delta) {
  if (!currentProduct || !currentProduct.images || currentProduct.images.length <= 1) return;
  const total = currentProduct.images.length;
  const nextIndex = (currentImageIndex + delta + total) % total;
  selectGalleryImage(nextIndex);
}

function renderTransferPanel() {
  const container = document.getElementById('detail-transfer-container');
  const fields = [
    { label: 'Nombre', value: TRANSFER_CONFIG.holder, mono: false },
    { label: 'RUT', value: TRANSFER_CONFIG.rut, mono: true },
    { label: 'Banco', value: TRANSFER_CONFIG.bank, mono: false },
    { label: 'Tipo de cuenta', value: TRANSFER_CONFIG.accountType, mono: false },
    { label: 'N° de cuenta', value: TRANSFER_CONFIG.accountNumber, mono: true },
    { label: 'Correo para comprobante', value: TRANSFER_CONFIG.email, mono: true }
  ];

  container.innerHTML = `
    <div id="transfer-panel" class="transfer-panel hidden">
      <div class="transfer-head">
        <div>
          <h3>Datos para transferir</h3>
          <p>Transfiere desde cualquier banco y envíanos tu comprobante por WhatsApp.</p>
        </div>
        <span class="mp-badge">Mercado Pago</span>
      </div>

      <div class="transfer-amount-row">
        <span>Monto exacto a transferir</span>
        <strong id="transfer-amount"></strong>
      </div>

      <div class="transfer-fields">
        ${fields.map(f => `
          <div class="transfer-row">
            <div>
              <p class="transfer-field-label">${f.label}</p>
              <p class="transfer-field-val ${f.mono ? 'mono' : ''}">${f.value}</p>
            </div>
            <button
              type="button"
              class="copy-btn"
              data-label="${f.label}"
              data-copy="${f.value}"
              onclick="copyTransferField(this)"
            >
              Copiar
            </button>
          </div>
        `).join('')}
      </div>

      <div class="transfer-actions">
        <button type="button" class="btn-copy-all" onclick="copyAllTransferData(this)">
          Copiar todos los datos
        </button>
        <a
          id="transfer-receipt-wa-btn"
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-send-receipt"
        >
          Enviar comprobante por WhatsApp
        </a>
      </div>
    </div>
  `;
}

function openProduct(id, pushHistory = true) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product || product.outOfStock) return;

  currentProduct = product;
  currentBundle = 1;

  document.title = `${product.shortName} — Kaliber Chile`;
  if (pushHistory) updateBrowserUrl(product.id);

  renderGallery(product);

  document.getElementById('detail-category-badge').textContent = product.category;
  document.getElementById('detail-sku').textContent = product.sku;
  document.getElementById('detail-rating-val').textContent = product.rating.toFixed(1);
  document.getElementById('detail-buyers-val').textContent = product.buyers;
  document.getElementById('detail-title').textContent = product.name;
  document.getElementById('detail-subtitle').textContent = product.subtitle;
  document.getElementById('detail-description').textContent = product.description;

  const stockContainer = document.getElementById('detail-stock-container');
  if (product.showLowStock) {
    stockContainer.innerHTML = `
      <div class="stock-alert">
        <div class="stock-alert-top">
          <span>Quedan ${product.stock} unidades disponibles en bodega Santiago</span>
          <span class="mono">${product.stock} disp.</span>
        </div>
        <div class="stock-bar-track">
          <div class="stock-bar-fill" style="width:${product.stockPercent}%"></div>
        </div>
      </div>
    `;
  } else {
    stockContainer.innerHTML = '';
  }

  const extraSaving = product.price1 * 2 - product.price2;
  document.getElementById('bundle-price-1').textContent = formatCLP(product.price1);
  document.getElementById('bundle-price-2').textContent = formatCLP(product.price2);
  document.getElementById('bundle-extra-saving').textContent = `Ahorras ${formatCLP(extraSaving)} extra`;

  renderTransferPanel();

  document.getElementById('detail-specs').innerHTML = product.specs.map(s => `
    <li>
      <svg fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
      </svg>
      <span>${s}</span>
    </li>
  `).join('');

  document.getElementById('detail-warranties').innerHTML = WARRANTY_POINTS.map(w => `
    <div class="warranty-point">
      <strong>${w.title}</strong>
      <span>${w.detail}</span>
    </div>
  `).join('');

  document.getElementById('reviews-avg').textContent = product.rating.toFixed(1);
  document.getElementById('reviews-avg-stars').textContent = renderStars(product.rating);
  document.getElementById('reviews-total-label').textContent = product.reviews.length;
  document.getElementById('reviews-buyers-count').textContent = `${product.buyers} compras`;
  document.getElementById('reviews-buyers-summary').textContent = 'Opiniones verificadas de clientes en la Región Metropolitana';

  document.getElementById('detail-reviews-grid').innerHTML = product.reviews.map(r => `
    <article class="review-card">
      <div>
        <div class="review-top">
          <span class="reviews-stars">${renderStars(r.rating)}</span>
          <span class="review-date">${r.date}</span>
        </div>
        <p class="review-text">“${r.comment}”</p>
      </div>
      <div class="review-author">
        <div class="review-author-left">
          <span class="review-avatar" aria-hidden="true">${getInitials(r.name)}</span>
          <div>
            <strong>${r.name}</strong>
            <span>${r.city}</span>
          </div>
        </div>
        <span class="verified-tag">Verificada</span>
      </div>
    </article>
  `).join('');

  selectBundle(1);

  document.getElementById('lobby-view').classList.add('hidden');
  document.getElementById('detail-view').classList.remove('hidden');
  document.getElementById('float-wa-link').classList.add('hidden');
  document.getElementById('mobile-buy-bar').classList.remove('hidden');
  document.body.classList.add('has-mobile-bar');

  window.scrollTo({ top: 0, behavior: 'smooth' });

  trackEvent('ViewContent', {
    content_name: product.name,
    content_ids: [product.sku],
    content_type: 'product',
    value: product.price1,
    currency: 'CLP'
  });
}

function selectBundle(qty) {
  if (!currentProduct) return;
  currentBundle = qty;

  const isOne = qty === 1;
  const price = isOne ? currentProduct.price1 : currentProduct.price2;
  const compare = isOne ? currentProduct.compare1 : currentProduct.compare2;
  const hasDiscount = Boolean(compare && compare > price);
  const saving = hasDiscount ? compare - price : 0;
  const discountPct = hasDiscount ? getDiscountPercent(price, compare) : 0;

  document.getElementById('detail-price').textContent = formatCLP(price);

  const compareEl = document.getElementById('detail-compare');
  const savingEl = document.getElementById('detail-saving');
  const badgeEl = document.getElementById('detail-discount-badge');
  const promoKickerEl = document.getElementById('detail-promo-kicker');
  const bundleSub1El = document.getElementById('bundle-sub-1');

  const unitHasDiscount = Boolean(currentProduct.compare1 && currentProduct.compare1 > currentProduct.price1);
  if (bundleSub1El) {
    bundleSub1El.textContent = unitHasDiscount
      ? 'Precio rebajado · Envío gratis solo RM'
      : 'Precio regular · Envío gratis solo RM';
  }

  if (hasDiscount) {
    compareEl.textContent = formatCLP(compare);
    compareEl.classList.remove('hidden');
    savingEl.textContent = `Ahorras ${formatCLP(saving)} (-${discountPct}%)`;
    savingEl.classList.remove('hidden');
    badgeEl.textContent = `-${discountPct}%`;
    badgeEl.classList.remove('hidden');
    if (promoKickerEl) {
      promoKickerEl.textContent = isOne
        ? 'Precio especial · Edición Año Nuevo'
        : 'Pack ahorro · 2 unidades';
    }
  } else {
    compareEl.textContent = '';
    compareEl.classList.add('hidden');
    savingEl.textContent = '';
    savingEl.classList.add('hidden');
    badgeEl.textContent = '';
    badgeEl.classList.add('hidden');
    if (promoKickerEl) {
      promoKickerEl.textContent = 'Precio regular · Envío gratis solo en la RM';
    }
  }

  document.getElementById('bundle-btn-1').classList.toggle('active', isOne);
  document.getElementById('bundle-btn-2').classList.toggle('active', !isOne);

  const unitLabel = qty === 1 ? 'unidad' : 'unidades';
  const waMsg = hasDiscount
    ? `Hola Kaliber! Quiero aprovechar el precio especial: ${currentProduct.name} (${qty} ${unitLabel}) por ${formatCLP(price)}. ¿Cómo coordinamos el envío?`
    : `Hola Kaliber! Quiero pedir: ${currentProduct.name} (${qty} ${unitLabel}) por ${formatCLP(price)}. ¿Cómo coordinamos el envío?`;
  const waUrl = buildWhatsAppUrl(waMsg);

  document.getElementById('detail-wa-btn').href = waUrl;
  document.getElementById('mobile-bar-qty').textContent = `${qty} ${unitLabel} · Envío gratis solo RM`;
  document.getElementById('mobile-bar-price').textContent = formatCLP(price);
  document.getElementById('mobile-bar-wa').href = waUrl;

  const transferAmount = document.getElementById('transfer-amount');
  if (transferAmount) transferAmount.textContent = formatCLP(price);

  const receiptBtn = document.getElementById('transfer-receipt-wa-btn');
  if (receiptBtn) {
    const receiptMsg = `Hola Kaliber! Acabo de realizar una transferencia a Mercado Pago por ${formatCLP(price)} (${currentProduct.name} - ${qty} ${unitLabel}). Adjunto mi comprobante para coordinar el envío.`;
    receiptBtn.href = buildWhatsAppUrl(receiptMsg);
  }
}

function toggleTransferPanel(forceOpen = false) {
  const panel = document.getElementById('transfer-panel');
  if (!panel) return;
  if (forceOpen) {
    panel.classList.remove('hidden');
  } else {
    panel.classList.toggle('hidden');
  }
  if (!panel.classList.contains('hidden')) {
    panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    if (currentProduct) {
      const price = currentBundle === 1 ? currentProduct.price1 : currentProduct.price2;
      trackEvent('InitiateCheckout', {
        content_name: currentProduct.name,
        content_ids: [currentProduct.sku],
        num_items: currentBundle,
        value: price,
        currency: 'CLP'
      });
    }
  }
}

function openTransferFromMobileBar() {
  toggleTransferPanel(true);
}

function copyTransferField(btn) {
  const value = btn.getAttribute('data-copy');
  const label = btn.getAttribute('data-label') || 'Dato';
  copyTextToClipboard(value).then(() => {
    const prev = btn.textContent;
    btn.textContent = 'Copiado';
    btn.classList.add('copied');
    showToast(`${label} copiado al portapapeles`);
    setTimeout(() => {
      btn.textContent = prev;
      btn.classList.remove('copied');
    }, 1800);
  });
}

function copyAllTransferData(btn) {
  const price = currentProduct
    ? formatCLP(currentBundle === 1 ? currentProduct.price1 : currentProduct.price2)
    : '';
  const allText = [
    `Nombre: ${TRANSFER_CONFIG.holder}`,
    `RUT: ${TRANSFER_CONFIG.rut}`,
    `Banco: ${TRANSFER_CONFIG.bank}`,
    `Tipo de cuenta: ${TRANSFER_CONFIG.accountType}`,
    `N° de cuenta: ${TRANSFER_CONFIG.accountNumber}`,
    `Correo: ${TRANSFER_CONFIG.email}`,
    price ? `Monto: ${price}` : ''
  ].filter(Boolean).join('\n');

  copyTextToClipboard(allText).then(() => {
    const prev = btn.textContent;
    btn.textContent = 'Datos copiados';
    showToast('Todos los datos de transferencia copiados');
    setTimeout(() => {
      btn.textContent = prev;
    }, 1800);
  });
}

function copyProductLink(btn) {
  const label = btn.querySelector('span');
  copyTextToClipboard(window.location.href).then(() => {
    const prev = label.textContent;
    label.textContent = 'Enlace copiado';
    showToast('Enlace del producto copiado');
    setTimeout(() => {
      label.textContent = prev;
    }, 1800);
  });
}

function showLobby(pushHistory = true) {
  currentProduct = null;
  document.title = 'Kaliber Chile — Herramientas y Tecnología · Edición Año Nuevo';
  if (pushHistory) updateBrowserUrl(null);

  document.getElementById('detail-view').classList.add('hidden');
  document.getElementById('lobby-view').classList.remove('hidden');
  document.getElementById('float-wa-link').classList.remove('hidden');
  document.getElementById('mobile-buy-bar').classList.add('hidden');
  document.body.classList.remove('has-mobile-bar');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goToSection(event, sectionId) {
  const isLobbyVisible = !document.getElementById('lobby-view').classList.contains('hidden');
  if (isLobbyVisible) return;
  event.preventDefault();
  showLobby();
  setTimeout(() => {
    const target = document.getElementById(sectionId);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  }, 80);
}

/* ==========================================================================
   FAQ Acordeón
   ========================================================================== */

function toggleAccordion(btn) {
  const item = btn.closest('.accordion-item');
  if (item) item.classList.toggle('open');
}

function renderFaq(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = FAQS.map(f => `
    <div class="accordion-item">
      <button type="button" class="accordion-trigger" onclick="toggleAccordion(this)">
        <span>${f.q}</span>
        <svg class="accordion-icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div class="accordion-body">${f.a}</div>
    </div>
  `).join('');
}

/* ==========================================================================
   Modo Claro / Modo Oscuro
   ========================================================================== */

function syncThemeUI(theme) {
  const isDark = theme === 'dark';
  const btn = document.getElementById('theme-toggle-btn');
  const moon = document.getElementById('theme-icon-moon');
  const sun = document.getElementById('theme-icon-sun');
  const label = document.getElementById('theme-toggle-label');
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  if (moon && sun) {
    moon.classList.toggle('hidden', isDark);
    sun.classList.toggle('hidden', !isDark);
  }
  if (label) {
    label.textContent = isDark ? 'Claro' : 'Oscuro';
  }
  if (btn) {
    btn.setAttribute('aria-label', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  }
  if (metaTheme) {
    metaTheme.setAttribute('content', isDark ? '#24143D' : '#3B1F63');
  }
}

function toggleTheme() {
  const isCurrentlyDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const next = isCurrentlyDark ? 'light' : 'dark';
  if (next === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  try {
    localStorage.setItem('kaliber-theme', next);
  } catch (e) {}
  syncThemeUI(next);
  showToast(next === 'dark' ? 'Modo oscuro activado' : 'Modo claro activado');
}

/* ==========================================================================
   Inicialización y soporte de teclado en galería
   ========================================================================== */

window.addEventListener('keydown', (e) => {
  if (!currentProduct) return;
  if (e.key === 'ArrowLeft') stepGalleryImage(-1);
  if (e.key === 'ArrowRight') stepGalleryImage(1);
});

window.addEventListener('popstate', () => {
  const id = getProductIdFromUrl();
  if (id) {
    openProduct(id, false);
  } else {
    showLobby(false);
  }
});

document.addEventListener('DOMContentLoaded', () => {
  syncThemeUI(document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
  initAnalytics();
  renderCategoryFilters();
  renderLobby();
  renderFaq('faq-container-lobby');
  renderFaq('faq-container-detail');

  const initialId = getProductIdFromUrl();
  if (initialId) {
    const exists = PRODUCTS.some(p => p.id === initialId && !p.outOfStock);
    if (exists) {
      openProduct(initialId, false);
    } else {
      updateBrowserUrl(null, true);
    }
  }
});
