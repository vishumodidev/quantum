import { motion } from 'framer-motion';
import { Rocket, Globe, Cpu, Award } from 'lucide-react';
import { SectionHeading, GlassCard } from './ui';

const milestones = [
  {
    year: '2021',
    icon: Rocket,
    title: 'The Beginning',
    desc: 'Quantum Weave OS was founded with a vision to democratize enterprise AI. Our first agent framework shipped to 10 early design partners.',
  },
  {
    year: '2022',
    icon: Globe,
    title: 'Global Expansion',
    desc: 'Launched our edge network across 3 continents, serving 500+ enterprises with sub-50ms inference latency worldwide.',
  },
  {
    year: '2024',
    icon: Cpu,
    title: 'Autonomous Agents',
    desc: 'Introduced self-directed AI agents capable of reasoning, planning, and executing multi-step workflows without human intervention.',
  },
  {
    year: '2026',
    icon: Award,
    title: 'Industry Standard',
    desc: 'Now processing 8.9M API calls daily for 12,000+ enterprises across 87 countries. The leading enterprise AI platform.',
  },
];

export default function Timeline() {
  return (
    <section className="relative py-28 bg-ink-950 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute left-1/4 top-1/4 h-[35vh] w-[35vh] rounded-full bg-aurora-blue/12 blur-[120px] animate-aurora-2" />
        <div className="absolute right-1/4 bottom-1/4 h-[35vh] w-[35vh] rounded-full bg-aurora-violet/12 blur-[120px] animate-aurora-3" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow="Timeline"
          title={<>Our journey of <span className="gradient-text">innovation</span></>}
          subtitle="From a bold idea to the world's leading enterprise AI platform — every milestone brought us here."
        />

        <div className="relative mt-20">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/40 via-violet-500/40 to-transparent md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-12">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`relative flex items-start gap-6 md:gap-0 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Node */}
                <div className="absolute left-6 z-10 -translate-x-1/2 md:left-1/2">
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-violet-500 to-cyan-500 shadow-[0_0_25px_rgba(139,92,246,0.4)]">
                    <m.icon className="h-6 w-6 text-white" />
                    <motion.div
                      className="absolute inset-0 rounded-xl border-2 border-white/30"
                      animate={{ scale: [1, 1.4], opacity: [0.5, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                    />
                  </div>
                </div>

                {/* Content */}
                <div className={`ml-16 flex-1 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <GlassCard className="p-6">
                    <span className="text-sm font-bold gradient-text">{m.year}</span>
                    <h3 className="mt-2 text-lg font-semibold text-white">{m.title}</h3>
                    <p className="mt-2 text-sm text-slate-400 leading-relaxed">{m.desc}</p>
                  </GlassCard>
                </div>

                {/* Spacer for other half */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
