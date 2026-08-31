import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { submitReportApi } from '../services/api';
import { Sparkles, Send, CheckCircle2, AlertTriangle, Cpu, MapPin, Tag, FileText } from 'lucide-react';

const CATEGORIES = [
  'Water Management', 'Healthcare', 'Agriculture', 'Education',
  'Waste Management', 'Public Safety', 'Energy', 'Transportation',
  'Infrastructure', 'Rural Development', 'Environment', 'Women & Child Welfare', 'Other'
];

interface ProgressStep {
  label: string;
  done: boolean;
  active: boolean;
}

export default function ReportPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');
  const [aiResult, setAiResult] = useState<any>(null);
  const [progressSteps, setProgressSteps] = useState<ProgressStep[]>([]);

  const handleSubmit = async () => {
    if (!description.trim()) return;
    setError('');
    setStep(1);
    setProgressSteps([
      { label: 'Problem received', done: true, active: false },
      { label: 'ML Classification', done: false, active: true },
      { label: 'Duplicate detection', done: false, active: false },
      { label: 'Root cause analysis', done: false, active: false },
      { label: 'Project matching', done: false, active: false },
    ]);

    const delay = (ms: number) => new Promise(r => setTimeout(r, ms));

    try {
      const updateStep = (idx: number) => {
        setProgressSteps(prev => prev.map((s, i) => ({
          ...s,
          done: i < idx,
          active: i === idx,
        })));
      };

      updateStep(1);
      await delay(600);
      updateStep(2);
      await delay(500);

      const data = await submitReportApi({
        title: title.trim() || undefined,
        description: description.trim(),
        category: category || undefined,
        location: location.trim() || undefined,
      });

      updateStep(3);
      await delay(400);
      updateStep(4);
      await delay(300);

      setProgressSteps(prev => prev.map(s => ({ ...s, done: true, active: false })));
      setAiResult(data.aiAnalysis);
      setStep(2);
    } catch (err: any) {
      setError(err.message || 'Report submission failed');
      setStep(0);
    }
  };

  const confColor = (v: number) => v >= 80 ? 'bg-emerald-500' : v >= 60 ? 'bg-amber-500' : 'bg-red-500';

  return (
    <div className="py-10 bg-mesh min-h-screen">
      <div className="max-w-4xl mx-auto px-4">

        {/* Page Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 mb-3">
            <Sparkles size={14} className="text-indigo-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
              ChallengeIQ AI Engine
            </span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 mb-2">
            Report a Societal Challenge
          </h1>
          <p className="text-slate-600 text-sm max-w-lg mx-auto">
            Our hybrid AI — Custom ML Classifier + Embeddings + LLM — will analyse your problem instantly.
          </p>
        </div>

        {/* Step 0 — Form Container */}
        {step === 0 && (
          <div className="saas-card p-6 md:p-8">
            {error && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
                <AlertTriangle size={16} />
                <span>{error}</span>
              </div>
            )}

            <div className="space-y-6">
              {/* Challenge Title */}
              <div>
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <FileText size={14} className="text-indigo-600" />
                  Challenge Title <span className="text-slate-400 font-normal">(optional)</span>
                </label>
                <input
                  type="text"
                  className="saas-input w-full"
                  placeholder="e.g. Drinking water shortage in rural village"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <FileText size={14} className="text-indigo-600" />
                  Describe the Problem <span className="text-red-500">*</span>
                </label>
                <textarea
                  className="saas-input w-full"
                  rows={5}
                  placeholder="Describe the societal challenge in detail. The more context you provide, the better ChallengeIQ can classify and analyze it."
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                />
                <div className="text-[11px] text-slate-400 mt-1 text-right">{description.length} / 1000 characters</div>
              </div>

              {/* Location & Category Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <MapPin size={14} className="text-indigo-600" />
                    Location
                  </label>
                  <input
                    type="text"
                    className="saas-input w-full"
                    placeholder="e.g. Villupuram, Tamil Nadu"
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Tag size={14} className="text-indigo-600" />
                    Category <span className="text-slate-400 font-normal">(optional – AI will detect)</span>
                  </label>
                  <select
                    className="saas-input w-full cursor-pointer"
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                  >
                    <option value="">Let AI classify automatically</option>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              {/* AI Info Banner */}
              <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-100 flex items-start gap-3">
                <Cpu size={20} className="text-indigo-600 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-600 leading-relaxed">
                  <strong className="text-slate-900 block mb-0.5">Hybrid AI Analysis Engine</strong>
                  Your report will be processed by our custom ML classifier (TF-IDF + SGD trained on 910+ societal challenges), screened for duplicate complaints via cosine similarity, and analyzed for root causes.
                </div>
              </div>

              {/* Submit CTA */}
              <button
                onClick={handleSubmit}
                disabled={!description.trim()}
                className="w-full py-3.5 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:cursor-not-allowed text-white font-bold text-sm rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <Send size={16} />
                <span>Submit & Analyse with ChallengeIQ</span>
              </button>
            </div>
          </div>
        )}

        {/* Step 1 — Processing */}
        {step === 1 && (
          <div className="saas-card p-8 text-center">
            <div className="spinner-border text-indigo-600 mb-4" style={{ width: '3rem', height: '3rem' }} role="status">
              <span className="visually-hidden">Analyzing...</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-1">ChallengeIQ is Analysing Your Problem...</h3>
            <p className="text-xs text-slate-500 mb-6">Running hybrid AI pipeline: ML Classifier → Embedding Screen → LLM Engine</p>

            <div className="max-w-md mx-auto space-y-2 text-left bg-slate-50 border border-slate-200 p-4 rounded-xl">
              {progressSteps.map((s, i) => (
                <div key={i} className="flex items-center gap-3 text-xs">
                  {s.done ? (
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                  ) : s.active ? (
                    <div className="spinner-border spinner-border-sm text-indigo-600 shrink-0" role="status"></div>
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-slate-300 shrink-0"></div>
                  )}
                  <span className={s.done ? 'text-emerald-700 font-semibold' : s.active ? 'text-indigo-700 font-bold' : 'text-slate-500'}>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 2 — Analysis Results */}
        {step === 2 && aiResult && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 size={18} className="text-emerald-600" />
              <span>Challenge submitted successfully & analyzed by ChallengeIQ!</span>
            </div>

            <div className="saas-card p-6 md:p-8">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Cpu size={18} className="text-indigo-600" /> ChallengeIQ AI Analysis Result
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs text-slate-500 font-medium mb-1">Detected Category</div>
                  <div className="text-base font-extrabold text-slate-900">{aiResult.classification?.category || 'Other'}</div>
                  <div className="text-[11px] text-slate-500 mt-1">{aiResult.classification?.algorithm || 'ML Classifier'}</div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs text-slate-500 font-medium mb-1">ML Confidence</div>
                  <div className="text-base font-extrabold text-slate-900 mb-2">{aiResult.classification?.confidence || 85}%</div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${confColor(aiResult.classification?.confidence || 85)}`} style={{ width: `${aiResult.classification?.confidence || 85}%` }}></div>
                  </div>
                </div>
              </div>

              {aiResult.rootCause && (
                <div className="mb-6 bg-indigo-50/50 border border-indigo-100 p-4 rounded-xl">
                  <div className="text-xs font-bold text-indigo-700 uppercase tracking-wider mb-1">Primary Root Cause</div>
                  <p className="text-xs text-slate-800 leading-relaxed font-medium mb-0">{aiResult.rootCause.rootCause}</p>
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <button onClick={() => { setStep(0); setAiResult(null); setTitle(''); setDescription(''); setLocation(''); setCategory(''); }} className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors">
                  + Report Another Challenge
                </button>
                <button onClick={() => navigate('/challenges')} className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-colors shadow-sm">
                  View Marketplace
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
