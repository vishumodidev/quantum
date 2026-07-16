import { Star, Quote } from 'lucide-react';
import { SectionHeading, GlassCard } from './ui';

const testimonials = [
  { name: 'Sarah Chen', role: 'CTO, FinFlow', text: 'Quantum Weave OS cut our deployment time from weeks to hours. The autonomous agents handle what used to require a team of five.', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop' },
  { name: 'Marcus Reid', role: 'VP Engineering, DataSync', text: 'The workflow builder is incredibly intuitive. Our analysts now build production AI pipelines without writing a single line of code.', avatar: 'https://images.pexels.com/photos/220457/pexels-photo-220457.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop' },
  { name: 'Elena Voss', role: 'Head of AI, CloudPeak', text: 'We process 8 million API calls daily with sub-50ms latency. Quantum Weave OS scales effortlessly alongside our growth.', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop' },
  { name: 'James Park', role: 'CIO, Meridian Health', text: 'The compliance and security features gave our board full confidence. HIPAA and SOC 2 out of the box was a game changer.', avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop' },
  { name: 'Priya Nair', role: 'Director of Ops, LogiChain', text: 'Route optimization agents saved us 34% in fuel costs in the first quarter alone. The ROI was immediate and undeniable.', avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop' },
  { name: 'David Holt', role: 'Founder, RetailAI', text: 'The real-time analytics dashboard gives us insights we never had before. It feels like having a data science team on demand.', avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop' },
];

export default function Testimonials() {
  const row1 = testimonials.slice(0, 3);
  const row2 = testimonials.slice(3);

  return (
    <section className="relative py-28 bg-ink-950 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute left-1/3 top-0 h-[35vh] w-[35vh] rounded-full bg-aurora-blue/12 blur-[120px] animate-aurora-2" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Testimonials"
          title={<>Loved by <span className="gradient-text">teams worldwide</span></>}
          subtitle="Join thousands of enterprises transforming their operations with Quantum Weave OS."
        />
      </div>

      {/* Auto-scrolling rows */}
      <div className="relative mt-16 space-y-5">
        <div className="flex mask-fade-x overflow-hidden">
          <div className="flex gap-5 animate-scroll-x shrink-0 pr-5">
            {[...row1, ...row1].map((t, i) => (
              <TestimonialCard key={i} t={t} />
            ))}
          </div>
        </div>
        <div className="flex mask-fade-x overflow-hidden">
          <div className="flex gap-5 animate-scroll-x-rev shrink-0 pr-5">
            {[...row2, ...row2].map((t, i) => (
              <TestimonialCard key={i} t={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ t }: { t: (typeof testimonials)[0] }) {
  return (
    <GlassCard hover={false} className="w-[340px] shrink-0 p-6">
      <Quote className="mb-4 h-7 w-7 text-violet-400/40" />
      <div className="mb-4 flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-cyan-400 text-cyan-400" />
        ))}
      </div>
      <p className="mb-5 text-sm text-slate-300 leading-relaxed">{t.text}</p>
      <div className="flex items-center gap-3">
        <img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full object-cover ring-2 ring-white/10" loading="lazy" />
        <div>
          <div className="text-sm font-semibold text-white">{t.name}</div>
          <div className="text-xs text-slate-400">{t.role}</div>
        </div>
      </div>
    </GlassCard>
  );
}
