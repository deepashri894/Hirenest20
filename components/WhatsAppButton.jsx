'use client';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { site } from '@/lib/config';

export default function WhatsAppButton() {
  const path = usePathname();
  if (path?.startsWith('/admin')) return null;
  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hello HireNest, I would like to enquire about placement opportunities.')}`;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-4 right-4 z-40 sm:bottom-5 sm:right-5"
    >
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        className="relative"
      >
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.4], opacity: [0.45, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
        />
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with HireNest on WhatsApp"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.2 }}
          className="relative flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift sm:h-14 sm:w-14"
        >
          <MessageCircle size={28} />
        </motion.a>
      </motion.div>
    </motion.div>
  );
}
