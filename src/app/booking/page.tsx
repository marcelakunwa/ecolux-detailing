import { Suspense } from 'react';
import BookingForm from '@/components/BookingForm';

export const metadata = {
  title: 'Book Your Detail - EcoLux Mobile Detailing',
  description: 'Schedule your eco-friendly car detailing appointment',
};

export default function BookingPage() {
  return (
    <div className="pt-24 pb-20">
      <Suspense fallback={<div className="text-center text-gray-400 py-20">Loading...</div>}>
        <BookingForm />
      </Suspense>
    </div>
  );
}
