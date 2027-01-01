'use client';

import { motion } from 'framer-motion';
import { BadgeCheck, FileCheck, Shield } from 'lucide-react';

const registrations = [
  { icon: Shield, label: 'IEC Registered', full: 'Import Export Code' },
  { icon: FileCheck, label: 'GST Compliant', full: 'GST Registration' },
  { icon: BadgeCheck, label: 'FSSAI Licensed', full: 'FSSAI Central Licence' },
  { icon: Shield, label: 'Spices Board CRES', full: 'Spices Board CRES' },
  { icon: FileCheck, label: 'APEDA Registered', full: 'APEDA Registration' },
];

export default function TrustStrip() {
  return (
    <section className="border-b border-[#d7e5e6] bg-white py-6">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
        >
          <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#647f8b]">
            Certified Exporter
          </span>
          <div className="hidden h-3 w-px bg-[#d7e5e6] sm:block" />
          {registrations.map((reg, index) => {
            const Icon = reg.icon;
            return (
              <div
                key={reg.label}
                className="flex items-center gap-2 text-xs font-semibold text-[#12384c]"
                title={reg.full}
              >
                <Icon className="h-3.5 w-3.5 text-[#0780a7]" />
                <span>{reg.label}</span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
