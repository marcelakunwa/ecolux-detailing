import ServicesSection from '@/components/ServicesSection';

export const metadata = {
  title: 'Our Services - EcoLux Mobile Detailing',
  description: 'Explore our comprehensive range of eco-friendly car detailing services',
};

export default function ServicesPage() {
  return (
    <div className="pt-24">
      <ServicesSection />
    </div>
  );
}
