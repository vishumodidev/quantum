import { motion } from 'framer-motion';
import { Bot, Cloud, Lock, Gauge, Network, FileSearch } from 'lucide-react';
import { SectionHeading, GlassCard, staggerContainer, fadeUp } from './ui';

const services = [
  {
    icon: Bot,
    title: 'AI Agent Development',
    desc: 'Design, train, and deploy custom AI agents tailored to your business logic and workflows.',
    tags: ['Custom Models', 'Fine-tuning', 'RAG'],
  },
  {
    icon: Cloud,
    title: 'Cloud Infrastructure',
    desc: 'Managed infrastructure with auto-scaling, load balancing, and global edge deployment.',
    tags: ['Auto-scale', 'Edge', 'Kubernetes'],
  },
  {
    icon: Lock,
    title: 'Security & Compliance',
    desc: 'Enterprise-grade security with role-based access, audit logs, and policy enforcement.',
    tags: ['SOC 2', 'HIPAA', 'GDPR'],
  },
  {
    icon: Gauge,
    title: 'Performance Monitoring',
    desc: 'Real-time observability across every agent, model, and pipeline with alerting.',
    tags: ['Metrics', 'Tracing', 'Alerts'],
  },
  {
    icon: Network,
    title: 'API & Integrations',
    desc: 'REST, GraphQL, and webhook APIs. Connect 500+ tools and services natively.',
    tags: ['REST', 'GraphQL', 'Webhooks'],
  },
  {
    icon: FileSearch,
    title: 'Data Intelligence',
    desc: 'Transform raw data into actionable insights with AI-powered analytics and reporting.',
    tags: ['ETL', 'Analytics', 'Reports'],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-28 bg-ink-900">
      <div className="absolute inset-0 mesh-bg opacity-50" />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Services"
          title={<>Premium services for <span className="gradient-text">every scale</span></>}
          subtitle="From agent development to enterprise compliance — we handle the full AI lifecycle."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((s) => (
            <motion.div key={s.title} variants={fadeUp}>
              <GlassCard className="group h-full p-7">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 ring-1 ring-white/10 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
                  <s.icon className="h-6 w-6 text-cyan-300" />
                </div>
                <h3 className="mb-3 text-lg font-semibold text-white">{s.title}</h3>
                <p className="mb-4 text-sm text-slate-400 leading-relaxed">{s.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-400 ring-1 ring-white/10">
                      {t}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
