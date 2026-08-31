import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight, Brain, Zap, Link2, BarChart3, MapPin, GitMerge, CheckCircle2, Sparkles } from 'lucide-react';
import ChallengeCard from '../components/ChallengeCard';
import { challenges, universities, stats, categoryData } from '../data/seed';

const howItWorks = [
  { step: '01', icon: <MapPin size={18} />, title: 'Report', desc: 'Citizens describe local problems in plain language and our intake flow structures the issue in seconds.' },
  { step: '02', icon: <Brain size={18} />, title: 'AI Classification', desc: 'ChallengeIQ identifies patterns, severity, duplicate reports, and the likely root cause.' },
  { step: '03', icon: <GitMerge size={18} />, title: 'Smart Match', desc: 'The platform aligns each challenge with university experts, students, and partner organizations.' },
  { step: '04', icon: <Link2 size={18} />, title: 'Collaborate', desc: 'Teams organize around a project with shared context, milestones, and AI-guided next steps.' },
  { step: '05', icon: <Zap size={18} />, title: 'Build & Test', desc: 'Students and faculty prototype solutions while the system tracks practical viability and risk.' },
  { step: '06', icon: <BarChart3 size={18} />, title: 'Measure Impact', desc: 'The final workflow turns outcomes into measurable societal value and verified improvement.' },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-mesh min-h-screen">
      <section className="pt-14 pb-16 md:pt-20 md:pb-20">
        <div className="page-shell">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-[11px] font-semibold text-indigo-700 tracking-[0.08em] uppercase mb-6">
              <Sparkles size={12} />
              <span>SIH26043 • AI platform live</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-[-0.06em] text-slate-900 leading-[0.96] mb-5">
              Every problem deserves a
              <span className="block text-gradient">solution.</span>
            </h1>

            <p className="max-w-2xl mx-auto text-base md:text-lg text-slate-600 leading-relaxed mb-8">
              An AI-powered platform connecting public challenges with universities, students, faculty, and industry partners to create measurable impact.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-3 mb-10">
              <button onClick={() => navigate('/report')} className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold text-sm md:text-base transition-colors">
                Report a challenge
                <ArrowRight size={17} />
              </button>
              <button onClick={() => navigate('/challenges')} className="inline-flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-800 px-6 py-3 rounded-xl font-semibold text-sm md:text-base transition-colors hover:bg-slate-50">
                Explore marketplace
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold text-slate-600">
              {['Citizen', 'ChallengeIQ', 'University', 'Students', 'Industry', 'Impact'].map((item, index) => (
                <div key={item} className="flex items-center gap-2">
                  <span className={`px-3 py-1.5 rounded-lg border ${index === 1 ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white border-slate-200 text-slate-700'}`}>
                    {item}
                  </span>
                  {index < 5 && <span className="text-slate-300">→</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-10 border-y border-slate-200 bg-white/80">
        <div className="page-shell">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              { value: stats.totalChallenges.toLocaleString(), label: 'Challenges logged', icon: '📋' },
              { value: stats.activeProjects.toLocaleString(), label: 'Active projects', icon: '🚀' },
              { value: stats.universities.toString(), label: 'Universities', icon: '🏛️' },
              { value: `${(stats.peopleImpacted / 1000000).toFixed(1)}M`, label: 'People impacted', icon: '🌍' },
            ].map(({ value, label, icon }) => (
              <div key={label} className="saas-card p-4 md:p-5 text-center">
                <div className="text-xl md:text-2xl mb-2">{icon}</div>
                <div className="text-2xl md:text-3xl font-black text-slate-900 tracking-[-0.05em]">{value}</div>
                <div className="text-[11px] md:text-xs text-slate-500 uppercase tracking-[0.08em] mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="py-16 md:py-20">
        <div className="page-shell">
          <div className="max-w-2xl mx-auto text-center mb-10 md:mb-12">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-indigo-600 mb-2">The process</p>
            <h2 className="text-3xl md:text-4xl font-black tracking-[-0.05em] text-slate-900">How the platform works</h2>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
            {howItWorks.map((item) => (
              <div key={item.step} className="saas-card p-5 md:p-6">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400 mb-2">{item.step}</div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white border-y border-slate-200">
        <div className="page-shell">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-indigo-600 mb-3">ChallengeIQ AI</p>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-[-0.05em] mb-5 leading-tight">
                From plain language to structured intelligence.
              </h2>
              <div className="saas-card p-5 bg-slate-50 border-slate-200 mb-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500 mb-2">Sample citizen report</p>
                <p className="text-sm leading-relaxed text-slate-700 italic">
                  “Our village experiences frequent water shortages. The overhead tank becomes empty because the pump is manually operated and nobody knows the right switching time.”
                </p>
              </div>
              <button onClick={() => navigate('/challenges/1')} className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-semibold text-sm">
                See full AI breakdown
                <ArrowRight size={15} />
              </button>
            </div>

            <div className="saas-card p-5 md:p-6">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-200 text-sm font-bold text-indigo-700 mb-4">
                <CheckCircle2 size={16} className="text-indigo-600" />
                ChallengeIQ analysis output
              </div>

              <div className="space-y-3">
                {[
                  ['Category', 'Water Management'],
                  ['Priority', 'High'],
                  ['Affected population', '2,500+ people'],
                  ['Similar reports', '17 merged'],
                  ['Root cause', 'Manual monitoring'],
                  ['AI feasibility', '87%'],
                  ['Impact score', '92 / 100'],
                ].map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between gap-3 border-b border-slate-100 pb-2 text-sm">
                    <span className="text-slate-500">{key}</span>
                    <span className="font-semibold text-slate-800">{value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {['IoT', 'ESP32', 'Cloud', 'Mobile App', 'Sensors'].map((tag) => (
                  <span key={tag} className="text-[11px] bg-slate-100 text-slate-700 border border-slate-200 px-2 py-1 rounded-md font-medium">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="challenges" className="py-16 md:py-20">
        <div className="page-shell">
          <div className="flex items-end justify-between gap-3 mb-8 md:mb-10">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-indigo-600 mb-2">Live platform</p>
              <h2 className="text-3xl font-black tracking-[-0.05em] text-slate-900">Featured challenges</h2>
            </div>
            <Link to="/challenges" className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-800">
              View all challenges
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
            {challenges.slice(0, 3).map((challenge) => (
              <ChallengeCard key={challenge.id} challenge={challenge} />
            ))}
          </div>
        </div>
      </section>

      <section id="impact" className="py-16 md:py-20 bg-white border-t border-slate-200">
        <div className="page-shell">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-indigo-600 mb-2">Distribution</p>
            <h2 className="text-3xl md:text-4xl font-black tracking-[-0.05em] text-slate-900">Challenge categories across India</h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-3.5 max-w-3xl mx-auto">
            {categoryData.map((cat) => (
              <div key={cat.name} className="saas-card p-4">
                <div className="flex items-center justify-between mb-2 gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="inline-block w-2.5 h-2.5 rounded-full shrink-0" style={{ background: cat.color }} />
                    <span className="text-sm font-semibold text-slate-800">{cat.name}</span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">{cat.value}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${cat.value * 4.5}%`, background: cat.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 border-t border-slate-200">
        <div className="page-shell">
          <div className="text-center mb-9">
            <h2 className="text-3xl md:text-4xl font-black tracking-[-0.05em] text-slate-900">University and industry partners</h2>
            <p className="mt-2 text-sm text-slate-600">85 universities and 120 industry partners are actively supporting solutions.</p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
            {universities.map((u) => (
              <div key={u.id} className="saas-card p-4 text-center">
                <div className="text-2xl mb-2">{u.logo}</div>
                <div className="font-bold text-slate-900 text-sm">{u.name}</div>
                <div className="text-[11px] text-slate-500 mt-1">{u.location}</div>
                <div className="text-[11px] font-bold text-indigo-600 mt-2">{u.matchScore}% avg match</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white border-t border-slate-200">
        <div className="page-shell">
          <div className="max-w-3xl mx-auto text-center saas-card p-8 md:p-10">
            <h2 className="text-3xl md:text-4xl font-black tracking-[-0.05em] text-slate-900 mb-4">
              Ready to solve a
              <span className="block text-gradient">societal problem?</span>
            </h2>
            <p className="text-slate-600 text-base max-w-xl mx-auto leading-relaxed mb-8">
              Join students, universities, and industry partners building real-world solutions with measurable public impact.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <button onClick={() => navigate('/report')} className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors">
                Report a challenge
                <ArrowRight size={17} />
              </button>
              <button onClick={() => navigate('/challenges')} className="inline-flex items-center justify-center gap-2 border border-slate-200 bg-white text-slate-800 px-6 py-3 rounded-xl font-semibold transition-colors hover:bg-slate-50">
                Explore all challenges
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="page-shell flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <Brain size={16} className="text-indigo-600" />
            <span className="font-semibold">SOLUTIONHUB AI</span>
          </div>
          <span>From problems to people. From ideas to impact.</span>
        </div>
      </footer>
    </div>
  );
}
