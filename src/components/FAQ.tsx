import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, HelpCircle } from 'lucide-react';
import { SectionHeading, GlassCard } from './ui';

const faqs = [
  {
    q: 'What is Quantum Weave OS?',
    a: 'Quantum Weave OS is an enterprise intelligence platform that lets you build, deploy, and scale AI agents and workflows. It unifies your data sources, models, and automation pipelines into a single observable system.',
  },
  {
    q: 'Do I need machine learning expertise?',
    a: 'No. Our visual workflow builder and pre-built agent templates let anyone on your team build production AI pipelines without writing code. For advanced users, we offer full SDK and API access.',
  },
  {
    q: 'How secure is my data?',
    a: 'We are SOC 2 Type II, HIPAA, and GDPR compliant. All data is encrypted in transit and at rest. Enterprise plans include SSO, SAML, role-based access control, and audit logging.',
  },
  {
    q: 'Can I use my own models?',
    a: 'Yes. Quantum Weave OS supports custom models via our model registry, plus integrations with OpenAI, Anthropic, open-source models on Hugging Face, and your own fine-tuned checkpoints.',
  },
  {
    q: 'What integrations are available?',
    a: 'We offer 500+ native integrations including Snowflake, Databricks, Salesforce, Slack, Notion, and more. You can also connect any service via REST, GraphQL, or webhooks.',
  },
  {
    q: 'How does pricing scale?',
    a: 'Start free with 1,000 API calls per month. Pro plans scale with usage, and Enterprise plans include custom infrastructure with dedicated resources and negotiated volume pricing.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-28 bg-ink-950 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute right-1/4 top-1/4 h-[35vh] w-[35vh] rounded-full bg-aurora-blue/10 blur-[120px] animate-aurora-3" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-6">
        <SectionHeading
          eyebrow="FAQ"
          title={<>Questions? <span className="gradient-text">We have answers</span></>}
          subtitle="Everything you need to know about building with Quantum Weave OS."
        />

        <div className="mt-14 space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <GlassCard hover={false} className="overflow-hidden">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className={`h-5 w-5 transition-colors ${open === i ? 'text-cyan-400' : 'text-slate-500'}`} />
                    <span className="text-base font-medium text-white">{faq.q}</span>
                  </div>
                  <motion.div animate={{ rotate: open === i ? 45 : 0 }} transition={{ duration: 0.3 }}>
                    <Plus className="h-5 w-5 text-slate-400" />
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-5 pb-5 pl-13 text-sm text-slate-400 leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
