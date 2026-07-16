import { motion } from 'framer-motion';
import {
  Brain,
  Workflow,
  ShieldCheck,
  BarChart3,
  Layers,
  Globe,
  Zap,
  GitBranch,
} from 'lucide-react';
import { SectionHeading, GlassCard, staggerContainer, fadeUp } from './ui';

const features = [
  {
    icon: Brain,
    title: 'Autonomous AI Agents',
    desc: 'Deploy self-directed agents that reason, plan, and execute multi-step workflows without human intervention.',
    span: 'md:col-span-2 md:row-span-2',
    visual: 'agents',
  },
  {
    icon: Workflow,
    title: 'Visual Workflow Builder',
    desc: 'Drag, connect, and ship complex pipelines in minutes.',
    span: 'md:col-span-2',
    visual: 'workflow',
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise Security',
    desc: 'SOC 2, HIPAA, and GDPR compliant with end-to-end encryption.',
    span: '',
    visual: 'shield',
  },
  {
    icon: BarChart3,
    title: 'Real-time Analytics',
    desc: 'Live dashboards with predictive insights and anomaly detection.',
    span: '',
    visual: 'analytics',
  },
  {
    icon: GitBranch,
    title: 'Version Control',
    desc: 'Track every change to your agents, prompts, and datasets.',
    span: 'md:col-span-2',
    visual: 'version',
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-28 bg-ink-900">
      <div className="absolute inset-0 mesh-bg opacity-60" />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Features"
          title={<>Everything you need to <span className="gradient-text">build with AI</span></>}
          subtitle="A complete platform for designing, deploying, and scaling AI systems across your enterprise."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-4 md:auto-rows-[200px]"
        >
          {features.map((f) => (
            <motion.div key={f.title} variants={fadeUp} className={f.span}>
              <GlassCard className="group h-full overflow-hidden p-6">
                <div className="flex h-full flex-col">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 ring-1 ring-white/10 transition-all duration-500 group-hover:scale-110 group-hover:from-blue-500/30 group-hover:to-cyan-500/30">
                    <f.icon className="h-5 w-5 text-cyan-300" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-white">{f.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>

                  {/* Mini visuals */}
                  {f.visual === 'agents' && (
                    <div className="mt-auto pt-6 space-y-2">
                      {[80, 60, 90].map((w, i) => (
                        <motion.div
                          key={i}
                          initial={{ width: 0, opacity: 0 }}
                          whileInView={{ width: `${w}%`, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: i * 0.15 }}
                          className="h-2 rounded-full bg-gradient-to-r from-blue-500/40 to-cyan-400/60"
                        />
                      ))}
                      <div className="flex gap-2 pt-2">
                        {['Reasoning', 'Planning', 'Action', 'Review'].map((tag, i) => (
                          <motion.span
                            key={tag}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + i * 0.1 }}
                            className="rounded-full bg-white/5 px-2.5 py-1 text-[10px] text-slate-400 ring-1 ring-white/10"
                          >
                            {tag}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  )}
                  {f.visual === 'workflow' && (
                    <div className="mt-auto flex items-center gap-2 pt-6">
                      {['Input', 'Process', 'Output'].map((step, i) => (
                        <div key={step} className="flex items-center gap-2">
                          <div className="rounded-lg bg-white/5 px-3 py-1.5 text-[10px] text-slate-400 ring-1 ring-white/10">
                            {step}
                          </div>
                          {i < 2 && <Zap className="h-3 w-3 text-cyan-400" />}
                        </div>
                      ))}
                    </div>
                  )}
                  {f.visual === 'analytics' && (
                    <div className="mt-auto flex h-12 items-end gap-1 pt-6">
                      {[40, 70, 50, 90, 60].map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t bg-gradient-to-t from-violet-500/30 to-cyan-400/60"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </GlassCard>
            </motion.div>
          ))}

          {/* Extra bento tiles */}
          <motion.div variants={fadeUp}>
            <GlassCard className="group flex h-full flex-col justify-center p-6 text-center">
              <Layers className="mx-auto mb-3 h-8 w-8 text-violet-300 transition-transform group-hover:scale-110" />
              <h3 className="text-sm font-semibold text-white">500+ Integrations</h3>
              <p className="mt-1 text-xs text-slate-400">Connect your entire stack</p>
            </GlassCard>
          </motion.div>
          <motion.div variants={fadeUp}>
            <GlassCard className="group flex h-full flex-col justify-center p-6 text-center">
              <Globe className="mx-auto mb-3 h-8 w-8 text-blue-300 transition-transform group-hover:scale-110" />
              <h3 className="text-sm font-semibold text-white">Global Edge Network</h3>
              <p className="mt-1 text-xs text-slate-400">Sub-50ms latency worldwide</p>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
