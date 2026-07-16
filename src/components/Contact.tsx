import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, MessageSquare } from 'lucide-react';
import { SectionHeading, GlassCard, MagneticButton } from './ui';

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'hello@quantumweave.ai' },
  { icon: Phone, label: 'Phone', value: '+1 (415) 555-0192' },
  { icon: MapPin, label: 'Headquarters', value: 'San Francisco, CA' },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative py-28 bg-ink-950 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute left-1/3 top-1/4 h-[35vh] w-[35vh] rounded-full bg-aurora-violet/12 blur-[120px] animate-aurora-1" />
        <div className="absolute right-1/3 bottom-1/4 h-[35vh] w-[35vh] rounded-full bg-aurora-blue/12 blur-[120px] animate-aurora-3" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Contact"
          title={<>Let's build the <span className="gradient-text">future together</span></>}
          subtitle="Have a question or want to see Quantum Weave OS in action? Reach out — we respond within 24 hours."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-5">
          {/* Info cards */}
          <div className="space-y-4 lg:col-span-2">
            {contactInfo.map((c, i) => (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <GlassCard className="flex items-center gap-4 p-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 ring-1 ring-white/10">
                    <c.icon className="h-5 w-5 text-cyan-300" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">{c.label}</div>
                    <div className="text-sm font-medium text-white">{c.value}</div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <GlassCard hover={false} className="p-7 md:p-8">
              {sent ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 ring-1 ring-white/10">
                    <Send className="h-8 w-8 text-cyan-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Message sent!</h3>
                  <p className="mt-2 text-sm text-slate-400">We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm text-slate-400">Name</label>
                      <input
                        required
                        type="text"
                        className="w-full rounded-xl glass px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-cyan-500/40"
                        placeholder="Jane Doe"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm text-slate-400">Email</label>
                      <input
                        required
                        type="email"
                        className="w-full rounded-xl glass px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-cyan-500/40"
                        placeholder="jane@company.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm text-slate-400">Company</label>
                    <input
                      type="text"
                      className="w-full rounded-xl glass px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-cyan-500/40"
                      placeholder="Company name"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm text-slate-400">Message</label>
                    <textarea
                      required
                      rows={4}
                      className="w-full resize-none rounded-xl glass px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-cyan-500/40"
                      placeholder="Tell us about your use case..."
                    />
                  </div>
                  <MagneticButton type="submit" className="w-full justify-center text-sm">
                    <MessageSquare className="h-4 w-4" />
                    Send Message
                  </MagneticButton>
                </form>
              )}
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
