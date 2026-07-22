import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Shirt, Truck } from 'lucide-react';
import { SectionHeading, GlassCard } from './ui';

const solutions = [
  {
    icon: Users,
    title: 'Enterprise Onboarding & Gifting',
    desc: 'Eliminate the administrative friction of sourcing, storing, and shipping corporate assets. Quantum Weave deploys dedicated, turn-key portal configurations for human resource teams to instantly distribute custom employee welcome kits, internal milestone gifts, and executive rewards globally on demand.',
    color: 'from-blue-500 to-cyan-400',
    tag: 'Corporate & HR'
  },
  {
    icon: Shirt,
    title: 'Scalable Turn-key Storefronts',
    desc: 'Provide your teams, educational institutions, and organizations with premium custom apparel without inventory risk. Our platform rapidly deploys streamlined, static digital storefronts tailored for seamless group ordering, secure payment processing, and direct-to-destination fulfillment.',
    color: 'from-violet-500 to-indigo-400',
    tag: 'Teamwear & Retail'
  },
  {
    icon: Truck,
    title: 'Automated Routing & Production',
    desc: 'Our foundational system logic connects client demands directly with hyper-optimized manufacturing pipelines. By automating print-routing, layout validation, and tracking logistics, Quantum Weave shifts community commerce from human-managed tracking sheets to predictable digital infrastructure.',
    color: 'from-cyan-500 to-violet-400',
    tag: 'Supply Chain'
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
          eyebrow="Solutions Portfolio"
          title={<>Deploy Brand Assets <span className="gradient-text">Globally</span></>}
          subtitle="Automated merchandising, custom distribution networks, and production routing managed within a single workspace."
        />

        {/* Workflow visualization */}
        <div className="mt-20">
          {/* Desktop: horizontal flow */}
          <div className="hidden md:grid grid-cols-3 gap-8 relative">
            {/* Connecting line */}
            <div className="absolute top-12 left-[16.6%] right-[16.6%] h-px bg-gradient-to-r from-blue-500/40 via-violet-500/40 to-cyan-500/40">
              <motion.div
                className="absolute top-0 h-px bg-gradient-to-r from-cyan-400 to-violet-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                initial={{ width: '0%' }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: 'easeInOut' }}
              />
            </div>

            {solutions.map((sol, i) => (
              <motion.div
                key={sol.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                onMouseEnter={() => setActive(i)}
                className="relative flex flex-col items-center text-center px-4"
              >
                {/* Node */}
                <div
                  className={`relative flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br ${sol.color} transition-all duration-500 cursor-pointer ${
                    active === i ? 'scale-110 shadow-[0_0_40px_rgba(34,211,238,0.5)]' : 'opacity-80'
                  }`}
                >
                  <sol.icon className="h-10 w-10 text-white" />
                  {/* Pulse ring */}
                  {active === i && (
                    <motion.div
                      className="absolute inset-0 rounded-2xl border-2 border-white/40"
                      animate={{ scale: [1, 1.3], opacity: [0.6, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  )}
                </div>
                <span className="mt-4 text-xs font-semibold tracking-widest text-slate-500 uppercase">{sol.tag}</span>
                <h3 className="mt-2 text-lg font-bold text-white leading-tight">{sol.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed line-clamp-3">{sol.desc}</p>

                {/* Step indicator */}
                <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full glass text-xs text-cyan-300">
                  {i + 1}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Mobile: vertical list */}
          <div className="md:hidden space-y-6">
            {solutions.map((sol, i) => (
              <motion.div
                key={sol.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="flex gap-4"
              >
                <div className="flex flex-col items-center">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br ${sol.color}`}>
                    <sol.icon className="h-7 w-7 text-white" />
                  </div>
                  {i < solutions.length - 1 && <div className="mt-2 w-px flex-1 bg-gradient-to-b from-violet-500/40 to-transparent" />}
                </div>
                <div className="pb-4">
                  <span className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">{sol.tag}</span>
                  <h3 className="text-base font-bold text-white mt-0.5">{sol.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{sol.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Interactive detail card */}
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
                <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${solutions[active].color}`}>
                  {(() => {
                    const Icon = solutions[active].icon;
                    return <Icon className="h-7 w-7 text-white" />;
                  })()}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">{solutions[active].title}</h4>
                  <p className="text-sm text-slate-400 mt-1 leading-relaxed">{solutions[active].desc}</p>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                {solutions.map((_, i) => (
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
