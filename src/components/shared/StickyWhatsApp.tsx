'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { SITE_CONFIG } from '@/lib/constants';
import { getWhatsAppLink } from '@/lib/utils';

export default function StickyWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const whatsappUrl = getWhatsAppLink(
    SITE_CONFIG.whatsapp,
    'Hello, I would like to discuss my product requirements.'
  );

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="fixed bottom-6 right-6 z-50 sm:bottom-8 sm:right-8"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 rounded-full bg-[#25D366] px-5 py-3.5 text-white shadow-[0_8px_24px_rgba(37,211,102,0.4)] transition-all hover:bg-[#20BA5A] hover:shadow-[0_12px_32px_rgba(37,211,102,0.5)] sm:px-6 sm:py-4"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
        <span className="hidden text-sm font-bold sm:inline">
          Chat with us
        </span>
      </a>
    </motion.div>
  );
}
