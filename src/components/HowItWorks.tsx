import { motion } from 'framer-motion';
import { Link2, Settings, Rocket, BarChart3 } from 'lucide-react';
import { SectionHeading } from './ui';

const steps = [
  {
    icon: Link2,
    title: 'Connect Your Data',
    desc: 'Link your data sources in minutes with 500+ pre-built connectors. No code required.',
  },
  {
    icon: Settings,
    title: 'Configure Agents',
    desc: 'Define goals, set guardrails, and choose models. Your agents are ready to deploy.',
  },
  {
    icon: Rocket,
    title: 'Deploy & Scale',
    desc: 'Launch to our global edge network with one click. Auto-scale handles the rest.',
  },
  {
    icon: BarChart3,
    title: 'Monitor & Optimize',
    desc: 'Track performance, analyze outcomes, and continuously improve with built-in analytics.',
  },
];

export default function HowItWorks() {
  return (
    <section id="resources" className="relative py-28 bg-ink-950 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-[40vh] w-[60vh] -translate-x-1/2 rounded-full bg-aurora-violet/10 blur-[120px] animate-aurora-1" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="How It Works"
          title={<>Live in <span className="gradient-text">four simple steps</span></>}
          subtitle="From zero to production in an afternoon. No ML PhD required."
        />

        <div className="relative mt-20">
          {/* Glowing connecting line (desktop) */}
          <div className="absolute left-0 right-0 top-12 hidden md:block">
            <div className="mx-auto h-px max-w-5xl bg-gradient-to-r from-transparent via-violet-500/30 to-transparent">
              <motion.div
                className="h-px bg-gradient-to-r from-blue-400 via-cyan-400 to-violet-400 shadow-[0_0_10px_rgba(34,211,238,0.6)]"
                initial={{ width: '0%' }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 2.5, ease: 'easeInOut' }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.25 }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Icon node */}
                <div className="relative mb-6">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/30 to-violet-500/30 blur-xl" />
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl glass-strong glow-border">
                    <step.icon className="h-10 w-10 text-cyan-300" />
                  </div>
                  {/* Step number badge */}
                  <div className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-xs font-bold text-white shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                    {i + 1}
                  </div>
                </div>

                <h3 className="mb-3 text-lg font-semibold text-white">{step.title}</h3>
                <p className="max-w-xs text-sm text-slate-400 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
