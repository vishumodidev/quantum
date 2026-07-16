import { motion } from 'framer-motion';
import { ArrowUpRight, Clock } from 'lucide-react';
import { SectionHeading, GlassCard } from './ui';

const posts = [
  {
    title: 'The Rise of Autonomous AI Agents in Enterprise',
    excerpt: 'How self-directed agents are replacing traditional automation and what it means for your team.',
    category: 'AI Strategy',
    date: 'Jul 8, 2026',
    readTime: '8 min',
    image: 'https://images.pexels.com/photos/8849295/pexels-photo-8849295.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
    featured: true,
  },
  {
    title: 'Building Resilient AI Pipelines at Scale',
    excerpt: 'A deep dive into fault-tolerant architecture for mission-critical AI workflows.',
    category: 'Engineering',
    date: 'Jul 3, 2026',
    readTime: '12 min',
    image: 'https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
  },
  {
    title: 'Why RAG Beats Fine-tuning for Most Use Cases',
    excerpt: 'Retrieval-augmented generation delivers better results at lower cost. Here is why.',
    category: 'ML',
    date: 'Jun 28, 2026',
    readTime: '6 min',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
  },
  {
    title: 'The Enterprise Guide to AI Governance',
    excerpt: 'Frameworks for responsible AI deployment, compliance, and risk management.',
    category: 'Security',
    date: 'Jun 22, 2026',
    readTime: '10 min',
    image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
  },
];

export default function Blog() {
  const [featured, ...rest] = posts;

  return (
    <section id="blog" className="relative py-28 bg-ink-900 overflow-hidden">
      <div className="absolute inset-0 mesh-bg opacity-40" />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Blog"
          title={<>Insights from the <span className="gradient-text">frontier of AI</span></>}
          subtitle="Engineering deep dives, strategy guides, and product updates from the Quantum Weave OS team."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Featured post */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard hover={false} className="group h-full overflow-hidden">
              <div className="relative h-64 overflow-hidden rounded-t-2xl">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-blue-500/20 px-3 py-1 text-xs font-medium text-blue-300 ring-1 ring-blue-500/30 backdrop-blur-sm">
                  {featured.category}
                </span>
              </div>
              <div className="p-6">
                <div className="mb-3 flex items-center gap-3 text-xs text-slate-500">
                  <span>{featured.date}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {featured.readTime}</span>
                </div>
                <h3 className="mb-3 text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {featured.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">{featured.excerpt}</p>
                <div className="mt-4 flex items-center gap-1.5 text-sm text-cyan-400">
                  Read article <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Side posts */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {rest.map((post, i) => (
              <motion.div
                key={post.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <GlassCard className="group flex h-full flex-col overflow-hidden">
                  <div className="relative h-36 overflow-hidden rounded-t-2xl">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 to-transparent" />
                    <span className="absolute left-3 top-3 rounded-full bg-violet-500/20 px-2.5 py-1 text-[10px] font-medium text-violet-300 ring-1 ring-violet-500/30 backdrop-blur-sm">
                      {post.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-2 flex items-center gap-2 text-[10px] text-slate-500">
                      <span>{post.date}</span>
                      <span>·</span>
                      <span className="flex items-center gap-0.5"><Clock className="h-2.5 w-2.5" /> {post.readTime}</span>
                    </div>
                    <h3 className="mb-2 text-base font-semibold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{post.excerpt}</p>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
