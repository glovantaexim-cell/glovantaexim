'use client';

import { motion } from 'framer-motion';
import { Download, FileText } from 'lucide-react';
import { useState, useEffect } from 'react';

const catalogues = [
  {
    title: 'Indian Spices Catalogue',
    description: 'Complete range of premium Indian spices with specifications',
    size: 'PDF • 20.6 MB',
    downloadUrl: '/catalogues/indian-spices-catalogue.pdf',
  },
  {
    title: 'Dehydrated Products Catalogue',
    description: 'Dehydrated vegetables and ingredients portfolio',
    size: 'PDF • 1.2 MB',
    downloadUrl: '/catalogues/dehydrated-products-catalogue.pdf',
  },
  {
    title: 'Home & Hotel Textile Catalogue',
    description: 'Premium home and hospitality textiles collection',
    size: 'PDF • 1.6 MB',
    downloadUrl: '/catalogues/home-hotel-textile-catalogue.pdf',
  },
];

export default function CatalogueSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleDownload = (url: string, title: string) => {
    // Open PDF in new tab for download
    window.open(url, '_blank');
  };

  return (
    <section className="bg-[#062b43] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#96d9e6]"
          >
            <FileText className="h-3.5 w-3.5" />
            Product Catalogues
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-4xl font-bold tracking-[-0.05em] text-white sm:text-5xl"
          >
            Download Our Product Catalogues
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/65 sm:text-lg"
          >
            Get detailed specifications, quality standards, and product information for our complete export range.
          </motion.p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {catalogues.map((catalogue, index) => (
            <motion.div
              key={`catalogue-${index}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="h-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0d698d] text-[#bcecf2] transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
                  <FileText className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-bold tracking-[-0.03em] text-white">
                  {catalogue.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/65">
                  {catalogue.description}
                </p>
                <p className="mt-2 text-xs font-semibold text-white/40">
                  {catalogue.size}
                </p>
                {mounted && (
                  <button
                    onClick={() => handleDownload(catalogue.downloadUrl, catalogue.title)}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#f3a35d] px-4 py-2.5 text-sm font-bold text-[#3b2414] transition-all hover:-translate-y-0.5 hover:bg-[#ffc282]"
                  >
                    <Download className="h-4 w-4" />
                    Download Catalogue
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 text-center"
        >
          <p className="text-sm text-white/50">
            Need custom specifications or pricing? <a href="/contact" className="font-semibold text-[#88d8e8] hover:underline">Contact our export team</a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
