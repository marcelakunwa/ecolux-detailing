export type ServiceId = 'basic' | 'signature' | 'premium';

export type ServicePackage = {
  id: ServiceId;
  name: string;
  price: number;
  features: string[];
  popular?: boolean;
};

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: 69,
    features: [
      'Exterior Hand Wash',
      'Tire Wash & Wheel Shine',
      'Door Jams Detail',
      'Blow Dry',
    ],
  },
  {
    id: 'signature',
    name: 'Signature',
    price: 99,
    popular: true,
    features: [
      'Full Interior Vacuum & Cleaning',
      'Crystal-Clear Glass Treatment',
      'Exterior Detail & Clay Treatment',
      'Everything in Basic Package',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 119,
    features: [
      'Full Interior Detail',
      'Full Exterior Detail',
      'Protective Treatments',
      'Everything in Signature & Basic',
    ],
  },
];

export function getServiceLabel(serviceId: string): string {
  const pkg = SERVICE_PACKAGES.find((p) => p.id === serviceId);
  return pkg ? `${pkg.name} — $${pkg.price}` : serviceId;
}

export function isValidServiceId(serviceId: string): serviceId is ServiceId {
  return SERVICE_PACKAGES.some((p) => p.id === serviceId);
}

export const DEFAULT_SERVICE_ID: ServiceId = 'signature';
