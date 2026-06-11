import Gallery from '@/components/Gallery';

export const metadata = {
  title: 'Gallery - EcoLux Mobile Detailing',
  description: 'View before and after photos of our detailing work',
};

export default function GalleryPage() {
  return (
    <div className="pt-24">
      <Gallery />
    </div>
  );
}
