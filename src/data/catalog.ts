export type CategoryId =
  | 'all'
  | 'domotica'
  | 'ezviz'
  | 'hikvision'
  | 'energia'
  | 'havit';

export type ServiceMode = 'demo-isla' | 'proyecto-instalacion';

export interface ProductItem {
  id: string;
  name: string;
  brand: 'Tuya Smart' | 'EZVIZ' | 'Hikvision' | 'HAVIT';
  category: Exclude<CategoryId, 'all'>;
  serviceMode: ServiceMode;
  summary: string;
  specs: string[];
  featured?: boolean;
}

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'Todo el catálogo' },
  { id: 'domotica', label: 'Domótica & Accesos' },
  { id: 'ezviz', label: 'Cámaras EZVIZ' },
  { id: 'hikvision', label: 'Hikvision & Redes' },
  { id: 'energia', label: 'Respaldo UPS' },
  { id: 'havit', label: 'HAVIT & Wearables' },
];

export const PRODUCTS: ProductItem[] = [
  // Domótica & Accesos
  {
    id: 'lock-facial-3d',
    name: 'Cerradura Inteligente Reconocimiento Facial 3D',
    brand: 'Tuya Smart',
    category: 'domotica',
    serviceMode: 'proyecto-instalacion',
    featured: true,
    summary:
      'Acceso biométrico avanzado con cámara integrada, videoportero y pantalla de 4,5".',
    specs: [
      'Facial 3D, palma, huella, PIN, tarjeta y llave',
      'App Tuya Smart / Smart Life (Wi-Fi 2,4 GHz)',
      'Batería 4.200 mAh + puerto USB-C emergencia',
    ],
  },
  {
    id: 'lock-rfid-ip65',
    name: 'Cerradura Inteligente Residencial IP65',
    brand: 'Tuya Smart',
    category: 'domotica',
    serviceMode: 'proyecto-instalacion',
    summary:
      'Control de acceso para puertas de madera (40 a 70 mm) con gestión hasta 200 usuarios.',
    specs: [
      '100 huellas, 50 tarjetas RFID y 50 contraseñas',
      'Grado de protección IP65 + 2 tarjetas TAG',
      'App Tuya Smart / Smart Life vía Bluetooth',
    ],
  },
  {
    id: 'lock-pomo-bt',
    name: 'Cerradura Inteligente Tipo Pomo',
    brand: 'Tuya Smart',
    category: 'domotica',
    serviceMode: 'demo-isla',
    summary:
      'Diseño compacto para puertas residenciales y espacios interiores con apertura por huella.',
    specs: [
      'Apertura por huella dactilar y Bluetooth',
      'Gestión local desde smartphone',
      'Ideal para oficinas y habitaciones',
    ],
  },
  {
    id: 'switches-bds001-pw801',
    name: 'Interruptores y Tomacorrientes Inteligentes (BDS001 / PW801)',
    brand: 'Tuya Smart',
    category: 'domotica',
    serviceMode: 'proyecto-instalacion',
    summary:
      'Control de iluminación y energía en versiones simple, doble y triple (blanco y negro).',
    specs: [
      'Modelos Simple, Doble y Triple (BDS001)',
      'Tomacorriente inteligente PW801',
      'Acabados en blanco y negro',
    ],
  },

  // Cámaras EZVIZ
  {
    id: 'ezviz-h6c-series',
    name: 'Cámara Interior Wi-Fi 360° H6C (2K / 3K / 4K)',
    brand: 'EZVIZ',
    category: 'ezviz',
    serviceMode: 'demo-isla',
    featured: true,
    summary:
      'Cobertura panorámica 360° con detección de figura humana, autoseguimiento y modo privacidad.',
    specs: [
      'Resoluciones disponibles: 2K, 3K y 4K',
      'Wi-Fi doble banda 2,4 / 5 GHz (3K y 4K)',
      'Comunicación bidireccional y MicroSD',
    ],
  },
  {
    id: 'ezviz-h1c-cb1',
    name: 'Cámaras Compactas H1C / CB1 con Batería',
    brand: 'EZVIZ',
    category: 'ezviz',
    serviceMode: 'demo-isla',
    summary:
      'Instalación rápida con base magnética, visión nocturna y detección inteligente de personas.',
    specs: [
      'H1C: Gran angular y USB-C · CB1: Con batería',
      'Modo suspensión para privacidad',
      'Soporta MicroSD hasta 512 GB',
    ],
  },
  {
    id: 'ezviz-h8c-series',
    name: 'Cámara Exterior Rotativa H8C (2K / 3K / 4K)',
    brand: 'EZVIZ',
    category: 'ezviz',
    serviceMode: 'proyecto-instalacion',
    summary:
      'Vigilancia exterior 360° con visión nocturna a color, detección de personas/vehículos con IA.',
    specs: [
      'Defensa activa con sirena y luz estroboscópica',
      'Seguimiento automático y audio bidireccional',
      'Soporta MicroSD hasta 512 GB',
    ],
  },
  {
    id: 'ezviz-h90f-dual',
    name: 'Cámara Exterior Multi-Lente H9C / H90F 3K',
    brand: 'EZVIZ',
    category: 'ezviz',
    serviceMode: 'proyecto-instalacion',
    featured: true,
    summary:
      'Lentes duales o triple lente 3K con Wi-Fi 6 y doble motor para cobertura total sin puntos ciegos.',
    specs: [
      'Detección IA de personas y vehículos',
      'Sirena y luces estroboscópicas roja/azul',
      'Conectividad Wi-Fi 6 y antenas duales',
    ],
  },
  {
    id: 'ezviz-solar-eb8-hb90',
    name: 'Cámaras Solares con Batería (EB8 4K / HB90 / EB90F)',
    brand: 'EZVIZ',
    category: 'ezviz',
    serviceMode: 'proyecto-instalacion',
    summary:
      'Autonomía total con panel solar y batería de hasta 10.400 mAh, opciones 4G y Wi-Fi 6.',
    specs: [
      'Conectividad 4G y Wi-Fi 6 según modelo',
      'Modo de video siempre activo 2.0',
      'Ideal para fincas, obras y exteriores sin cableado',
    ],
  },

  // Hikvision & Redes
  {
    id: 'hik-wifi-cams',
    name: 'Cámaras Wi-Fi Exterior Hikvision (DS-2CFW / DS-2CFWQ)',
    brand: 'Hikvision',
    category: 'hikvision',
    serviceMode: 'proyecto-instalacion',
    summary:
      'Cámaras IP67 desde 2MP hasta 6MP y doble lente 2K+2K con visión nocturna híbrida.',
    specs: [
      'Detección de personas y vehículos',
      'Audio bidireccional y protección IP67',
      'Visión panorámica hasta 180° (DS-2CFW06-P)',
    ],
  },
  {
    id: 'hik-nvr-easylink',
    name: 'Grabadores NVS / NVR Wi-Fi EasyLink 2.0',
    brand: 'Hikvision',
    category: 'hikvision',
    serviceMode: 'proyecto-instalacion',
    summary:
      'Centraliza tus cámaras de 4 u 8 canales con conexión automática y salida HDMI hasta 4K.',
    specs: [
      'Modelos 4 y 8 canales (DS-7604NI / DS-7608NI)',
      'Doble antena y gestión vía Hik-Connect',
      'Detección inteligente de personas y vehículos',
    ],
  },
  {
    id: 'hik-wifi6-routers',
    name: 'Routers Wi-Fi 6 Mesh & PoE (DS-3WR30X / DS-3E0505HP-E)',
    brand: 'Hikvision',
    category: 'hikvision',
    serviceMode: 'proyecto-instalacion',
    featured: true,
    summary:
      'Conectividad de alta velocidad hasta 3000 Mbps con tecnología Mesh y switches Hi-PoE 60W.',
    specs: [
      'Routers Wi-Fi 6 (1500M, 1800M, 3000M) y 4G LTE',
      'Switch PoE 3 puertos + 1 Hi-PoE 60W + Watchdog',
      'Compatible con gestión Hik-Connect',
    ],
  },
  {
    id: 'hik-videoporteros',
    name: 'Videoporteros Análogos, Híbridos e IP (Serie KIS / KH)',
    brand: 'Hikvision',
    category: 'hikvision',
    serviceMode: 'proyecto-instalacion',
    summary:
      'Control de acceso con pantallas táctiles de 4.3" y 7" y apertura remota desde Hik-Connect.',
    specs: [
      'Análogos 4 hilos, Híbridos Wi-Fi e IP 2ª Gen',
      'Frente de calle con protección IP65 e IK08',
      'Modelos DS-KIS202T, KIS313-P, KIS602, KH6320',
    ],
  },

  // Energía UPS
  {
    id: 'hik-ups-series',
    name: 'Sistemas UPS Hikvision (600 VA a 3000 VA)',
    brand: 'Hikvision',
    category: 'energia',
    serviceMode: 'proyecto-instalacion',
    featured: true,
    summary:
      'Protege routers, cámaras, NVR y estaciones de trabajo contra cortes y sobretensiones.',
    specs: [
      'Capacidades: 600VA / 1000VA / 2000VA / 3000VA',
      'AVR incorporado y carga súper rápida',
      'Protección contra sobrecarga y cortocircuito',
    ],
  },

  // HAVIT & Wearables
  {
    id: 'havit-smart-ring',
    name: 'Anillo Inteligente HAVIT M7083',
    brand: 'HAVIT',
    category: 'havit',
    serviceMode: 'demo-isla',
    featured: true,
    summary:
      'Monitoreo de salud 24/7 y múltiples modos de ejercicio con resistencia al agua 5ATM.',
    specs: [
      'Tallas disponibles (M7083-7-N / M7083-9-N)',
      'Seguimiento continuo de salud y actividad',
      'Resistencia al agua 5ATM',
    ],
  },
  {
    id: 'havit-smartwatches',
    name: 'Relojes Inteligentes AMOLED (M9056 / M9061 / M9060-M)',
    brand: 'HAVIT',
    category: 'havit',
    serviceMode: 'demo-isla',
    summary:
      'Pantallas AMOLED de hasta 1000 nits, llamadas Bluetooth, IP68 y +100 modos deportivos.',
    specs: [
      'Marco de aleación de zinc (M9060-M)',
      'Llamadas de voz vía Bluetooth',
      'Colores negro, rosa y plata',
    ],
  },
  {
    id: 'havit-audio-anc',
    name: 'Auriculares Inalámbricos ANC & Conducción Aérea',
    brand: 'HAVIT',
    category: 'havit',
    serviceMode: 'demo-isla',
    summary:
      'Audio espacial, cancelación activa de ruido híbrida, oído abierto y línea gamer eSports.',
    specs: [
      'Oído abierto E560BT (BT 6.0, IPX5) y E553BT',
      'ANC dual/híbrida: H612BT, H670BT, TW991 PRO',
      'Gamer H2002D (53 mm) y H2015Y-B',
    ],
  },
  {
    id: 'havit-peripherals-power',
    name: 'Periféricos, Cargadores 35W y Cables Magnéticos',
    brand: 'HAVIT',
    category: 'havit',
    serviceMode: 'demo-isla',
    summary:
      'Teclado mecánico KB892L-N, kit inalámbrico, cargadores multipuerto y cables magnetizados.',
    specs: [
      'Cargador viaje 35W (4 dispositivos) UC230-NG',
      'Cargador 33W + cable CC 60W UC251-NG',
      'Teclado mecánico Type-C y cables USB-C/Lightning',
    ],
  },
];
