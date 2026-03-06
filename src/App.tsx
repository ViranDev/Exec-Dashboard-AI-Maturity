import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronDown, 
  Rss, 
  Lightbulb, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  Info, 
  ArrowUpRight,
  BrainCircuit,
  Settings,
  Users as UsersIcon,
  Handshake as HandshakeIcon,
  LayoutGrid,
  X,
  ShieldAlert,
  Zap,
  Target
} from 'lucide-react';
import { DASHBOARD_DATA, Status, BenchmarkMetric, NewsItem, Insight, Recommendation } from './constants';

const StatusBadge = ({ status }: { status: Status }) => {
  const styles = {
    'AHEAD': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'NEEDS IMPROVEMENT': 'bg-rose-50 text-rose-700 border-rose-200',
    'COMPETITIVE': 'bg-amber-50 text-amber-700 border-amber-200'
  };
  
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${styles[status]}`}>
      {status}
    </span>
  );
};

const CompetitorLogo = ({ name, size = "w-5 h-5" }: { name: string, size?: string }) => (
  <div className={`${size} rounded bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden shrink-0`}>
    <img 
      src={`https://picsum.photos/seed/${name}/32/32`} 
      alt={name} 
      className="w-full h-full object-cover"
      referrerPolicy="no-referrer"
    />
  </div>
);

const RecommendationIcon = ({ name }: { name: string }) => {
  switch (name) {
    case 'integration': return <Settings className="w-4 h-4" />;
    case 'talent': return <UsersIcon className="w-4 h-4" />;
    case 'ecosystem': return <HandshakeIcon className="w-4 h-4" />;
    default: return <LayoutGrid className="w-4 h-4" />;
  }
};

export default function App() {
  const [selectedBU, setSelectedBU] = useState(DASHBOARD_DATA.hotel);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBUChange = (id: string) => {
    setSelectedBU(DASHBOARD_DATA[id]);
    setIsDropdownOpen(false);
  };

  return (
    <div className="min-h-screen bg-background-light font-sans text-neutral-text-main">
      <div className="max-w-[1440px] mx-auto min-h-screen flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between px-8 py-4 bg-white border-b border-brand-gray/20 sticky top-0 z-50 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <img 
                src="https://cdn.antigravity.ai/api/v1/assets/824b8b88-ad29-40ca-83d2-435077ad6a3c/6f889216-5681-4903-8889-f538337a77e7.png" 
                alt="Minor International" 
                className="h-10 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="h-6 w-px bg-neutral-border/30 mx-2"></div>
            <h1 className="text-xl font-bold tracking-tight text-neutral-text-main">Executive AI Competitiveness Dashboard</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg font-semibold text-sm hover:bg-primary/90 transition-all shadow-sm active:scale-95"
              >
                <span>{selectedBU.label}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-48 bg-white border border-neutral-border/20 rounded-lg shadow-xl py-2 z-50"
                  >
                    {Object.values(DASHBOARD_DATA).map((bu) => (
                      <button
                        key={bu.id}
                        onClick={() => handleBUChange(bu.id)}
                        className={`w-full text-left px-4 py-2 text-sm font-medium transition-colors hover:bg-primary/5 ${selectedBU.id === bu.id ? 'text-primary bg-primary/5' : 'text-neutral-text-main'}`}
                      >
                        {bu.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center overflow-hidden">
              <img 
                alt="User Profile" 
                className="w-full h-full object-cover" 
                src="https://picsum.photos/seed/executive/100/100" 
              />
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-8 grid grid-cols-12 gap-8">
          {/* Left Column */}
          <div className="col-span-12 lg:col-span-8 space-y-8 flex flex-col">
            {/* Benchmark Section */}
            <motion.section 
              key={`${selectedBU.id}-benchmark`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl border border-brand-gray/20 shadow-premium overflow-hidden"
            >
              <div className="p-6 border-b border-brand-gray/10 flex justify-between items-center bg-slate-50/50">
                <h2 className="font-extrabold text-brand-navy uppercase tracking-tight text-lg">{selectedBU.benchmarkTitle}</h2>
                <div className="flex flex-col items-end gap-1">
                  <p className="text-neutral-text-muted text-[10px] font-bold uppercase tracking-widest">MARCH 2026</p>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 uppercase">
                    WEEK 2 REPORT
                  </span>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/80 border-b border-brand-gray/10">
                      <th className="px-6 py-4 text-sm font-semibold text-neutral-text-muted">Metric</th>
                      <th className="px-6 py-4 text-sm font-semibold text-neutral-text-muted">Status</th>
                      <th className="px-6 py-4 text-sm font-bold text-primary bg-brand-cadet/10 border-x border-brand-cadet/20">
                        <div className="flex items-center justify-center gap-2 whitespace-nowrap">
                          <img 
                            src="https://cdn.antigravity.ai/api/v1/assets/824b8b88-ad29-40ca-83d2-435077ad6a3c/6f889216-5681-4903-8889-f538337a77e7.png" 
                            alt="Minor" 
                            className="h-5 w-auto object-contain"
                            referrerPolicy="no-referrer"
                          />
                          <span>{selectedBU.label.split(' ')[1]}</span>
                        </div>
                      </th>
                      <th className="px-6 py-4 text-sm font-semibold text-neutral-text-muted">
                        <div className="flex items-center justify-center gap-2 whitespace-nowrap">
                          <CompetitorLogo name="comp1" />
                          <span>Competitor 1</span>
                        </div>
                      </th>
                      <th className="px-6 py-4 text-sm font-semibold text-neutral-text-muted">
                        <div className="flex items-center justify-center gap-2 whitespace-nowrap">
                          <CompetitorLogo name="comp2" />
                          <span>Competitor 2</span>
                        </div>
                      </th>
                      <th className="px-6 py-4 text-sm font-semibold text-neutral-text-muted">
                        <div className="flex items-center justify-center gap-2 whitespace-nowrap">
                          <CompetitorLogo name="comp3" />
                          <span>Competitor 3</span>
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-gray/10">
                    {selectedBU.metrics.map((m, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/30 transition-colors">
                        <td className="px-6 py-5 text-sm font-medium">{m.metric}</td>
                        <td className="px-6 py-5"><StatusBadge status={m.status} /></td>
                        <td className="px-6 py-5 bg-brand-cadet/5 border-x border-brand-cadet/10">
                          <div className="flex justify-center">
                            <div className="inline-flex items-center justify-center w-12 h-8 rounded-lg bg-primary text-white font-bold text-sm shadow-sm">
                              {m.minorScore}%
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-5 text-sm text-neutral-text-muted text-center font-medium">
                          {m.comp1Score}%
                        </td>
                        <td className="px-6 py-5 text-sm text-neutral-text-muted text-center font-medium">
                          {m.comp2Score}%
                        </td>
                        <td className="px-6 py-5 text-sm text-neutral-text-muted text-center font-medium">
                          {m.comp3Score}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.section>

            {/* Insights & Recommendations */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
              {/* Insights */}
              <motion.section 
                key={`${selectedBU.id}-insights`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white p-6 rounded-xl border border-brand-gray/20 shadow-premium flex flex-col"
              >
                <div className="flex items-center gap-2 mb-6">
                  <Lightbulb className="w-5 h-5 text-primary" />
                  <h2 className="text-lg font-bold">Key Insights</h2>
                </div>
                <ul className="space-y-6 flex-1">
                  {selectedBU.insights.map((insight, idx) => (
                    <li key={idx} className="flex gap-3">
                      {insight.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />}
                      {insight.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />}
                      {insight.type === 'info' && <Info className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />}
                      <p className="text-sm text-neutral-text-muted leading-relaxed">{insight.text}</p>
                    </li>
                  ))}
                </ul>
              </motion.section>

              {/* Recommendations */}
              <motion.section 
                key={`${selectedBU.id}-recommendations`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="p-6 rounded-xl border border-brand-gray/20 shadow-premium flex flex-col text-brand-navy"
                style={{ backgroundColor: '#96CFD4' }}
              >
                <div className="flex items-center gap-2 mb-6">
                  <Sparkles className="w-5 h-5" />
                  <h2 className="text-lg font-bold">Recommendations</h2>
                </div>
                <ul className="space-y-6 flex-1">
                  {selectedBU.recommendations.map((rec) => (
                    <li key={rec.id} className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-white shadow-sm">
                        <div className="text-brand-cadet">
                          <RecommendationIcon name={rec.iconName} />
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold uppercase tracking-wider mb-1">{rec.title}</h4>
                        <p className="text-sm leading-relaxed opacity-90">{rec.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.section>
            </div>
          </div>

          {/* Right Column */}
          <aside className="col-span-12 lg:col-span-4 flex flex-col gap-8">
            <motion.section 
              key={`${selectedBU.id}-news`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl border border-brand-gray/20 shadow-premium flex flex-col h-full overflow-hidden flex-1"
            >
              <div className="p-6 border-b border-brand-gray/10 bg-slate-50/50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Rss className="w-5 h-5 text-primary" />
                  <h2 className="text-lg font-bold">AI Weekly News</h2>
                </div>
                <button className="text-xs font-bold text-primary hover:underline transition-all">View All</button>
              </div>
              
              <div className="p-6 space-y-8 overflow-y-auto custom-scrollbar flex-1">
                {selectedBU.news.map((item, idx) => (
                  <div key={idx} className="group cursor-pointer">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex flex-col gap-1.5">
                        <span className="text-[10px] font-black uppercase tracking-widest text-neutral-text-muted">{item.competitor}</span>
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 border border-slate-200">
                          {item.category}
                        </span>
                      </div>
                      <span className="text-[10px] text-neutral-text-muted font-medium">{item.time}</span>
                    </div>
                    <h3 className="text-sm font-bold group-hover:text-primary transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-neutral-text-muted mt-2 line-clamp-2 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-6 bg-slate-50/80 border-t border-brand-gray/10">
                <div className="bg-primary rounded-xl p-5 relative overflow-hidden shadow-lg">
                  <div className="relative z-10 text-white">
                    <div className="flex justify-between items-start mb-3">
                      <button 
                        onClick={() => setIsModalOpen(true)}
                        className="text-[10px] font-bold uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity flex items-center gap-1"
                      >
                        View full info <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-80 mb-2">AI Recommendation</p>
                    <p className="text-xs font-medium leading-relaxed">
                      {selectedBU.aiRecommendation}
                    </p>
                  </div>
                  <div className="absolute -right-4 -bottom-4 opacity-10 text-white">
                    <BrainCircuit className="w-24 h-24" />
                  </div>
                </div>
              </div>
            </motion.section>
          </aside>
        </main>

        {/* Footer */}
        <footer className="p-8 border-t border-brand-gray/10 bg-white">
          <div className="flex justify-between items-center w-full">
            <p className="text-xs text-brand-gray font-medium">© 2026 Minor Score Intelligence Systems. All data encrypted and confidential.</p>
            <p className="text-xs text-brand-gray font-bold uppercase tracking-widest">Presented by Minor Technology</p>
          </div>
        </footer>
      </div>

      {/* Full Info Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      <BrainCircuit className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-brand-navy">Strategic AI Analysis</h2>
                      <p className="text-sm text-neutral-text-muted font-medium uppercase tracking-widest">Executive Briefing • {selectedBU.label}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setIsModalOpen(false)}
                    className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                  >
                    <X className="w-6 h-6 text-neutral-text-muted" />
                  </button>
                </div>

                <div className="space-y-8">
                  <div className="bg-slate-50 rounded-xl p-6 border border-brand-gray/10">
                    <h3 className="text-xs font-black uppercase tracking-widest text-primary mb-3">Primary Recommendation</h3>
                    <p className="text-lg font-semibold text-brand-navy leading-relaxed italic">
                      "{selectedBU.aiRecommendation}"
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-rose-600">
                        <ShieldAlert className="w-5 h-5" />
                        <h4 className="font-bold uppercase text-xs tracking-wider">Risk Assessment</h4>
                      </div>
                      <p className="text-sm text-neutral-text-muted leading-relaxed">
                        Competitor acceleration in edge-computing and automated workflows poses a significant threat to our current market share if integration gaps are not addressed within the next 6 months.
                      </p>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-emerald-600">
                        <Zap className="w-5 h-5" />
                        <h4 className="font-bold uppercase text-xs tracking-wider">Opportunity Gap</h4>
                      </div>
                      <p className="text-sm text-neutral-text-muted leading-relaxed">
                        Leveraging our high "People" maturity score allows for rapid internal upskilling and deployment of custom LLM solutions that could leapfrog current competitor offerings.
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-brand-gray/10">
                    <div className="flex items-center gap-2 mb-4">
                      <Target className="w-5 h-5 text-primary" />
                      <h4 className="font-bold uppercase text-xs tracking-wider">Immediate Action Items</h4>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {['Conduct deep-dive technical audit', 'Reallocate 15% of R&D to Edge AI', 'Initiate cross-BU data taskforce', 'Review vendor partnership terms'].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-brand-gray/5">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                          <span className="text-xs font-semibold text-brand-navy">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-10 flex justify-end gap-3">
                  <button 
                    onClick={() => setIsModalOpen(false)}
                    className="px-6 py-2.5 rounded-lg text-sm font-bold text-neutral-text-muted hover:bg-slate-100 transition-colors"
                  >
                    Dismiss
                  </button>
                  <button className="px-6 py-2.5 rounded-lg text-sm font-bold bg-primary text-white hover:bg-primary/90 transition-colors shadow-lg">
                    Generate Full Report
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
