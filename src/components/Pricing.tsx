import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { SectionHeading, MagneticButton } from './ui';

const plans = [
  {
    name: 'Starter',
    price: { monthly: 0, yearly: 0 },
    desc: 'For individuals exploring AI automation.',
    features: ['1 workspace', '5 AI agents', '1,000 API calls/mo', 'Community support', 'Basic analytics'],
    popular: false,
  },
  {
    name: 'Pro',
    price: { monthly: 49, yearly: 39 },
    desc: 'For growing teams scaling AI workflows.',
    features: ['10 workspaces', 'Unlimited agents', '100K API calls/mo', 'Priority support', 'Advanced analytics', 'Custom integrations', 'Version control'],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: { monthly: null, yearly: null },
    desc: 'For organizations with custom needs.',
    features: ['Unlimited everything', 'Dedicated infrastructure', 'SSO & SAML', '24/7 phone support', 'Custom SLAs', 'On-prem deployment', 'White-glove onboarding'],
    popular: false,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" className="relative py-28 bg-ink-900 overflow-hidden">
      <div className="absolute inset-0 mesh-bg opacity-50" />
      <div className="absolute left-1/2 top-1/3 h-[40vh] w-[50vh] -translate-x-1/2 rounded-full bg-aurora-violet/12 blur-[120px] animate-aurora-1" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Pricing"
          title={<>Simple, <span className="gradient-text">transparent pricing</span></>}
          subtitle="Start free. Scale as you grow. No hidden fees, ever."
        />

        {/* Toggle */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <span className={`text-sm ${!yearly ? 'text-white' : 'text-slate-500'}`}>Monthly</span>
          <button
            onClick={() => setYearly((v) => !v)}
            className="relative h-7 w-14 rounded-full glass-strong p-1"
          >
            <motion.div
              className="h-5 w-5 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.5)]"
              animate={{ x: yearly ? 28 : 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            />
          </button>
          <span className={`text-sm ${yearly ? 'text-white' : 'text-slate-500'}`}>
            Yearly <span className="text-cyan-400">save 20%</span>
          </span>
        </div>

        {/* Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`relative ${plan.popular ? 'md:-mt-4 md:mb-4' : ''}`}
            >
              <div
                className={`relative h-full overflow-hidden rounded-2xl p-7 ${
                  plan.popular
                    ? 'glass-strong glow-border shadow-[0_0_50px_rgba(139,92,246,0.2)]'
                    : 'glass glow-border-hover'
                }`}
              >
                {plan.popular && (
                  <>
                    <div className="absolute -top-px left-1/2 -translate-x-1/2 rounded-b-xl bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-500 px-4 py-1 text-xs font-semibold text-white">
                      Most Popular
                    </div>
                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-aurora-violet/20 blur-[50px]" />
                  </>
                )}

                <div className="relative">
                  <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                  <p className="mt-1.5 text-sm text-slate-400">{plan.desc}</p>

                  <div className="mt-6 flex items-end gap-1">
                    {plan.price.monthly === null ? (
                      <span className="text-4xl font-bold text-white">Custom</span>
                    ) : (
                      <>
                        <span className="text-4xl font-bold text-white">
                          ${yearly ? plan.price.yearly : plan.price.monthly}
                        </span>
                        <span className="mb-1 text-sm text-slate-500">/mo</span>
                      </>
                    )}
                  </div>

                  <div className="mt-6">
                    <MagneticButton
                      variant={plan.popular ? 'primary' : 'ghost'}
                      className="w-full justify-center text-sm"
                    >
                      {plan.price.monthly === null ? 'Contact Sales' : plan.price.monthly === 0 ? 'Start Free' : 'Start Trial'}
                    </MagneticButton>
                  </div>

                  <div className="mt-7 space-y-3">
                    {plan.features.map((f) => (
                      <div key={f} className="flex items-center gap-3">
                        <div className={`flex h-5 w-5 items-center justify-center rounded-full ${
                          plan.popular ? 'bg-gradient-to-br from-blue-500 to-violet-500' : 'bg-white/10'
                        }`}>
                          <Check className="h-3 w-3 text-white" />
                        </div>
                        <span className="text-sm text-slate-300">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
