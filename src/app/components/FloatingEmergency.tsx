import { Phone } from 'lucide-react';
import { hospitalData } from '../../data/hospitalData';

export function FloatingEmergency() {
  return (
    <a
      href={`tel:${hospitalData.hospital.contact.phone[1].number}`}
      className="fixed bottom-6 right-6 z-50 bg-red-600 hover:bg-red-700 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse hover:animate-none group"
      title="Emergency Call"
    >
      <Phone className="h-6 w-6 group-hover:scale-110 transition-transform" />
      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
        SOS
      </span>
    </a>
  );
}
