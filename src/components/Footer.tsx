import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Sparkles, Twitter, Github, Linkedin, Youtube } from 'lucide-react';
import { AuroraBackground, Particles, MagneticButton, GlassCard } from './ui';

/* ---------- Newsletter ---------- */
export function Newsletter() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <section className="relative py-24 bg-ink-950 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-4xl px-6">
        <GlassCard hover={false} className="relative overflow-hidden p-10 md:p-14 text-center">
          {/* Floating background shapes */}
          <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-aurora-blue/20 blur-[60px] animate-float-slow" />
          <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-aurora-violet/20 blur-[60px] animate-float-mid" />
          <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-aurora-cyan/10 blur-[50px] animate-float-fast" />

          <div className="relative">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 ring-1 ring-white/10">
              <Mail className="h-7 w-7 text-cyan-300" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold gradient-text-soft">
              Stay ahead of the AI curve
            </h2>
            <p className="mx-auto mt-4 max-w-md text-slate-400">
              Get the latest insights, product updates, and AI strategy guides delivered to your inbox weekly.
            </p>

            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mx-auto mt-8 max-w-md rounded-xl glass-strong px-6 py-4 text-cyan-300"
              >
                Thanks for subscribing! Check your inbox to confirm.
              </motion.div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="flex-1 rounded-full glass px-5 py-3.5 text-sm text-white placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-cyan-500/40"
                />
                <MagneticButton type="submit" className="shrink-0 text-sm">
                  Subscribe
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
              </form>
            )}
            <p className="mt-4 text-xs text-slate-500">No spam. Unsubscribe anytime.</p>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}

/* ---------- CTA ---------- */
export function CTA() {
  return (
    <section className="relative py-32 bg-ink-950 overflow-hidden">
      <AuroraBackground />
      <Particles count={25} />
      <div className="absolute inset-0 bg-grid mask-fade-b opacity-30" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm text-slate-300"
        >
          <Sparkles className="h-4 w-4 text-violet-400" />
          Start your AI transformation today
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-5xl md:text-7xl font-bold leading-tight tracking-tight"
        >
          <span className="gradient-text-soft">Ready to build the</span>
          <br />
          <span className="gradient-text text-shadow-glow">future with AI?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto mt-6 max-w-xl text-lg text-slate-400"
        >
          Join thousands of enterprises transforming their operations with Quantum Weave OS.
          Your first 14 days are on us.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <MagneticButton className="group text-base">
            Start building free
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </MagneticButton>
          <MagneticButton variant="ghost" className="text-base">
            Talk to sales
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
const footerLinks = {
  Product: ['Features', 'Solutions', 'Dashboard', 'Pricing', 'Integrations', 'Changelog'],
  Company: ['About', 'Blog', 'Careers', 'Press', 'Partners', 'Contact'],
  Resources: ['Documentation', 'API Reference', 'Tutorials', 'Community', 'Status', 'Security'],
  Legal: ['Privacy', 'Terms', 'Cookies', 'DPA', 'SLA', 'Compliance'],
};

const socials = [
  { icon: Twitter, href: '#' },
  { icon: Github, href: '#' },
  { icon: Linkedin, href: '#' },
  { icon: Youtube, href: '#' },
];

export function Footer() {
  return (
    <footer className="relative bg-ink-950 pt-20 overflow-hidden">
      {/* Gradient divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-6">
          {/* Brand */}
          <div className="col-span-2 md:col-span-2">
            <a href="#" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-violet-500 to-cyan-500 shadow-[0_0_20px_rgba(139,92,246,0.5)]">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">Quantum Weave OS</span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-slate-400 leading-relaxed">
              The enterprise intelligence platform for building, deploying, and scaling AI systems.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s, i) => (
                <motion.a
                  key={i}
                  href={s.href}
                  whileHover={{ y: -3 }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl glass transition-colors hover:bg-white/[0.08]"
                >
                  <s.icon className="h-4 w-4 text-slate-400 hover:text-white transition-colors" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="mb-4 text-sm font-semibold text-white">{heading}</h4>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-slate-400 hover:text-cyan-300 transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 py-8 md:flex-row">
          <p className="text-sm text-slate-500">© 2026 Quantum Weave OS, Inc. All rights reserved.</p>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
            All systems operational
          </div>
        </div>
      </div>

      {/* Bottom glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-40 w-2/3 -translate-x-1/2 rounded-full bg-aurora-violet/10 blur-[80px]" />
    </footer>
  );
}
