import { useState } from 'react';
import { motion } from 'framer-motion';
import { Database, Brain, Filter, Rocket } from 'lucide-react';
import { SectionHeading, GlassCard } from './ui';

const steps = [
  {
    icon: Database,
    title: 'Data Ingestion',
    desc: 'Connect 500+ data sources. Stream structured and unstructured data in real time.',
    color: 'from-blue-500 to-cyan-400',
  },
  {
    icon: Filter,
    title: 'AI Processing',
    desc: 'Clean, enrich, and transform data with autonomous AI pipelines and LLMs.',
    color: 'from-violet-500 to-blue-400',
  },
  {
    icon: Brain,
    title: 'Model Inference',
    desc: 'Run inference across distributed models with sub-50ms global latency.',
    color: 'from-cyan-500 to-violet-400',
  },
  {
    icon: Rocket,
    title: 'Action & Delivery',
    desc: 'Trigger workflows, send alerts, and push insights to any destination.',
    color: 'from-violet-500 to-pink-400',
  },
];

export default function Solutions() {
  const [active, setActive] = useState(0);

  return (
    <section id="solutions" className="relative py-28 bg-ink-950 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute left-1/4 top-1/4 h-[40vh] w-[40vh] rounded-full bg-aurora-violet/15 blur-[120px] animate-aurora-1" />
        <div className="absolute right-1/4 bottom-1/4 h-[40vh] w-[40vh] rounded-full bg-aurora-blue/15 blur-[120px] animate-aurora-2" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="AI Solutions"
          title={<>From data to <span className="gradient-text">decisions in seconds</span></>}
          subtitle="A complete AI workflow that ingests, processes, infers, and acts — fully autonomous, fully observable."
        />

        {/* Workflow visualization */}
        <div className="mt-20">
          {/* Desktop: horizontal flow */}
          <div className="hidden md:grid grid-cols-4 gap-0 relative">
            {/* Connecting line */}
            <div className="absolute top-12 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-blue-500/40 via-violet-500/40 to-pink-500/40">
              <motion.div
                className="absolute top-0 h-px bg-gradient-to-r from-cyan-400 to-violet-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                initial={{ width: '0%' }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: 'easeInOut' }}
              />
            </div>

            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                onMouseEnter={() => setActive(i)}
                className="relative flex flex-col items-center text-center px-4"
              >
                {/* Node */}
                <div
                  className={`relative flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br ${step.color} transition-all duration-500 ${
                    active === i ? 'scale-110 shadow-[0_0_40px_rgba(139,92,246,0.5)]' : 'opacity-80'
                  }`}
                >
                  <step.icon className="h-10 w-10 text-white" />
                  {/* Pulse ring */}
                  {active === i && (
                    <motion.div
                      className="absolute inset-0 rounded-2xl border-2 border-white/40"
                      animate={{ scale: [1, 1.3], opacity: [0.6, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  )}
                </div>
                <h3 className="mt-5 text-base font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{step.desc}</p>

                {/* Step number */}
                <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full glass text-xs text-cyan-300">
                  {i + 1}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Mobile: vertical timeline */}
          <div className="md:hidden space-y-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="flex gap-4"
              >
                <div className="flex flex-col items-center">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br ${step.color}`}>
                    <step.icon className="h-7 w-7 text-white" />
                  </div>
                  {i < steps.length - 1 && <div className="mt-2 w-px flex-1 bg-gradient-to-b from-violet-500/40 to-transparent" />}
                </div>
                <div className="pb-4">
                  <h3 className="text-base font-semibold text-white">{step.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Interactive timeline detail */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <GlassCard hover={false} className="p-8">
            <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
              <div className="flex items-center gap-4">
                <div className={`flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${steps[active].color}`}>
                  {(() => {
                    const Icon = steps[active].icon;
                    return <Icon className="h-7 w-7 text-white" />;
                  })()}
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white">{steps[active].title}</h4>
                  <p className="text-sm text-slate-400">{steps[active].desc}</p>
                </div>
              </div>
              <div className="flex gap-2">
                {steps.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      active === i ? 'w-8 bg-gradient-to-r from-cyan-400 to-violet-400' : 'w-2 bg-white/20'
                    }`}
                  />
                ))}
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
