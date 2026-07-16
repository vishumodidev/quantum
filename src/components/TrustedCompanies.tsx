import { motion } from 'framer-motion';
import { Sparkles, Shield, Cpu, Cloud, Zap, Database, Network } from 'lucide-react';

const companies = [
  { name: 'Apex Labs', icon: Sparkles },
  { name: 'Northwind', icon: Shield },
  { name: 'DataCore', icon: Database },
  { name: 'CloudPeak', icon: Cloud },
  { name: 'QuantumBit', icon: Cpu },
  { name: 'FluxNet', icon: Network },
  { name: 'Voltic', icon: Zap },
];

export default function TrustedCompanies() {
  return (
    <section className="relative py-16 bg-ink-950 overflow-hidden border-y border-white/5">
      <div className="absolute inset-0 mesh-bg opacity-30" />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-8 text-center text-sm font-medium tracking-widest text-slate-500 uppercase"
        >
          Trusted by industry leaders worldwide
        </motion.p>

        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-16">
          {companies.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group flex items-center gap-2.5 text-slate-500 transition-colors hover:text-slate-300"
            >
              <c.icon className="h-6 w-6 transition-transform group-hover:scale-110" />
              <span className="text-lg font-semibold tracking-tight">{c.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
