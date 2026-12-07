export const SITE_CONFIG = {
  brandName: 'HABIT IA',
  legalName: 'HABIT IA EC',
  tagline: 'Tecnología inteligente, seguridad y domótica para tu espacio',
  // Replace with the official Ecuadorian WhatsApp number (format: 5939XXXXXXXX)
  whatsappNumber: '593999999999',
  whatsappDisplay: '+593 99 999 9999',
  email: 'contacto@habitia.ec',
  location: {
    title: 'Isla Comercial Vista Valle Shopping',
    mall: 'Vista Valle Shopping',
    city: 'Valle de los Chillos, Quito - Ecuador',
    hours: 'Lunes a Domingo · 10:00 a 20:00',
    mapsUrl: 'https://maps.app.goo.gl/8cbk4pHdhXvXHfEH6',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=-0.2889247,-78.4574826+(Vista+Valle+Shopping)&z=16&output=embed',
  },
  groupCompanies: [
    {
      name: 'TechResources',
      badge: '+12 años · 13 sucursales',
      description:
        'Respaldo comercial y cobertura nacional en tecnología y equipamiento.',
    },
    {
      name: 'MLMT INTEGRA S.A.S.',
      badge: 'Integración & Proyectos',
      description:
        'Experiencia comprobada en proyectos de alto nivel como EPIQ, The Hills y Aquarella.',
    },
    {
      name: 'Inmotech Cía. Ltda.',
      badge: 'Sector Inmobiliario',
      description:
        'Conocimiento especializado en espacios residenciales, comerciales y corporativos.',
    },
  ],
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
}
