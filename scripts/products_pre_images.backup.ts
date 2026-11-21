export interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  category: string;
  image: string;
  brand: string;
  specs?: string[];
  datasheet?: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Kit Videoportero PE-7853',
    price: 'S/ 480',
    brand: 'BELCOM',
    category: 'Linea Casa-Video',
    image: 'https://i.postimg.cc/0y6kMyt4/PE-7853.jpg',
    description: 'Kit de videoportero con monitor de 7 pulgadas y cámara pinhole.',
    specs: [
      'Monitor 7" Hand Free',
      'Portero con cámara Pinhole',
      'Soporta 2 porteros y 5 monitores',
      'Activa cerradura eléctrica (12-18v)'
    ],
    datasheet: '/fichas/belcom/video-portero-lcd-7-pe-7853-hand-free.pdf'
  },
  {
    id: 2,
    name: 'Monitor KCV-464',
    price: 'S/ 470',
    brand: 'KOCOM',
    category: 'Conserjería',
    image: 'https://i.postimg.cc/tgW9kmG6/KCV-464.jpg',
    description: 'Monitor a color táctil de 4 pulgadas con sistema de conserjería.',
    specs: [
      'Pantalla 4" color táctil',
      'Comunicación interna y sistema de conserjería',
      'Directo a 220v',
      'Activa cerradura eléctrica'
    ]
  },
  {
    id: 3,
    name: 'Electrificador MAX1-R1',
    price: 'S/ 200',
    brand: 'LINSEG',
    category: 'Cercos',
    image: 'https://i.postimg.cc/cHc0ygHt/MAX1-R1.jpg',
    description: 'Potente electrificador perimetral de 1.6 Joules.',
    specs: [
      'Potencia 1.6 Joules',
      'Capacidad 1600m lineales',
      '2 zonas cableadas',
      'Soporta 25 controles'
    ]
  },
  {
    id: 4,
    name: 'Panel Comunitario HG-AC-ALMVZ4G',
    price: 'S/ 575',
    brand: 'HAGROY',
    category: 'Alarmas',
    image: 'https://i.postimg.cc/J0680fjB/G4G.jpg',
    description: 'Panel de alarma comunitaria 4G para 500 usuarios.',
    specs: [
      'Capacidad 500 usuarios',
      'Salida de bocina 100W',
      'Perifoneo por llamada de voz',
      '3 zonas alámbricas'
    ]
  },
  {
    id: 5,
    name: 'Control Remoto RF-4',
    price: 'S/ 25',
    brand: 'LINSEG',
    category: 'Cercos',
    image: 'https://i.postimg.cc/MKHxNG8c/RF-4.jpg',
    description: 'Control remoto inalámbrico de 4 canales.',
    specs: [
      'Alcance de 100m',
      'Frecuencia 433MHz',
      '4 canales independientes para seguridad'
    ]
  },
  {
    id: 6,
    name: 'Electrificador HR8000PLUS',
    price: 'S/ 450',
    brand: 'HAGROY',
    category: 'Cercos',
    image: 'https://i.postimg.cc/KjLXb9LV/Mejora-presentacion-producto-202604011413.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Capacidad de 10 000m liniales',
      '2 zonas cableadas',
      '12.000 volts por descarga'
    ]
  },
  {
    id: 7,
    name: 'Electrificador HR-10000',
    price: 'S/ 356',
    brand: 'HAGROY',
    category: 'Cercos',
    image: 'https://i.postimg.cc/Y96fwYjB/Mejora-presentacion-producto-202604011417.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Capacidad para 3000m liniales',
      '1 zona',
      'Potencia 1.5 Joule'
    ]
  },
  {
    id: 8,
    name: 'Electrificador HR-15000',
    price: 'S/ 450',
    brand: 'HAGROY',
    category: 'Cercos',
    image: 'https://i.postimg.cc/3wCd8BjC/Mejora-presentacion-producto-202604011420.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Capacidad para 3000m liniales',
      '1 zona',
      'Potencia 3 Joule'
    ]
  },
  {
    id: 9,
    name: 'Electrificador X-POWER 18',
    price: 'S/ 225',
    brand: 'HAGROY',
    category: 'Cercos',
    image: 'https://i.postimg.cc/sgJMym4Q/Mejora-presentacion-producto-202604011423.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Electrificación de hasta 1500m',
      '1 zona cableada',
      'Potencia 1.0 Joule'
    ]
  },
  {
    id: 10,
    name: 'Electrificador X-POWER 112',
    price: 'S/ 305',
    brand: 'HAGROY',
    category: 'Cercos',
    image: 'https://i.postimg.cc/gkCVrgRm/Mejora-presentacion-producto-202604011429.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Capacidad para 3500m',
      'Soporta 64 controles',
      '2 zonas cableadas'
    ]
  },
  {
    id: 11,
    name: 'Panel Inalámbrico HG-MPR3',
    price: 'S/ 190',
    brand: 'HAGROY',
    category: 'Alarmas',
    image: 'https://i.postimg.cc/6qxpZbrL/Mejora-presentacion-producto-202604011516.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Panel de activación inalámbrica',
      'Soporta 64 pulsadores',
      'Soporta repetidor Hagroy',
      '1 Salida de 12V 3AMP'
    ]
  },
  {
    id: 12,
    name: 'Panel Comunitario VOX 500',
    price: 'S/ 495',
    brand: 'LINSEG',
    category: 'Alarmas',
    image: 'https://i.postimg.cc/KzS2pk1Z/Mejora-presentacion-producto-202604011519.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Capacidad de 500 usuarios',
      'Soporta 500 pulsadores',
      'Salida de bocina 90wtts',
      'Perifoneo por llamada'
    ]
  },
  {
    id: 13,
    name: 'Intercomunicador PE-2102',
    price: 'S/ 90',
    brand: 'BELCOM',
    category: 'Linea Casa-Audio',
    image: 'https://i.postimg.cc/MZfsKP3r/Mejora-presentacion-producto-202604011524.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Portero de Aluminio (Empotrar)',
      'Excelente comunicación',
      'Activa Cerradura Eléctrica',
      'Distancia Máxima 30 Mts.'
    ],
    datasheet: '/fichas/belcom/equipo-1-punto-pe-2102.pdf'
  },
  {
    id: 14,
    name: 'Intercomunicador BPD-202',
    price: 'S/ 140',
    brand: 'BELCOM',
    category: 'Linea Casa-Audio',
    image: 'https://i.postimg.cc/MZfsKP3r/Mejora-presentacion-producto-202604011524.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Portero de Metal para Adosar',
      'Sonido Ding Dong',
      'Permite 1 Intercom Adicional',
      'Botón P/ Cerradura Eléctrica'
    ]
  },
  {
    id: 15,
    name: 'Intercomunicador PE-1929',
    price: 'S/ 130',
    brand: 'BELCOM',
    category: 'Linea Casa-Audio',
    image: 'https://i.postimg.cc/J0dmqTZ7/Mejora-presentacion-producto-202604011530.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Portero de Aluminio (Empotrar)',
      'Comunicación interna',
      'Activa Cerradura Eléctrica',
      'Distancia Máxima 30 Mts.'
    ],
    datasheet: '/fichas/belcom/equipo-2-puntos-pe-1929.pdf'
  },
  {
    id: 16,
    name: 'Intercomunicador PE-2202',
    price: 'S/ 150',
    brand: 'BELCOM',
    category: 'Linea Casa-Audio',
    image: 'https://i.postimg.cc/k4mxJs2p/Mejora-presentacion-producto-202604011543.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Portero de Aluminio para 2 Dptos.',
      'Excelente Comunicación de audio',
      'Conexión Directa a 220V',
      'Activa Cerradura Eléctrica'
    ],
    datasheet: '/fichas/belcom/equipo-2-puntos-para-edificio-pe-2202.pdf'
  },
  {
    id: 17,
    name: 'Intercom Digital BIDP-205',
    price: 'S/ 275',
    brand: 'BELCOM',
    category: 'Linea Casa-Audio',
    image: 'https://i.postimg.cc/RFY41swj/Mejora-presentacion-producto-202604011547.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Soporta hasta 2 Intercom Digitales',
      'Comunicación Interna Privada',
      'Distancia Máxima 300 Metros',
      'Instalación fácil de 2 hilos'
    ]
  },
  {
    id: 18,
    name: 'Videoportero PE-7102',
    price: 'S/ 415',
    brand: 'BELCOM',
    category: 'Linea Edificio-Video',
    image: 'https://i.postimg.cc/PrPKF6Y1/Mejora-presentacion-producto-202604011553.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Cámara a color con sensor nítido',
      'Sistema Infrarrojo 0.1 Lux (Noche)',
      'Utiliza Fuente de alimentación 12v',
      'Activa Cerradura Eléctrica'
    ],
    datasheet: '/fichas/belcom/portero-c-camara-pe-7102.pdf'
  },
  {
    id: 19,
    name: 'Monitor KCV-464',
    price: 'S/ 470',
    brand: 'KOCOM',
    category: 'Conserjería',
    image: 'https://i.postimg.cc/kg7NPfbJ/Mejora-presentacion-producto-202604011557.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Monitor táctil a color de 4 pulgadas',
      'Conexión Directa a 220v',
      'Compatible con conserjería',
      'Activa Cerradura Eléctrica'
    ]
  },
  {
    id: 20,
    name: 'Central KAM-D340',
    price: 'S/ 780',
    brand: 'KOCOM',
    category: 'Linea Edificio-Video',
    image: 'https://i.postimg.cc/prY90MkY/Mejora-presentacion-producto-202604011559.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Central de conserjería con pantalla',
      'Soporta hasta 500 puntos',
      'Sistema digital codificado',
      'Utiliza Fuente de 15v'
    ]
  },
  {
    id: 21,
    name: 'Intercomunicador PE-2106',
    price: 'S/ 90',
    brand: 'BELCOM',
    category: 'Línea Oficina',
    image: 'https://i.postimg.cc/q7TgzVtP/Imagen-para-presentacion-product-202605061921.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Intercom de Oficina',
      'Excelente Comunicación',
      'Directo a 220v',
      'Opcional 4 pilas AA'
    ],
    datasheet: '/fichas/belcom/intercomunicador-basico-pe-2106.pdf'
  },
  {
    id: 22,
    name: 'Intercomunicador KIP-611PG',
    price: 'S/ 135',
    brand: 'KOCOM',
    category: 'Línea Oficina',
    image: 'https://i.postimg.cc/pLDLNG0Q/Imagen-para-presentacion-product-202605061925.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Permite comunicación interna',
      'Sistema digital codificados',
      'Soporta hasta 11 puntos',
      'Distancia máximo 1000 metros'
    ]
  },
  {
    id: 23,
    name: 'Intercomunicador PE-2703',
    price: 'S/ 215',
    brand: 'BELCOM',
    category: 'Linea Casa-Audio',
    image: 'https://i.postimg.cc/W41zMmnz/Imagen-para-presentacion-product-202605061930.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Portero de Aluminio Empotrable',
      'Activa Cerradura Electrica',
      'Distancia Max. 100 Mts',
      'Excelente calidad de audio'
    ],
    datasheet: '/fichas/belcom/equipo-3-puntos-pe-2703.pdf'
  },
  {
    id: 24,
    name: 'Intercomunicador PE-0740',
    price: 'S/ 48',
    brand: 'BELCOM',
    category: 'Linea Edificio-Audio',
    image: 'https://i.postimg.cc/gjVG9rD5/Imagen-para-presentacion-product-202605061934.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Intercom para edificio',
      'Permite 2 intercom por Dpto',
      'Botón P/ Cerradura Eléctrica',
      'Alta resistencia'
    ],
    datasheet: '/fichas/belcom/intercomunicador-pe-0740.pdf'
  },
  {
    id: 25,
    name: 'Intercomunicador BIDP-205',
    price: 'S/ 125',
    brand: 'BELCOM',
    category: 'Linea Edificio-Audio',
    image: 'https://i.postimg.cc/02Zq7TB9/Imagen-para-presentacion-product-202605061938.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Intercom de 5 puntos',
      'Directo 220 V',
      'Comunicación interna entre Dptos',
      'Distancia Max. 300 mts'
    ]
  },
  {
    id: 26,
    name: 'Intercomunicador BDP-202',
    price: 'S/ 85',
    brand: 'BELCOM',
    category: 'Linea Edificio-Audio',
    image: 'https://i.postimg.cc/tJS24N28/Imagen-para-presentacion-product-202605061943.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Intercom de 1 punto',
      'Directo a 220v',
      'Permite 2 intercom por Dpto',
      'Distancia Max. 200mts'
    ],
    datasheet: '/fichas/belcom/equipo-1-punto-digital-bdp-202.pdf'
  },
  {
    id: 27,
    name: 'Central de Conserjería KIP-120',
    price: 'S/ 500',
    brand: 'KOCOM',
    category: 'Linea Edificio-Audio',
    image: 'https://i.postimg.cc/T1Fgs7kG/Imagen-para-presentacion-product-202605061947.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Central de conserjería',
      'Sistema Digital Codificado',
      'Soporta hasta 900 puntos',
      'Corriente de 17 voltios'
    ]
  },
  {
    id: 28,
    name: 'Intercomunicador KIP-603',
    price: 'S/ 160',
    brand: 'KOCOM',
    category: 'Linea Edificio-Audio',
    image: 'https://i.postimg.cc/W4NF5c2t/Imagen-para-presentacion-product-202605061950.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Intercom para edificio',
      'Comunicación interna',
      'Sistema Digital codificado',
      'Activa Cerradura Electrica'
    ]
  },
  {
    id: 29,
    name: 'Central Hotelera KIP-620ML',
    price: 'S/ 480',
    brand: 'KOCOM',
    category: 'Línea Hotelería',
    image: 'https://i.postimg.cc/PxLbTvPB/Imagen-para-presentacion-product-202605061954.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Central Hotelera/conserjería',
      'Soporta hasta 20 puntos',
      'Corriente de 24 voltios',
      'Comunicación de alta calidad'
    ]
  },
  {
    id: 30,
    name: 'Videoportero PE-7104',
    price: 'S/ 425',
    brand: 'BELCOM',
    category: 'Linea Casa-Video',
    image: 'https://i.postimg.cc/rwFrqRHP/Imagen-para-presentacion-product-202605061957.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Cámara a color con sensor',
      'Sistema Infrarrojo 0.1 Lux',
      'Utiliza Fuente de 12v',
      'Diseño elegante'
    ],
    datasheet: '/fichas/belcom/portero-c-camara-pe-7104.pdf'
  },
  {
    id: 31,
    name: 'Monitor PE-7643-LCD 4.3"',
    price: 'S/ 250',
    brand: 'BELCOM',
    category: 'Linea Casa-Video',
    image: 'https://i.postimg.cc/mgvB807q/Imagen-para-presentacion-product-202605062005.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Monitor Adicional de 4.3"',
      'Conexión 2 Monitores y 1 Intercom',
      'Comunicación Interna',
      'Activa Cerradura Electrica'
    ],
    datasheet: '/fichas/belcom/monitor-lcd-4-3-pe-7643.pdf'
  },
  {
    id: 32,
    name: 'Monitor PE-7846-SD 4.3"',
    price: 'S/ 280',
    brand: 'BELCOM',
    category: 'Linea Casa-Video',
    image: 'https://i.postimg.cc/Jh3VKtrG/Imagen-para-presentacion-product-202605062007.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Monitor con Memoria SD',
      'Graba Imagen y Videos',
      'Comunicación Interna',
      'Activa Cerradura Electrica'
    ],
    datasheet: '/fichas/belcom/monitor-lcd-4-3-pe-7846-con-memoria.pdf'
  },
  {
    id: 33,
    name: 'Monitor PE-7455 LCD 7"',
    price: 'S/ 450',
    brand: 'BELCOM',
    category: 'Linea Casa-Video',
    image: 'https://i.postimg.cc/Xqmzn0jC/Imagen-para-presentacion-product-202605062011.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Monitor Adicional de 7"',
      'Conexión 2 Monitores y 1 Intercom',
      'Comunicación Interna',
      'Activa Cerradura Electrica'
    ],
    datasheet: '/fichas/belcom/monitor-lcd-7-pe-7455-con-memoria.pdf'
  },
  {
    id: 34,
    name: 'Monitor PE-7853 Hand Free',
    price: 'S/ 380',
    brand: 'BELCOM',
    category: 'Linea Casa-Video',
    image: 'https://i.postimg.cc/qqh1bZsX/Imagen-para-presentacion-product-202605062014.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Monitor 7" Hand Free',
      'Conexión hasta 5 Monitores',
      'Activa Cerradura Electrica',
      'Corriente Directa 220v'
    ],
    datasheet: '/fichas/belcom/monitor-lcd-7-pe-7853-hand-free.pdf'
  },
  {
    id: 35,
    name: 'Kit Videoportero PE-7643 4.3"',
    price: 'S/ 350',
    brand: 'BELCOM',
    category: 'Linea Casa-Video',
    image: 'https://i.postimg.cc/7h11yqdJ/Mejora-esta-imagen-que-sea-202605070834.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Cámara Pinhole y Monitor 4.3"',
      'Conexión C/2 Porteros',
      'Comunicación Interna',
      'Activa Cerradura Electrica'
    ],
    datasheet: '/fichas/belcom/video-portero-lcd-4-3-pe-7643.pdf'
  },
  {
    id: 36,
    name: 'Kit Videoportero PE-7846-SD',
    price: 'S/ 380',
    brand: 'BELCOM',
    category: 'Linea Casa-Video',
    image: 'https://i.postimg.cc/7h11yqdJ/Mejora-esta-imagen-que-sea-202605070834.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Cámara pinole y Monitor SD',
      'Graba imágenes y videos',
      'Conexión C/2 porteros',
      'Activa Cerradura Electrica'
    ],
    datasheet: '/fichas/belcom/video-portero-lcd-4-3-pe-7846-con-memoria.pdf'
  },
  {
    id: 37,
    name: 'Kit Videoportero PE-7455-SD',
    price: 'S/ 550',
    brand: 'BELCOM',
    category: 'Linea Casa-Video',
    image: 'https://i.postimg.cc/FFP33nmv/Imagen-para-presentacion-product-202605070841.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Cámara pinole y Monitor 7" SD',
      'Graba imagen y videos',
      'Comunicación interna',
      'Activa Cerradura eléctrica'
    ],
    datasheet: '/fichas/belcom/video-portero-lcd-7-pe-7455-con-memoria.pdf'
  },
  {
    id: 38,
    name: 'Intercomunicador KIP-32G',
    price: 'S/ 155',
    brand: 'KOCOM',
    category: 'Linea Edificio-Video',
    image: 'https://i.postimg.cc/D0tqs8sz/Mejora-esta-imagen-que-sea-202605070848.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Intercom para Edificio',
      'Sistema de conserjería',
      'Comunicación interna',
      'Activa Cerradura Electrica'
    ]
  },
  {
    id: 39,
    name: 'Cerradura BCE-1821',
    price: 'S/ 90',
    brand: 'BELCOM',
    category: 'Accesorios',
    image: 'https://i.postimg.cc/x8SmTWSV/Imagen-para-presentacion-product-202605070852.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Cerradura Eléctrica',
      'Doble llave de seguridad',
      'Botón Reversible',
      'Transformador 12-18v'
    ],
    datasheet: '/fichas/belcom/cerradura-electricas-bce-1821.pdf'
  },
  {
    id: 40,
    name: 'Cerradura BCE-2826',
    price: 'S/ 90',
    brand: 'BELCOM',
    category: 'Accesorios',
    image: 'https://i.postimg.cc/K8td1TTd/Mejora-esta-imagen-que-sea-202605070856.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Cerradura Eléctrica',
      'Doble llave Reversible',
      'Alta seguridad',
      'Transformador 12-18v'
    ],
    datasheet: '/fichas/belcom/cerradura-electrica-bce-2826.pdf'
  },
  {
    id: 41,
    name: 'Portero PE-0702',
    price: 'S/ 135',
    brand: 'BELCOM',
    category: 'Linea Edificio-Audio',
    image: 'https://i.postimg.cc/fTZ1FKrR/Imagen-para-presentacion-product-202605071004.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Portero de edificio',
      'Diseño básico',
      'Comunicación fluida',
      'Marca Belcom'
    ],
    datasheet: '/fichas/belcom/portero-pe-0702.pdf'
  },
  {
    id: 42,
    name: 'Portero PE-0704',
    price: 'S/ 155',
    brand: 'BELCOM',
    category: 'Linea Edificio-Audio',
    image: 'https://i.postimg.cc/J4fHMsjF/Imagen-para-presentacion-product-202605071008.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Portero de edificio',
      'Múltiples botones',
      'Fácil instalación',
      'Marca Belcom'
    ],
    datasheet: '/fichas/belcom/portero-pe-0704.pdf'
  },
  {
    id: 43,
    name: 'Intercomunicador PE-0730',
    price: 'S/ 35',
    brand: 'BELCOM',
    category: 'Linea Edificio-Audio',
    image: 'https://i.postimg.cc/Pqptxyhq/Imagen-para-presentacion-product-202605071012.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Intercom para edificio',
      'Permite 2 intercom por Dpto.',
      'Botón P/2 Cerraduras Eléctricas',
      'Excelente comunicación'
    ],
    datasheet: '/fichas/belcom/intercomunicador-pe-0730.pdf'
  },
  {
    id: 44,
    name: 'Portero Adosable BDD-2L3M',
    price: 'S/ 69',
    brand: 'BELCOM',
    category: 'Linea Edificio-Audio',
    image: 'https://i.postimg.cc/Pf6F3j1n/Imagen-para-presentacion-product-202605071015.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Portero de edificio adosable',
      'Instalación en superficie',
      'Estructura metálica resistente',
      'Marca Belcom'
    ],
    datasheet: '/fichas/belcom/portero-bdd-2l3m.pdf'
  },
  {
    id: 45,
    name: 'Portero Adosable BDD-4L5M',
    price: 'S/ 77',
    brand: 'BELCOM',
    category: 'Linea Edificio-Audio',
    image: 'https://i.postimg.cc/Hxr3FJwH/Mejora-esta-imagen-que-sea-202605071020.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Portero de edificio adosable',
      'Instalación en superficie',
      'Alta durabilidad',
      'Marca Belcom'
    ],
    datasheet: '/fichas/belcom/portero-bdd-4l5m.pdf'
  },
  {
    id: 46,
    name: 'Portero Digital KLP-410',
    price: 'S/ 1290',
    brand: 'KOCOM',
    category: 'Linea Edificio-Audio',
    image: 'https://i.postimg.cc/k4WRVq9J/Mejora-esta-imagen-que-sea-202605071023.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Portero Digital Audio',
      'Sistema Codificado',
      'Capacidad para 900 puntos',
      'Corriente de 17 voltios'
    ]
  },
  {
    id: 47,
    name: 'Intercomunicador KIP-300',
    price: 'S/ 85',
    brand: 'KOCOM',
    category: 'Línea Hotelería',
    image: 'https://i.postimg.cc/tJMbpnfB/Imagen-para-presentacion-product-202605071027.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Intercom para Central',
      'Diseño elegante',
      'Alta calidad de audio',
      'Marca Kocom'
    ]
  },
  {
    id: 48,
    name: 'Videoportero PE-7106',
    price: 'S/ 445',
    brand: 'BELCOM',
    category: 'Linea Casa-Video',
    image: 'https://i.postimg.cc/k5npYXY7/Imagen-para-presentacion-product-202605071029.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Cámara a color con sensor',
      'Sistema Infrarrojo 0.1 Lux',
      'Utiliza Fuente de 12v',
      'Modelo PE-2303'
    ],
    datasheet: '/fichas/belcom/portero-c-camara-pe-7106.pdf'
  },
  {
    id: 49,
    name: 'Videoportero PE-7108',
    price: 'S/ 455',
    brand: 'BELCOM',
    category: 'Linea Casa-Video',
    image: 'https://i.postimg.cc/c4CYhqBV/Mejora-esta-imagen-que-sea-202605071036.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Cámara a color con sensor',
      'Sistema Infrarrojo 0.1 Lux',
      'Utiliza Fuente de 12v',
      'Modelo PE-2303'
    ],
    datasheet: '/fichas/belcom/portero-c-camara-pe-7108.pdf'
  },
  {
    id: 50,
    name: 'Kit Videoportero PE-7853',
    price: 'S/ 480',
    brand: 'BELCOM',
    category: 'Linea Casa-Video',
    image: 'https://i.postimg.cc/PfRbBrJq/Imagen-para-presentacion-product-202605071047.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Cámara pinhole',
      'Monitor 7" HAND FREE',
      'Conexión c/2 porteros y 5 monitores',
      'Activa Cerradura Electrica'
    ],
    datasheet: '/fichas/belcom/video-portero-lcd-7-pe-7853-hand-free.pdf'
  },
  {
    id: 51,
    name: 'Portero Digital KLP-C420',
    price: 'S/ 1600',
    brand: 'KOCOM',
    category: 'Linea Edificio-Video',
    image: 'https://i.postimg.cc/pT9Ysp8x/Imagen-para-presentacion-product-202605071049.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Portero Digital con cámara a color',
      'Hasta 500 puntos',
      'Sistema codificado',
      'Marca Kocom'
    ]
  },
  {
    id: 52,
    name: 'Fuente PE-0760',
    price: 'S/ 85',
    brand: 'BELCOM',
    category: 'Accesorios',
    image: 'https://i.postimg.cc/wM4zg4MV/Imagen-para-presentacion-product-202605071053.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Fuente de alimentación',
      'Salida de 12 voltios',
      'Accesorio Original',
      'Marca Belcom'
    ],
    datasheet: '/fichas/belcom/fuente-pe-0760.pdf'
  },
  {
    id: 53,
    name: 'Fuente PE-2303',
    price: 'S/ 40',
    brand: 'BELCOM',
    category: 'Accesorios',
    image: 'https://i.postimg.cc/nhvW1wZt/Imagen-para-presentacion-product-202605071055.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Fuente de 12 voltios para portero',
      'Accesorio Original',
      'Alta resistencia',
      'Marca Belcom'
    ],
    datasheet: '/fichas/belcom/fuente-pe-2303.pdf'
  },
  {
    id: 54,
    name: 'Portero PE-0706',
    price: 'S/ 170',
    brand: 'BELCOM',
    category: 'Linea Edificio-Audio',
    image: 'https://i.postimg.cc/JnG3nGzB/Imagen-para-presentacion-product-202605071117.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Portero de edificio',
      '6 botones de llamada',
      'Estructura resistente',
      'Marca Belcom'
    ],
    datasheet: '/fichas/belcom/portero-pe-0706.pdf'
  },
  {
    id: 55,
    name: 'Portero PE-0708',
    price: 'S/ 185',
    brand: 'BELCOM',
    category: 'Linea Edificio-Audio',
    image: 'https://i.postimg.cc/vZZ4MCBw/Mejora-esta-imagen-que-sea-202605071119.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Portero de edificio',
      '8 botones de llamada',
      'Fácil instalación',
      'Marca Belcom'
    ],
    datasheet: '/fichas/belcom/portero-pe-0708.pdf'
  },
  {
    id: 56,
    name: 'Portero PE-0712',
    price: 'S/ 220',
    brand: 'BELCOM',
    category: 'Linea Edificio-Audio',
    image: 'https://i.postimg.cc/qRT0BCLs/Imagen-para-presentacion-de-prod-202605071121.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Portero de edificio',
      '12 botones de llamada',
      'Comunicación nítida',
      'Marca Belcom'
    ],
    datasheet: '/fichas/belcom/portero-pe-0712.pdf'
  },
  {
    id: 57,
    name: 'Portero PE-0716',
    price: 'S/ 245',
    brand: 'BELCOM',
    category: 'Linea Edificio-Audio',
    image: 'https://i.postimg.cc/SNXP5xLm/Imagen-para-presentacion-de-prod-202605071124.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Portero de edificio',
      '16 botones de llamada',
      'Uso intensivo',
      'Marca Belcom'
    ],
    datasheet: '/fichas/belcom/portero-pe-0716.pdf'
  },
  {
    id: 58,
    name: 'Portero PE-0720',
    price: 'S/ 270',
    brand: 'BELCOM',
    category: 'Linea Edificio-Audio',
    image: 'https://i.postimg.cc/SQXF0dkh/Imagen-para-presentacion-de-prod-202605071126.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Portero de edificio',
      '20 botones de llamada',
      'Alta durabilidad',
      'Marca Belcom'
    ],
    datasheet: '/fichas/belcom/portero-pe-0720.pdf'
  },
  {
    id: 59,
    name: 'Portero PE-0724',
    price: 'S/ 290',
    brand: 'BELCOM',
    category: 'Linea Edificio-Audio',
    image: 'https://i.postimg.cc/1tqHB8hn/Imagen-para-presentacion-de-prod-202605071129.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Portero de edificio',
      '24 botones de llamada',
      'Excelente rendimiento',
      'Marca Belcom'
    ],
    datasheet: '/fichas/belcom/portero-pe-0724.pdf'
  },
  {
    id: 60,
    name: 'Portero Adosable BDD-6L7M',
    price: 'S/ 88',
    brand: 'BELCOM',
    category: 'Linea Edificio-Audio',
    image: 'https://i.postimg.cc/NFPj0jFJ/Imagen-para-presentacion-de-prod-202605071132.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Portero de edificio adosable',
      'Múltiples botones',
      'Estructura metálica',
      'Marca Belcom'
    ],
    datasheet: '/fichas/belcom/portero-bdd-6l7m.pdf'
  },
  {
    id: 61,
    name: 'Portero Adosable BDD-8L9M',
    price: 'S/ 95',
    brand: 'BELCOM',
    category: 'Linea Edificio-Audio',
    image: 'https://i.postimg.cc/VNbGGGXk/Imagen-para-presentacion-de-prod-202605071134.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Portero de edificio adosable',
      'Múltiples botones',
      'Instalación en superficie',
      'Marca Belcom'
    ],
    datasheet: '/fichas/belcom/portero-bdd-8l9m.pdf'
  },
  {
    id: 62,
    name: 'Videoportero PE-7112',
    price: 'S/ 500',
    brand: 'BELCOM',
    category: 'Linea Casa-Video',
    image: 'https://i.postimg.cc/W3NZFtpc/Imagen-para-presentacion-de-prod-202605071137.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Cámara a color con sensor',
      'Sistema Infrarrojo 0.1 Lux',
      '12 botones de llamada',
      'Utiliza Fuente de 12v'
    ],
    datasheet: '/fichas/belcom/portero-c-camara-pe-7112.pdf'
  },
  {
    id: 63,
    name: 'Videoportero PE-7114 / PE-7116',
    price: 'S/ 550',
    brand: 'BELCOM',
    category: 'Linea Casa-Video',
    image: 'https://i.postimg.cc/LXJ1Bwfs/Imagen-para-presentacion-de-prod-202605071140.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Cámara a color con sensor',
      'Sistema Infrarrojo 0.1 Lux',
      '14 a 16 botones de llamada',
      'Utiliza Fuente de 12v'
    ],
    datasheet: '/fichas/belcom/portero-c-camara-pe-7114-b.pdf'
  },
  {
    id: 64,
    name: 'Monitor WIFI LCD 7"',
    price: 'Consultar',
    brand: 'BELCOM',
    category: 'Linea Casa-Video',
    image: 'https://i.postimg.cc/zBhffrKv/Imagen-para-presentacion-de-prod-202605071142.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Monitor Adicional de 7"',
      'Conexión a WIFI',
      'Entrada P/4 Porteros',
      'Soporta cámaras CCTV'
    ]
  },
  {
    id: 65,
    name: 'Intercomunicador PE-7415 Máster',
    price: 'S/ 85',
    brand: 'BELCOM',
    category: 'Linea Casa-Video',
    image: 'https://i.postimg.cc/d1Yb8Pgk/Mejora-esta-imagen-que-sea-202605071144.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Intercom Principal',
      'Corriente Directa 220v',
      'Uso con monitores de video',
      'Excelente comunicación'
    ],
    datasheet: '/fichas/belcom/intercomunicador-pe-7415-master.pdf'
  },
  {
    id: 66,
    name: 'Intercomunicador Adicional PE-7415',
    price: 'S/ 58',
    brand: 'BELCOM',
    category: 'Linea Casa-Video',
    image: 'https://i.postimg.cc/2yJT7n3g/Imagen-para-presentacion-de-prod-202605071146.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Intercom Adicional',
      'Conexión para Monitor',
      'Fácil instalación',
      'Marca Belcom'
    ],
    datasheet: '/fichas/belcom/intercomunicador-pe-7415.pdf'
  },
  {
    id: 67,
    name: 'Cerradura BCE-2230',
    price: 'Consultar',
    brand: 'BELCOM',
    category: 'Accesorios',
    image: 'https://i.postimg.cc/GhGSxSJm/Imagen-para-presentacion-de-prod-202605071149.jpg',
    description: 'Haz clic para ver detalles',
    specs: [
      'Cerradura Eléctrica con Seguro',
      'Doble llave Reversible',
      'Alta seguridad',
      'Marca Belcom'
    ],
    datasheet: '/fichas/belcom/cerradura-electrica-bce-2230.pdf'
  },
  {
    id: 68,
    name: 'Portero con camara de 1 punto',
    price: 'S/ 195',
    brand: 'BELCOM',
    category: 'Linea Casa-Video',
    image: '/productos/belcom/portero-con-camara-de-1-punto.png',
    description: 'Portero con Cámara de 1 Punto Cámara integrada: Permite visualizar e identificar a los visitantes. Estructura metálica resistente: Diseñada para brindar durabilidad y protección.',
    specs: [
      'Cámara integrada: Permite visualizar e identificar a los visitantes.',
      'Estructura metálica resistente: Diseñada para brindar durabilidad y protección.',
      'Sistema de comunicación: Incorpora una rejilla de audio para facilitar la comunicación con los visitantes. (No incluido)',
      'Botón de llamada: Permite anunciar la llegada de visitantes de manera sencilla.',
      'Diseño compacto y funcional: Ideal para su instalación en accesos principales.',
      'Control de acceso: Contribuye a mejorar la seguridad y supervisión de ingresos.',
      'Aplicaciones: Ideal para viviendas, oficinas y establecimientos comerciales.'
    ]
  },
  {
    id: 69,
    name: 'Rejilla de seguridad para intercomunicadores',
    price: 'S/ 15',
    brand: 'BELCOM',
    category: 'Accesorios',
    image: '/productos/belcom/rejilla-de-seguridad-para-intercomunicadores.png',
    description: 'Rejilla de aluminio',
    specs: [
      'Rejilla de aluminio'
    ]
  },
  {
    id: 70,
    name: 'Equipo de 2 hasta 10 puntos Disponible en ENERO 2027',
    price: 'Consultar',
    brand: 'BELCOM',
    category: 'Linea Casa-Audio',
    image: '/productos/belcom/equipo-de-2-hasta-10-puntos-disponible-en-enero-2027.png',
    description: 'Disponible en ENERO 2027 Equipo de 10 puntos Intercomunicador hasta 10 anexos Sistema codificado Comunicación interna entre 10 puntos Botón PG perifoneo Distancia 1000 metros Utiliza fuentes de 24 voltios',
    specs: [
      'Intercomunicador hasta 10 anexos',
      'Sistema codificado',
      'Comunicación interna entre 10 puntos',
      'Botón PG perifoneo',
      'Distancia 1000 metros',
      'Utiliza fuentes de 24 voltios'
    ],
    datasheet: '/fichas/belcom/equipo-de-2-hasta-10-puntos-disponible-en-enero-2027.pdf'
  },
  {
    id: 71,
    name: 'Contacto para cerraduras y/o alarmas',
    price: 'S/ 25',
    brand: 'BELCOM',
    category: 'Accesorios',
    image: '/productos/belcom/contacto-para-cerraduras-y-o-alarmas.png',
    description: 'Contacto de chapa electrica',
    specs: [
      'Contacto de chapa electrica'
    ]
  },
  {
    id: 72,
    name: 'Repuesto de Bobina para cerraduras',
    price: 'S/ 25',
    brand: 'BELCOM',
    category: 'Accesorios',
    image: '/productos/belcom/repuesto-de-bobina-para-cerraduras.png',
    description: 'Bobina para chapa electrica con voltaje de 12 a 18 voltios AC',
    specs: [
      'Bobina para chapa electrica con voltaje de 12 a 18 voltios AC'
    ]
  },
  {
    id: 73,
    name: 'Decodificador para la central PE-8105',
    price: 'S/ 195',
    brand: 'BELCOM',
    category: 'Linea Edificio-Video',
    image: '/productos/belcom/decodificador-para-la-central-pe-8105.png',
    description: 'Utiliza fuente de 12v. (no incluye dentro del costo del decodificador).',
    specs: [
      'Utiliza fuente de 12v. (no incluye dentro del costo del decodificador).'
    ],
    datasheet: '/fichas/belcom/decodificador-para-la-central-pe-8105.pdf'
  },
  {
    id: 74,
    name: 'Decodificador para monitor PE-8104',
    price: 'S/ 195',
    brand: 'BELCOM',
    category: 'Linea Edificio-Video',
    image: '/productos/belcom/decodificador-para-monitor-pe-8104.png',
    description: 'Decodificador para 4 monitores. Utiliza fuente de 12v. (no incluye dentro del costo del decodificador).',
    specs: [
      'Decodificador para 4 monitores.',
      'Utiliza fuente de 12v. (no incluye dentro del costo del decodificador).'
    ],
    datasheet: '/fichas/belcom/decodificador-para-monitor-pe-8104.pdf'
  },
  {
    id: 75,
    name: 'Central de conserjería PE-8103',
    price: 'S/ 695',
    brand: 'BELCOM',
    category: 'Linea Edificio-Video',
    image: '/productos/belcom/central-de-conserjeria-pe-8103.png',
    description: 'Central de Conserjería con pantalla a color. Directo a 220 v. Conexión hasta 120 puntos. Sistema digital codificado. Utiliza Decodificador y Fuente de 12v. (No Incluido)',
    specs: [
      'Central de Conserjería con pantalla a color.',
      'Directo a 220 v.',
      'Conexión hasta 120 puntos.',
      'Sistema digital codificado.',
      'Utiliza Decodificador y Fuente de 12v. (No Incluido)'
    ],
    datasheet: '/fichas/belcom/central-de-conserjeria-pe-8103.pdf'
  },
  {
    id: 76,
    name: 'Portero digital PE-8102',
    price: 'S/ 795',
    brand: 'BELCOM',
    category: 'Linea Edificio-Video',
    image: '/productos/belcom/portero-digital-pe-8102.png',
    description: 'Portero Digital con cámara a color. Hasta 120 puntos. Utiliza fuente de 12v (no incluye dentro del costo del portero). Utiliza decodificador de 4 (no incluye dentro del costo del portero).',
    specs: [
      'Portero Digital con cámara a color.',
      'Hasta 120 puntos.',
      'Utiliza fuente de 12v (no incluye dentro del costo del portero).',
      'Utiliza decodificador de 4 (no incluye dentro del costo del portero).'
    ],
    datasheet: '/fichas/belcom/portero-digital-pe-8102.pdf'
  },
  {
    id: 77,
    name: 'Video Portero LCD 7″ PE-Wifi',
    price: 'S/ 990',
    brand: 'BELCOM',
    category: 'Linea Casa-Video',
    image: '/productos/belcom/video-portero-lcd-7-pe-wifi.png',
    description: 'Video Portero Color LCD – PE-1203 WIFI Portero con Cámara Pinhole Monitor de 7″ con conexión a Wifi. Conexión con 4 Porteros / Cámara CCTV. Directo a 220v. Activa Cerradura Eléctrica con transformador de 12 a 18v.',
    specs: [
      'Portero con Cámara Pinhole',
      'Monitor de 7″ con conexión a Wifi.',
      'Conexión con 4 Porteros / Cámara CCTV.',
      'Directo a 220v.',
      'Activa Cerradura Eléctrica con transformador de 12 a 18v.'
    ]
  },
  {
    id: 78,
    name: 'Transformador-18v',
    price: 'S/ 40',
    brand: 'BELCOM',
    category: 'Accesorios',
    image: '/productos/belcom/transformador-18v.png',
    description: 'Transformador de 18v – 2A Transformador para cerradura eléctrica',
    specs: [
      'Transformador para cerradura eléctrica'
    ],
    datasheet: '/fichas/belcom/transformador-18v.pdf'
  },
  {
    id: 79,
    name: 'Monitor LCD 7″ PE-1203 WIFI',
    price: 'S/ 950',
    brand: 'BELCOM',
    category: 'Linea Edificio-Video',
    image: '/productos/belcom/monitor-lcd-7-pe-1203-wifi.png',
    description: 'Monitor LCD 7″ PE-1203-Wifi Monitor adicional con conexión a Wifi. Directo a 220v. Entrada para 4 porteros/cámaras CCTV. Activa Cerradura Eléctrica.',
    specs: [
      'Monitor adicional con conexión a Wifi.',
      'Directo a 220v.',
      'Entrada para 4 porteros/cámaras CCTV.',
      'Activa Cerradura Eléctrica.'
    ]
  },
  {
    id: 80,
    name: 'Intercomunicador Edificio – KDP-603',
    price: 'S/ 198',
    brand: 'BELCOM',
    category: 'Linea Edificio-Audio',
    image: '/productos/belcom/intercomunicador-edificio-kdp-603.png',
    description: 'Este producto es de la marca Belcom, Belcom tiene un diseño angosto, estilizado y ergonómico es ideal para casas o departamentos. Intercomunicador Edificio – KDP-603 Intercomunicador para edificio.',
    specs: [
      'Intercomunicador para edificio.',
      'Sistema de conserjería.',
      'Sistema digital codificado.',
      'Activa Cerradura Eléctrica.',
      'Se utiliza con el Portero KLP-410.'
    ],
    datasheet: '/fichas/belcom/intercomunicador-edificio-kdp-603.pdf'
  }
];
