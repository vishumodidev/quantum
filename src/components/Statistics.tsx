import { motion } from 'framer-motion';
import { TrendingUp, Users, Globe, Zap } from 'lucide-react';
import { SectionHeading, GlassCard, AnimatedCounter } from './ui';

const stats = [
  { icon: TrendingUp, label: 'Revenue processed', value: 4.2, prefix: '$', suffix: 'B', decimals: 1, color: 'text-cyan-400' },
  { icon: Users, label: 'Active enterprises', value: 12000, suffix: '+', color: 'text-violet-400' },
  { icon: Globe, label: 'Countries served', value: 87, color: 'text-blue-400' },
  { icon: Zap, label: 'API calls daily', value: 8.9, suffix: 'M', decimals: 1, color: 'text-cyan-400' },
];

export default function Statistics() {
  return (
    <section className="relative py-24 bg-ink-900 overflow-hidden">
      <div className="absolute inset-0 mesh-bg opacity-40" />
      <div className="absolute left-1/2 top-1/2 h-[40vh] w-[50vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-aurora-violet/10 blur-[120px] animate-aurora-1" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Statistics"
          title={<>Numbers that <span className="gradient-text">speak for themselves</span></>}
          subtitle="The scale and impact of Quantum Weave OS across the global enterprise landscape."
        />

        <div className="mt-16 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <GlassCard className="group relative overflow-hidden p-8 text-center">
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-blue-500/10 to-violet-500/10 blur-2xl transition-opacity group-hover:opacity-100 opacity-0" />
                <s.icon className={`mx-auto mb-4 h-8 w-8 ${s.color}`} />
                <div className="text-4xl font-bold text-white md:text-5xl">
                  <AnimatedCounter
                    value={s.value}
                    prefix={s.prefix}
                    suffix={s.suffix}
                    decimals={s.decimals || 0}
                  />
                </div>
                <div className="mt-2 text-sm text-slate-400">{s.label}</div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
