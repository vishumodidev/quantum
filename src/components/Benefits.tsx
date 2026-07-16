import { motion } from 'framer-motion';
import { TrendingUp, Clock, DollarSign, Users, CheckCircle2, XCircle } from 'lucide-react';
import { SectionHeading, GlassCard, AnimatedCounter } from './ui';

const metrics = [
  { icon: TrendingUp, label: 'Productivity gain', value: 340, suffix: '%', color: 'text-cyan-400' },
  { icon: Clock, label: 'Time saved per week', value: 28, suffix: ' hrs', color: 'text-blue-400' },
  { icon: DollarSign, label: 'Cost reduction', value: 72, suffix: '%', color: 'text-violet-400' },
  { icon: Users, label: 'Teams onboarded', value: 12000, suffix: '+', color: 'text-cyan-400' },
];

const comparison = [
  { label: 'Deployment speed', before: 14, after: 2, unit: 'd' },
  { label: 'Model accuracy', before: 78, after: 99, unit: '%' },
  { label: 'Workflow automation', before: 25, after: 92, unit: '%' },
  { label: 'Data processing', before: 40, after: 98, unit: '%' },
];

export default function Benefits() {
  return (
    <section className="relative py-28 bg-ink-950 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute right-1/3 top-0 h-[40vh] w-[40vh] rounded-full bg-aurora-cyan/15 blur-[120px] animate-aurora-3" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Benefits"
          title={<>Real results, <span className="gradient-text">measurable impact</span></>}
          subtitle="Enterprises using Quantum Weave OS see dramatic improvements across every metric that matters."
        />

        {/* Counters */}
        <div className="mt-16 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <GlassCard className="p-6 text-center">
                <m.icon className={`mx-auto mb-3 h-7 w-7 ${m.color}`} />
                <div className="text-4xl font-bold text-white">
                  <AnimatedCounter value={m.value} suffix={m.suffix} />
                </div>
                <div className="mt-1 text-sm text-slate-400">{m.label}</div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Comparison cards */}
        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Before */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard hover={false} className="h-full p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10 ring-1 ring-red-500/20">
                  <XCircle className="h-5 w-5 text-red-400" />
                </div>
                <h3 className="text-lg font-semibold text-slate-300">Without Quantum Weave OS</h3>
              </div>
              <div className="space-y-5">
                {comparison.map((c, i) => (
                  <div key={c.label}>
                    <div className="mb-1.5 flex justify-between text-sm">
                      <span className="text-slate-400">{c.label}</span>
                      <span className="text-slate-500">{c.before}{c.unit}</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${c.before}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + i * 0.1 }}
                        className="h-full rounded-full bg-gradient-to-r from-slate-600 to-slate-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* After */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard hover={false} className="glow-border h-full p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 ring-1 ring-cyan-500/20">
                  <CheckCircle2 className="h-5 w-5 text-cyan-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">With Quantum Weave OS</h3>
              </div>
              <div className="space-y-5">
                {comparison.map((c, i) => (
                  <div key={c.label}>
                    <div className="mb-1.5 flex justify-between text-sm">
                      <span className="text-slate-300">{c.label}</span>
                      <span className="font-medium text-cyan-300">{c.after}{c.unit}</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${c.after}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
