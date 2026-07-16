import { motion } from 'framer-motion';
import {
  TrendingUp,
  Activity,
  Cpu,
  Globe,
  Zap,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { SectionHeading, GlassCard, AnimatedCounter } from './ui';

const stats = [
  { icon: TrendingUp, label: 'Total Revenue', value: 2.4, prefix: '$', suffix: 'M', change: '+18%', up: true, color: 'text-cyan-400' },
  { icon: Cpu, label: 'Active Agents', value: 1284, suffix: '', change: '+342', up: true, color: 'text-violet-400' },
  { icon: Activity, label: 'API Calls', value: 8.9, suffix: 'M', change: '+24%', up: true, color: 'text-blue-400' },
  { icon: AlertCircle, label: 'Anomalies', value: 3, suffix: '', change: '-12', up: false, color: 'text-amber-400' },
];

const regions = [
  { name: 'North America', pct: 92, color: 'from-blue-500 to-cyan-400' },
  { name: 'Europe', pct: 78, color: 'from-violet-500 to-blue-400' },
  { name: 'Asia Pacific', pct: 65, color: 'from-cyan-500 to-violet-400' },
  { name: 'South America', pct: 34, color: 'from-violet-500 to-pink-400' },
];

const activity = [
  { label: 'Agent deployed: DataPipeline-v2', time: '2m ago', type: 'deploy' },
  { label: 'Anomaly detected in EU region', time: '8m ago', type: 'alert' },
  { label: 'Model fine-tune completed', time: '15m ago', type: 'success' },
  { label: 'New integration: Snowflake', time: '32m ago', type: 'deploy' },
  { label: 'Workflow optimized: ReportGen', time: '1h ago', type: 'success' },
];

export default function Dashboard() {
  return (
    <section id="dashboard" className="relative py-28 bg-ink-900 overflow-hidden">
      <div className="absolute inset-0 mesh-bg opacity-50" />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Dashboard"
          title={<>Your enterprise <span className="gradient-text">command center</span></>}
          subtitle="Monitor every agent, model, and workflow from a single unified dashboard."
        />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="mt-16"
        >
          <GlassCard hover={false} className="relative overflow-hidden p-6 md:p-8">
            {/* Ambient glow */}
            <div className="absolute -top-20 right-0 h-60 w-60 rounded-full bg-aurora-blue/15 blur-[80px]" />
            <div className="absolute -bottom-20 left-0 h-60 w-60 rounded-full bg-aurora-violet/15 blur-[80px]" />

            <div className="relative">
              {/* Top stats */}
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {stats.map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="glass rounded-xl p-4"
                  >
                    <div className="flex items-center justify-between">
                      <s.icon className={`h-5 w-5 ${s.color}`} />
                      <span className={`flex items-center gap-0.5 text-xs ${s.up ? 'text-cyan-400' : 'text-amber-400'}`}>
                        {s.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                        {s.change}
                      </span>
                    </div>
                    <div className="mt-3 text-2xl font-bold text-white">
                      <AnimatedCounter value={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.prefix ? 1 : 0} />
                    </div>
                    <div className="mt-1 text-xs text-slate-400">{s.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Main grid */}
              <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
                {/* Chart */}
                <div className="lg:col-span-2 glass rounded-xl p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-white">Inference Volume</h4>
                      <p className="text-xs text-slate-500">Last 14 days</p>
                    </div>
                    <div className="flex gap-2">
                      <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs text-cyan-400 ring-1 ring-cyan-500/20">Live</span>
                      <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-400">14d</span>
                    </div>
                  </div>
                  {/* Area chart */}
                  <div className="relative h-48">
                    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 400 200">
                      <defs>
                        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.4" />
                          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#3b82f6" />
                          <stop offset="50%" stopColor="#22d3ee" />
                          <stop offset="100%" stopColor="#8b5cf6" />
                        </linearGradient>
                      </defs>
                      <motion.path
                        d="M0,140 C40,120 60,80 100,90 C140,100 160,50 200,60 C240,70 260,30 300,40 C340,50 360,20 400,30 L400,200 L0,200 Z"
                        fill="url(#areaGrad)"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 }}
                      />
                      <motion.path
                        d="M0,140 C40,120 60,80 100,90 C140,100 160,50 200,60 C240,70 260,30 300,40 C340,50 360,20 400,30"
                        fill="none"
                        stroke="url(#lineGrad)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 2, ease: 'easeInOut' }}
                      />
                    </svg>
                    {/* X-axis labels */}
                    <div className="absolute bottom-0 left-0 right-0 flex justify-between text-[10px] text-slate-600">
                      {['Mon', 'Wed', 'Fri', 'Sun', 'Tue', 'Thu', 'Sat'].map((d) => (
                        <span key={d}>{d}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Region distribution */}
                <div className="glass rounded-xl p-5">
                  <div className="mb-4 flex items-center gap-2">
                    <Globe className="h-4 w-4 text-blue-400" />
                    <h4 className="text-sm font-semibold text-white">Global Distribution</h4>
                  </div>
                  <div className="space-y-4">
                    {regions.map((r, i) => (
                      <div key={r.name}>
                        <div className="mb-1.5 flex justify-between text-xs">
                          <span className="text-slate-400">{r.name}</span>
                          <span className="text-slate-300">{r.pct}%</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-white/5">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${r.pct}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                            className={`h-full rounded-full bg-gradient-to-r ${r.color}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom row */}
              <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
                {/* Activity feed */}
                <div className="lg:col-span-2 glass rounded-xl p-5">
                  <div className="mb-4 flex items-center gap-2">
                    <Zap className="h-4 w-4 text-cyan-400" />
                    <h4 className="text-sm font-semibold text-white">Live Activity</h4>
                  </div>
                  <div className="space-y-3">
                    {activity.map((a, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="flex items-center gap-3"
                      >
                        <span className={`h-2 w-2 rounded-full ${
                          a.type === 'deploy' ? 'bg-blue-400' : a.type === 'alert' ? 'bg-amber-400' : 'bg-cyan-400'
                        } ${a.type === 'alert' ? '' : 'animate-pulse'}`} />
                        <span className="flex-1 text-sm text-slate-300">{a.label}</span>
                        <span className="text-xs text-slate-600">{a.time}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Model performance */}
                <div className="glass rounded-xl p-5">
                  <h4 className="mb-4 text-sm font-semibold text-white">Model Performance</h4>
                  <div className="flex items-center justify-center">
                    <div className="relative h-32 w-32">
                      <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                        <motion.circle
                          cx="50" cy="50" r="42"
                          fill="none"
                          stroke="url(#lineGrad)"
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeDasharray={264}
                          initial={{ strokeDashoffset: 264 }}
                          whileInView={{ strokeDashoffset: 264 * (1 - 0.94) }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, ease: 'easeOut' }}
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-3xl font-bold text-white">94%</span>
                        <span className="text-xs text-slate-500">Accuracy</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
