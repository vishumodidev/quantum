import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Banknote, HeartPulse, ShoppingCart, Plane, Factory, GraduationCap } from 'lucide-react';
import { SectionHeading, GlassCard } from './ui';

const industries = [
  {
    icon: Banknote,
    name: 'Finance',
    desc: 'Fraud detection, algorithmic trading, and risk assessment powered by real-time AI.',
    stats: [{ label: 'Fraud prevented', value: '$1.2B' }, { label: 'Detection rate', value: '99.7%' }],
    gradient: 'from-blue-600 to-cyan-500',
  },
  {
    icon: HeartPulse,
    name: 'Healthcare',
    desc: 'Diagnostic assistance, drug discovery, and patient outcome prediction at scale.',
    stats: [{ label: 'Diagnoses aided', value: '4.8M' }, { label: 'Accuracy', value: '96.4%' }],
    gradient: 'from-cyan-500 to-violet-500',
  },
  {
    icon: ShoppingCart,
    name: 'Retail',
    desc: 'Personalized recommendations, inventory optimization, and dynamic pricing engines.',
    stats: [{ label: 'Revenue lift', value: '+23%' }, { label: 'Cart conversions', value: '+41%' }],
    gradient: 'from-violet-500 to-pink-500',
  },
  {
    icon: Plane,
    name: 'Logistics',
    desc: 'Route optimization, demand forecasting, and autonomous fleet management.',
    stats: [{ label: 'Fuel saved', value: '34%' }, { label: 'On-time delivery', value: '98.9%' }],
    gradient: 'from-blue-500 to-violet-500',
  },
  {
    icon: Factory,
    name: 'Manufacturing',
    desc: 'Predictive maintenance, quality inspection, and supply chain automation.',
    stats: [{ label: 'Downtime cut', value: '67%' }, { label: 'Defect rate', value: '-82%' }],
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    icon: GraduationCap,
    name: 'Education',
    desc: 'Adaptive learning paths, automated grading, and intelligent tutoring systems.',
    stats: [{ label: 'Engagement', value: '+58%' }, { label: 'Completion', value: '+44%' }],
    gradient: 'from-violet-500 to-cyan-500',
  },
];

export default function Industries() {
  const [active, setActive] = useState(0);
  const current = industries[active];

  return (
    <section id="industries" className="relative py-28 bg-ink-900 overflow-hidden">
      <div className="absolute inset-0 mesh-bg opacity-40" />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Industries"
          title={<>Trusted across <span className="gradient-text">every industry</span></>}
          subtitle="From Wall Street to healthcare — Quantum Weave OS powers the world's most demanding enterprises."
        />

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Industry selector */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
              {industries.map((ind, i) => (
                <motion.button
                  key={ind.name}
                  onClick={() => setActive(i)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className={`flex items-center gap-3 rounded-xl p-4 text-left transition-all duration-300 ${
                    active === i
                      ? 'glass-strong glow-border scale-[1.02]'
                      : 'glass hover:bg-white/[0.06]'
                  }`}
                >
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${ind.gradient} ${active === i ? 'shadow-[0_0_20px_rgba(139,92,246,0.4)]' : ''}`}>
                    <ind.icon className="h-5 w-5 text-white" />
                  </div>
                  <span className={`text-sm font-medium ${active === i ? 'text-white' : 'text-slate-400'}`}>
                    {ind.name}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Detail panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <GlassCard hover={false} className="relative overflow-hidden p-8">
                  <div className={`absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${current.gradient} opacity-20 blur-[60px]`} />
                  <div className="relative">
                    <div className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${current.gradient} shadow-[0_0_30px_rgba(139,92,246,0.3)]`}>
                      <current.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">{current.name}</h3>
                    <p className="mt-3 text-slate-400 leading-relaxed">{current.desc}</p>
                    <div className="mt-8 grid grid-cols-2 gap-4">
                      {current.stats.map((s) => (
                        <div key={s.label} className="glass rounded-xl p-4">
                          <div className="text-3xl font-bold gradient-text">{s.value}</div>
                          <div className="mt-1 text-sm text-slate-400">{s.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
