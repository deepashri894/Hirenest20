'use client';
import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { site } from '@/lib/config';

export default function WhatsAppButton() {
  const path = usePathname();
  if (path?.startsWith('/admin')) return null;
  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hello HireNest, I would like to enquire about placement opportunities.')}`;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with HireNest on WhatsApp"
      className="fixed bottom-4 right-4 z-40 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift transition hover:scale-110 sm:bottom-5 sm:right-5 sm:h-14 sm:w-14">
      <MessageCircle size={28} />
    </a>
  );
}
