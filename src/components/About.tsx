import { motion } from 'framer-motion';
import { Target, Eye, Heart, Layers } from 'lucide-react';
import { SectionHeading, GlassCard, staggerContainer, fadeUp } from './ui';

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    desc: 'To make enterprise AI accessible, safe, and transformative for every organization on Earth — regardless of size or technical expertise.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    desc: 'A world where every workflow is intelligent, every decision is data-driven, and every team is augmented by autonomous AI agents.',
  },
  {
    icon: Heart,
    title: 'Our Values',
    desc: 'We build with trust, transparency, and relentless craft. Security and compliance are not features — they are foundations.',
  },
  {
    icon: Layers,
    title: 'Our Approach',
    desc: 'We combine cutting-edge research with pragmatic engineering, shipping products that work in production from day one.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 bg-ink-900 overflow-hidden">
      <div className="absolute inset-0 mesh-bg opacity-40" />
      <div className="absolute right-1/3 top-0 h-[35vh] w-[35vh] rounded-full bg-aurora-cyan/12 blur-[120px] animate-aurora-2" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="About"
          title={<>The team behind <span className="gradient-text">Quantum Weave OS</span></>}
          subtitle="We are engineers, researchers, and builders on a mission to redefine how enterprises harness AI."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {values.map((v) => (
            <motion.div key={v.title} variants={fadeUp}>
              <GlassCard className="group h-full p-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 ring-1 ring-white/10 transition-all duration-500 group-hover:scale-110">
                    <v.icon className="h-6 w-6 text-cyan-300" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-semibold text-white">{v.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Team stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12"
        >
          <GlassCard hover={false} className="grid grid-cols-2 gap-6 p-8 md:grid-cols-4">
            {[
              { label: 'Team members', value: '180+' },
              { label: 'PhDs on staff', value: '32' },
              { label: 'Offices worldwide', value: '6' },
              { label: 'Years of R&D', value: '5' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-bold gradient-text">{s.value}</div>
                <div className="mt-1 text-sm text-slate-400">{s.label}</div>
              </div>
            ))}
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
