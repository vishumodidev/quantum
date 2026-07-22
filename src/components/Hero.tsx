import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Activity, CheckCircle2, Shirt, Truck, Package } from 'lucide-react';
import { AuroraBackground, Particles, MagneticButton, GlassCard, MouseGlow } from './ui';

export default function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden bg-ink-950 pt-32 pb-20">
      <AuroraBackground />
      <Particles count={35} />
      <MouseGlow />
      <div className="absolute inset-0 bg-grid mask-fade-b opacity-40" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mb-8 flex w-fit items-center gap-2 rounded-full glass px-4 py-2 text-sm text-slate-300"
        >
          <span className="flex h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)] animate-pulse" />
          Quantum Weave OS — Phase 1 Production Live
        </motion.div>

        {/* Heading */}
        <div className="mx-auto max-w-5xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight"
          >
            <span className="gradient-text-soft">The Automated Community</span>
            <br />
            <span className="gradient-text text-shadow-glow">Commerce Platform</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mx-auto mt-7 max-w-3xl text-lg md:text-xl text-slate-400 leading-relaxed font-light"
          >
            Launch custom merchandise networks, employee onboarding welcome kits, and premium teamwear
            without operational friction. Quantum Weave OS completely automates your physical brand
            distribution, production routing, and logistics from a single, unified framework.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <MagneticButton className="group text-base" onClick={() => scrollToSection('intake-client')}>
              Launch Your Network Portal
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>
            <MagneticButton variant="ghost" className="group text-base" onClick={() => scrollToSection('intake-investor')}>
              Review Investor Relations
            </MagneticButton>
          </motion.div>

          {/* Trust line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-8 flex items-center justify-center gap-2 text-sm text-slate-500"
          >
            <CheckCircle2 className="h-4 w-4 text-cyan-400" />
            Secure Infrastructure · Automated Routing · Dynamic Logistics
          </motion.div>
        </div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 60, rotateX: 15 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1, delay: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-16 max-w-5xl"
          style={{ perspective: 1000 }}
        >
          {/* Glow behind dashboard */}
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-r from-blue-500/20 via-violet-500/20 to-cyan-500/20 blur-3xl" />

          <GlassCard hover={false} className="relative overflow-hidden rounded-[1.5rem] p-1">
            <div className="rounded-[1.3rem] bg-ink-900/90 p-5 md:p-6">
              {/* Window bar */}
              <div className="mb-5 flex items-center justify-between">
                <div className="flex gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-400/60" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400/60" />
                  <div className="h-3 w-3 rounded-full bg-green-400/60" />
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Package className="h-3.5 w-3.5" />
                  quantumweave.ai/network-portal
                </div>
                <div className="flex items-center gap-1.5 text-xs text-cyan-400">
                  <Activity className="h-3.5 w-3.5" />
                  Operational
                </div>
              </div>

              {/* Dashboard grid */}
              <div className="grid grid-cols-12 gap-3 md:gap-4">
                {/* Stat cards */}
                <div className="col-span-12 grid grid-cols-3 gap-3 md:gap-4">
                  {[
                    { icon: TrendingUp, label: 'Gross Margin', value: '42.4%', change: '+4.2% QoQ', color: 'text-cyan-400' },
                    { icon: Package, label: 'Active Portals', value: '128', change: '+24 new', color: 'text-violet-400' },
                    { icon: Truck, label: 'Items Dispatched', value: '48,290', change: '100% SLA', color: 'text-blue-400' },
                  ].map((s, i) => (
                    <motion.div
                      key={s.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 1.2 + i * 0.1 }}
                      className="glass rounded-xl p-3 md:p-4"
                    >
                      <div className="flex items-center justify-between">
                        <s.icon className={`h-4 w-4 ${s.color}`} />
                        <span className="text-[10px] text-slate-500 font-semibold">{s.change}</span>
                      </div>
                      <div className="mt-2 text-xl md:text-2xl font-bold text-white">{s.value}</div>
                      <div className="text-[11px] text-slate-500">{s.label}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Chart area */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.5 }}
                  className="col-span-12 md:col-span-8 glass rounded-xl p-4"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs text-slate-400 font-semibold">Fulfillment Dispatch Volume</span>
                    <span className="text-xs text-cyan-400">Live Feed</span>
                  </div>
                  <div className="flex h-32 items-end gap-1.5 md:h-40">
                    {[30, 45, 60, 50, 75, 90, 80, 110, 95, 120, 105, 140, 125, 150].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${(h / 150) * 100}%` }}
                        transition={{ duration: 0.8, delay: 1.6 + i * 0.05, ease: 'easeOut' }}
                        className="flex-1 rounded-t bg-gradient-to-t from-blue-500/40 via-violet-500/60 to-cyan-400/80"
                      />
                    ))}
                  </div>
                </motion.div>

                {/* Side panel */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 1.7 }}
                  className="col-span-12 md:col-span-4 glass rounded-xl p-4"
                >
                  <div className="mb-3 text-xs text-slate-400 font-semibold">Active Supply Pipelines</div>
                  <div className="space-y-2.5">
                    {[
                      { name: 'Layout Verification', status: 'Success', color: 'bg-cyan-400' },
                      { name: 'Fulfillment Routing', status: 'Optimizing', color: 'bg-blue-400' },
                      { name: 'Production Batching', status: 'Active', color: 'bg-violet-400' },
                    ].map((a) => (
                      <div key={a.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className={`h-2 w-2 rounded-full ${a.color} ${a.status === 'Optimizing' ? 'animate-pulse' : ''}`} />
                          <span className="text-xs text-slate-300">{a.name}</span>
                        </div>
                        <span className="text-[10px] text-slate-500 font-medium">{a.status}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </GlassCard>

          {/* Floating glass cards around dashboard */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1.8 }}
            className="absolute -left-4 top-1/4 hidden lg:block animate-float-slow"
          >
            <GlassCard className="flex items-center gap-2.5 px-4 py-3">
              <Shirt className="h-5 w-5 text-violet-400" />
              <div>
                <div className="text-xs font-semibold text-white">Custom Apparel</div>
                <div className="text-[10px] text-slate-400">On-demand routing</div>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 2 }}
            className="absolute -right-4 top-2/3 hidden lg:block animate-float-mid"
          >
            <GlassCard className="flex items-center gap-2.5 px-4 py-3">
              <Truck className="h-5 w-5 text-cyan-400" />
              <div>
                <div className="text-xs font-semibold text-white">Global Shipping</div>
                <div className="text-[10px] text-slate-400">Zero inventory risk</div>
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
