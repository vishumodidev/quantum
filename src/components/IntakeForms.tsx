import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Building, User, Mail, DollarSign, ShieldCheck, FileText, CheckCircle } from 'lucide-react';
import { SectionHeading, GlassCard } from './ui';

export default function IntakeForms() {
  // Client Form State
  const [clientForm, setClientForm] = useState({
    orgName: '',
    contactName: '',
    email: '',
    volume: '100-500 welcome kits / month',
    need: 'Enterprise Onboarding & Gifting',
    message: '',
  });
  const [clientSuccess, setClientSuccess] = useState(false);
  const [clientSubmitting, setClientSubmitting] = useState(false);

  // Capital Form State
  const [capitalForm, setCapitalForm] = useState({
    investorName: '',
    firmName: '',
    email: '',
    range: '$50k - $250k',
    thesis: '',
    accredited: false,
  });
  const [capitalSuccess, setCapitalSuccess] = useState(false);
  const [capitalSubmitting, setCapitalSubmitting] = useState(false);

  const handleClientSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setClientSubmitting(true);
    setTimeout(() => {
      setClientSubmitting(false);
      setClientSuccess(true);
      // Reset form after some time or keep success state
    }, 1500);
  };

  const handleCapitalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCapitalSubmitting(true);
    setTimeout(() => {
      setCapitalSubmitting(false);
      setCapitalSuccess(true);
    }, 1500);
  };

  return (
    <section id="intake-portal" className="relative py-28 bg-ink-900 overflow-hidden">
      {/* Mesh and Aurora lights */}
      <div className="absolute inset-0 mesh-bg opacity-30" />
      <div className="absolute -top-40 left-1/3 h-[50vh] w-[50vh] rounded-full bg-aurora-cyan/15 blur-[120px] animate-aurora-1" />
      <div className="absolute -bottom-40 right-1/3 h-[50vh] w-[50vh] rounded-full bg-aurora-violet/15 blur-[120px] animate-aurora-2" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Intake Hub"
          title={<>Launch or <span className="gradient-text">Invest</span></>}
          subtitle="Ready to deploy physical brand distribution channels or participate in our systems-first expansion?"
        />

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Client Intake Form */}
          <div id="intake-client" className="scroll-mt-32">
            <GlassCard hover={false} className="p-6 md:p-8 flex flex-col h-full">
              <div className="mb-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 ring-1 ring-cyan-500/30 text-cyan-400 mb-4">
                  <Building className="h-5 w-5" />
                </div>
                <h3 className="text-2xl font-bold text-white">Client Intake Portal</h3>
                <p className="text-slate-400 text-sm mt-1">
                  Request access to launch a custom merchandise network or automated employee welcome kit portal.
                </p>
              </div>

              <AnimatePresence mode="wait">
                {clientSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex-1 flex flex-col items-center justify-center text-center p-8 glass-strong rounded-xl border border-cyan-500/20"
                  >
                    <CheckCircle className="h-16 w-16 text-cyan-400 mb-4 animate-pulse" />
                    <h4 className="text-xl font-bold text-white">Request Received</h4>
                    <p className="text-slate-300 text-sm mt-2 max-w-sm">
                      Our system routing agent is processing your client profile. A network solutions engineer will contact you in under 12 hours.
                    </p>
                    <button
                      onClick={() => setClientSuccess(false)}
                      className="mt-6 text-xs text-slate-400 hover:text-white transition-colors underline"
                    >
                      Submit another request
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    onSubmit={handleClientSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4 flex-1 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      {/* Organisation Name */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                          Organization Name
                        </label>
                        <div className="relative">
                          <Building className="absolute left-4 top-3.5 h-4.5 w-4.5 text-slate-500" />
                          <input
                            type="text"
                            required
                            value={clientForm.orgName}
                            onChange={(e) => setClientForm({ ...clientForm, orgName: e.target.value })}
                            placeholder="Acme Corp"
                            className="w-full rounded-xl glass pl-11 pr-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none focus:ring-2 focus:ring-cyan-500/40 transition-all"
                          />
                        </div>
                      </div>

                      {/* Contact Name */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                          Contact Name
                        </label>
                        <div className="relative">
                          <User className="absolute left-4 top-3.5 h-4.5 w-4.5 text-slate-500" />
                          <input
                            type="text"
                            required
                            value={clientForm.contactName}
                            onChange={(e) => setClientForm({ ...clientForm, contactName: e.target.value })}
                            placeholder="Sarah Jenkins"
                            className="w-full rounded-xl glass pl-11 pr-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none focus:ring-2 focus:ring-cyan-500/40 transition-all"
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                          Work Email
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-3.5 h-4.5 w-4.5 text-slate-500" />
                          <input
                            type="email"
                            required
                            value={clientForm.email}
                            onChange={(e) => setClientForm({ ...clientForm, email: e.target.value })}
                            placeholder="sjenkins@acme.com"
                            className="w-full rounded-xl glass pl-11 pr-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none focus:ring-2 focus:ring-cyan-500/40 transition-all"
                          />
                        </div>
                      </div>

                      {/* Expected Volume */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                          Expected Volume
                        </label>
                        <select
                          value={clientForm.volume}
                          onChange={(e) => setClientForm({ ...clientForm, volume: e.target.value })}
                          className="w-full rounded-xl glass px-4 py-3 text-sm text-slate-300 bg-ink-950/80 outline-none focus:ring-2 focus:ring-cyan-500/40 transition-all appearance-none cursor-pointer"
                        >
                          <option className="bg-ink-900">Custom welcome kits (&lt; 100/mo)</option>
                          <option className="bg-ink-900">100-500 welcome kits / month</option>
                          <option className="bg-ink-900">500-2,000 items / month</option>
                          <option className="bg-ink-900">Enterprise distribution (2,000+/mo)</option>
                        </select>
                      </div>

                      {/* Needs */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                          Primary Requirement
                        </label>
                        <select
                          value={clientForm.need}
                          onChange={(e) => setClientForm({ ...clientForm, need: e.target.value })}
                          className="w-full rounded-xl glass px-4 py-3 text-sm text-slate-300 bg-ink-950/80 outline-none focus:ring-2 focus:ring-cyan-500/40 transition-all appearance-none cursor-pointer"
                        >
                          <option className="bg-ink-900">Enterprise Onboarding & Gifting</option>
                          <option className="bg-ink-900">Scalable Turn-key Storefronts</option>
                          <option className="bg-ink-900">Supply Chain routing integration</option>
                          <option className="bg-ink-900">General Brand Merchandise Logistics</option>
                        </select>
                      </div>

                      {/* Additional Details */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                          Additional Details
                        </label>
                        <textarea
                          rows={3}
                          value={clientForm.message}
                          onChange={(e) => setClientForm({ ...clientForm, message: e.target.value })}
                          placeholder="Tell us about your distribution needs..."
                          className="w-full rounded-xl glass px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none focus:ring-2 focus:ring-cyan-500/40 transition-all resize-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={clientSubmitting}
                      className="mt-6 w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-500 text-white font-semibold py-3.5 px-4 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-all active:scale-[0.98] disabled:opacity-70 disabled:pointer-events-none"
                    >
                      {clientSubmitting ? 'Routing Request...' : 'Launch Your Network Portal'}
                      <Send className="h-4 w-4" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </GlassCard>
          </div>

          {/* Capital Intake Form */}
          <div id="intake-investor" className="scroll-mt-32">
            <GlassCard hover={false} className="p-6 md:p-8 flex flex-col h-full border border-violet-500/10">
              <div className="mb-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 ring-1 ring-violet-500/30 text-violet-400 mb-4">
                  <DollarSign className="h-5 w-5" />
                </div>
                <h3 className="text-2xl font-bold text-white">Investor Relations Portal</h3>
                <p className="text-slate-400 text-sm mt-1">
                  Submit credentials and investment thesis to access private placement memorandum and financial models.
                </p>
              </div>

              <AnimatePresence mode="wait">
                {capitalSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex-1 flex flex-col items-center justify-center text-center p-8 glass-strong rounded-xl border border-violet-500/20"
                  >
                    <ShieldCheck className="h-16 w-16 text-violet-400 mb-4 animate-pulse" />
                    <h4 className="text-xl font-bold text-white">Verification Pending</h4>
                    <p className="text-slate-300 text-sm mt-2 max-w-sm">
                      Thank you for your interest in Quantum Weave OS. Your accredited investor details have been routed to our legal counsel for verification. Access credentials will follow.
                    </p>
                    <button
                      onClick={() => setCapitalSuccess(false)}
                      className="mt-6 text-xs text-slate-400 hover:text-white transition-colors underline"
                    >
                      Submit another inquiry
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    onSubmit={handleCapitalSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4 flex-1 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      {/* Investor Name */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                          Investor / Individual Name
                        </label>
                        <div className="relative">
                          <User className="absolute left-4 top-3.5 h-4.5 w-4.5 text-slate-500" />
                          <input
                            type="text"
                            required
                            value={capitalForm.investorName}
                            onChange={(e) => setCapitalForm({ ...capitalForm, investorName: e.target.value })}
                            placeholder="David Miller"
                            className="w-full rounded-xl glass pl-11 pr-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none focus:ring-2 focus:ring-violet-500/40 transition-all"
                          />
                        </div>
                      </div>

                      {/* Firm Name */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                          Firm / Fund Name
                        </label>
                        <div className="relative">
                          <Building className="absolute left-4 top-3.5 h-4.5 w-4.5 text-slate-500" />
                          <input
                            type="text"
                            required
                            value={capitalForm.firmName}
                            onChange={(e) => setCapitalForm({ ...capitalForm, firmName: e.target.value })}
                            placeholder="Centennial Ventures"
                            className="w-full rounded-xl glass pl-11 pr-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none focus:ring-2 focus:ring-violet-500/40 transition-all"
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                          Corporate Email
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-3.5 h-4.5 w-4.5 text-slate-500" />
                          <input
                            type="email"
                            required
                            value={capitalForm.email}
                            onChange={(e) => setCapitalForm({ ...capitalForm, email: e.target.value })}
                            placeholder="david@centennial.vc"
                            className="w-full rounded-xl glass pl-11 pr-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none focus:ring-2 focus:ring-violet-500/40 transition-all"
                          />
                        </div>
                      </div>

                      {/* Investment Range */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                          Target Investment Range
                        </label>
                        <select
                          value={capitalForm.range}
                          onChange={(e) => setCapitalForm({ ...capitalForm, range: e.target.value })}
                          className="w-full rounded-xl glass px-4 py-3 text-sm text-slate-300 bg-ink-950/80 outline-none focus:ring-2 focus:ring-violet-500/40 transition-all appearance-none cursor-pointer"
                        >
                          <option className="bg-ink-900">&lt; $50,000</option>
                          <option className="bg-ink-900">$50k - $250k</option>
                          <option className="bg-ink-900">$250k - $1M</option>
                          <option className="bg-ink-900">$1M+</option>
                        </select>
                      </div>

                      {/* Thesis */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                          Investment Thesis / Focus Area
                        </label>
                        <div className="relative">
                          <FileText className="absolute left-4 top-3.5 h-4.5 w-4.5 text-slate-500" />
                          <input
                            type="text"
                            value={capitalForm.thesis}
                            onChange={(e) => setCapitalForm({ ...capitalForm, thesis: e.target.value })}
                            placeholder="e.g. B2B physical-software enablement, supply chain tech"
                            className="w-full rounded-xl glass pl-11 pr-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none focus:ring-2 focus:ring-violet-500/40 transition-all"
                          />
                        </div>
                      </div>

                      {/* Accredited Checkbox */}
                      <div className="flex items-start gap-3 pt-2">
                        <input
                          id="accredited-checkbox"
                          type="checkbox"
                          required
                          checked={capitalForm.accredited}
                          onChange={(e) => setCapitalForm({ ...capitalForm, accredited: e.target.checked })}
                          className="mt-1 h-4 w-4 rounded border-white/10 bg-white/5 text-violet-500 focus:ring-violet-500/40"
                        />
                        <label htmlFor="accredited-checkbox" className="text-xs text-slate-400 leading-normal select-none cursor-pointer">
                          I certify that I am an accredited investor as defined under Rule 501 of Regulation D.
                        </label>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={capitalSubmitting}
                      className="mt-6 w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 text-white font-semibold py-3.5 px-4 shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] transition-all active:scale-[0.98] disabled:opacity-70 disabled:pointer-events-none"
                    >
                      {capitalSubmitting ? 'Verifying Profile...' : 'Submit Capital Interest'}
                      <ShieldCheck className="h-4 w-4" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
