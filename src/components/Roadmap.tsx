import { motion } from 'framer-motion';
import { Layout, Cpu, Compass } from 'lucide-react';
import { SectionHeading, GlassCard } from './ui';

const phases = [
  {
    phase: 'Phase 1 (Current)',
    icon: Layout,
    title: 'Static Front-end Portal',
    desc: 'Static front-end portal capturing enterprise client acquisition and qualified investment interest.',
    color: 'from-blue-500 via-indigo-500 to-cyan-400',
    shadow: 'rgba(59,130,246,0.3)',
  },
  {
    phase: 'Phase 2 & 3',
    icon: Compass,
    title: 'CMS & Dynamic Core Integrations',
    desc: 'Content Management Systems (CMS) and Dynamic Core integrations to let clients self-manage storefront layouts.',
    color: 'from-indigo-500 via-violet-500 to-pink-500',
    shadow: 'rgba(139,92,246,0.3)',
  },
  {
    phase: 'Phase 4 & 5',
    icon: Cpu,
    title: 'Native CRM & AI Routing',
    desc: 'Native CRM pipelines and internal AI routing modules to automate shipping operations, client workflows, and fulfillment routing.',
    color: 'from-pink-500 via-rose-500 to-amber-400',
    shadow: 'rgba(244,63,94,0.3)',
  },
];

export default function Roadmap() {
  return (
    <section id="approach" className="relative py-28 bg-ink-950 overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute inset-0">
        <div className="absolute left-1/4 top-1/4 h-[35vh] w-[35vh] rounded-full bg-aurora-violet/10 blur-[120px] animate-aurora-2" />
        <div className="absolute right-1/4 bottom-1/4 h-[35vh] w-[35vh] rounded-full bg-aurora-blue/10 blur-[120px] animate-aurora-3" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow="Our Approach"
          title={<>Systems-First <span className="gradient-text">Expansion Roadmap</span></>}
          subtitle="Businesses don't need more tools. They need better systems."
        />

        {/* Capital Discipline Pitch */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 text-center max-w-3xl mx-auto"
        >
          <p className="text-slate-300 text-base md:text-lg leading-relaxed font-light">
            We are building a massive, scalable digital ecosystem, but we maintain{' '}
            <span className="font-semibold text-cyan-400">absolute capital discipline</span>. Phase 1
            locks down high-margin physical commerce transactions within the enterprise gifting and
            teamwear space. Each subsequent deployment phase systematically introduces software
            components—converting transactional customers into lifetime SaaS enterprise accounts.
          </p>
        </motion.div>

        {/* Roadmap Steps */}
        <div className="relative mt-24">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/40 via-violet-500/40 to-transparent md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-16">
            {phases.map((p, i) => (
              <motion.div
                key={p.phase}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                className={`relative flex items-start gap-6 md:gap-0 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Connector Node */}
                <div className="absolute left-6 z-10 -translate-x-1/2 md:left-1/2">
                  <div
                    className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-violet-500 to-cyan-500"
                    style={{ boxShadow: `0 0 25px ${p.shadow}` }}
                  >
                    <p.icon className="h-6 w-6 text-white" />
                    <motion.div
                      className="absolute inset-0 rounded-xl border-2 border-white/30"
                      animate={{ scale: [1, 1.4], opacity: [0.5, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                    />
                  </div>
                </div>

                {/* Content Card */}
                <div className={`ml-16 flex-1 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                  <GlassCard className="p-6 md:p-8">
                    <span className={`text-xs font-bold uppercase tracking-widest bg-gradient-to-r ${p.color} bg-clip-text text-transparent`}>
                      {p.phase}
                    </span>
                    <h3 className="mt-2 text-xl font-bold text-white tracking-tight">{p.title}</h3>
                    <p className="mt-3 text-sm text-slate-400 leading-relaxed">{p.desc}</p>
                  </GlassCard>
                </div>

                {/* Spacer for alternate layout */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
