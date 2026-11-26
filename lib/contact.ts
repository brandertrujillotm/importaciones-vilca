export interface StoreLocation {
  id: 'progreso' | 'nicolini';
  name: string;
  shortName: string;
  address: string;
  street: string;
  detail: string;
  mapsUrl: string;
  mapsEmbedUrl: string;
}

export interface ContactPhone {
  id: 'primary' | 'secondary' | 'tertiary';
  label: string;
  display: string;
  displayWithCode: string;
  waNumber: string;
  telHref: string;
}

export const STORE_LOCATIONS: readonly StoreLocation[] = [
  {
    id: 'progreso',
    name: 'Sede El Progreso II',
    shortName: 'C.C. El Progreso II',
    address: 'Av. Argentina 344, C.C. El Progreso II, Lima',
    street: 'Av. Argentina 344',
    detail: 'C.C. El Progreso II, Cercado de Lima',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Av.+Argentina+344,+C.C.+El+Progreso+II,+Lima',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Av.%20Argentina%20344,%20C.C.%20El%20Progreso%20II,%20Lima&t=&z=17&ie=UTF8&iwloc=&output=embed',
  },
  {
    id: 'nicolini',
    name: 'Sede Nicolini',
    shortName: 'C.C. Nicolini',
    address: 'Av. Guillermo Dansey 458, C.C. Nicolini, Psj. 6 Tienda BA 14, Lima',
    street: 'Av. Guillermo Dansey 458',
    detail: 'C.C. Nicolini, Psj. 6 Tienda BA 14, Cercado de Lima',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Av.+Guillermo+Dansey+458,+C.C.+Nicolini,+Lima',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Av.%20Guillermo%20Dansey%20458,%20C.C.%20Nicolini,%20Lima&t=&z=17&ie=UTF8&iwloc=&output=embed',
  },
] as const;

export const PRIMARY_PHONE: ContactPhone = {
  id: 'primary',
  label: 'Asesor Principal',
  display: '912 446 366',
  displayWithCode: '+51 912 446 366',
  waNumber: '51912446366',
  telHref: 'tel:+51912446366',
};

export const SECONDARY_PHONE: ContactPhone = {
  id: 'secondary',
  label: 'Asesor Comercial',
  display: '987 675 025',
  displayWithCode: '+51 987 675 025',
  waNumber: '51987675025',
  telHref: 'tel:+51987675025',
};

export const TERTIARY_PHONE: ContactPhone = {
  id: 'tertiary',
  label: 'Asesor de Ventas',
  display: '930 633 732',
  displayWithCode: '+51 930 633 732',
  waNumber: '51930633732',
  telHref: 'tel:+51930633732',
};

export const CONTACT_PHONES: readonly ContactPhone[] = [
  PRIMARY_PHONE,
  SECONDARY_PHONE,
  TERTIARY_PHONE,
] as const;

export const ADDITIONAL_PHONES: readonly ContactPhone[] = [
  SECONDARY_PHONE,
  TERTIARY_PHONE,
] as const;

export const DEFAULT_WA_INFO_MESSAGE =
  'Hola Importaciones Vilca, deseo información';

export const CONTACT_EMAIL = 'ventas@importacionesvilca.com';
export const BUSINESS_HOURS = 'Lun–Sáb: 9:00 AM – 7:00 PM';

export function getWhatsAppUrl(waNumber: string, message?: string): string {
  if (!message) {
    return `https://wa.me/${waNumber}`;
  }
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
}
