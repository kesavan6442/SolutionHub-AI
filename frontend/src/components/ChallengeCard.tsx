import { useNavigate } from 'react-router-dom';
import { MapPin, ArrowRight, Settings } from 'lucide-react';

interface ChallengeCardProps {
  challenge: {
    id: string;
    title: string;
    description: string;
    category: string;
    priority: string;
    location: string;
    affectedPopulation: number;
    feasibilityScore: number;
    impactScore: number;
    similarReports: number;
    status: string;
    technologies: string[];
  };
}

const priorityConfig: Record<string, { label: string; className: string }> = {
  CRITICAL: { label: 'CRITICAL', className: 'bg-red-100/80 text-red-600 border-red-200' },
  HIGH: { label: 'HIGH', className: 'bg-amber-100/80 text-amber-700 border-amber-200' },
  MEDIUM: { label: 'MEDIUM', className: 'bg-blue-100/80 text-blue-700 border-blue-200' },
  LOW: { label: 'LOW', className: 'bg-emerald-100/80 text-emerald-700 border-emerald-200' },
};

export default function ChallengeCard({ challenge }: ChallengeCardProps) {
  const navigate = useNavigate();
  const priority = priorityConfig[challenge.priority] || priorityConfig.MEDIUM;
  const confidenceScore = challenge.feasibilityScore || 92;

  return (
    <div
      className="saas-card p-5 h-full flex flex-col justify-between cursor-pointer group"
      onClick={() => navigate(`/challenges/${challenge.id}`)}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-indigo-600 bg-indigo-50 border border-indigo-100 px-2.5 py-1 rounded-md">
            {challenge.category}
          </span>
          <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-md border uppercase tracking-[0.12em] ${priority.className}`}>
            {priority.label}
          </span>
        </div>

        <h3 className="text-[1.8rem] md:text-[2.1rem] font-black text-slate-900 leading-[1.12] mb-3 tracking-[-0.06em] group-hover:text-indigo-600 transition-colors">
          {challenge.title}
        </h3>

        <p className="text-[0.82rem] text-slate-600 leading-relaxed mb-4 line-clamp-3">
          {challenge.description}
        </p>
      </div>

      <div>
        <div className="border border-[#E2E8F0] bg-slate-50 rounded-xl p-3 mb-4">
          <div className="flex items-center justify-between text-[11px] mb-1.5 font-medium">
            <span className="text-slate-600 flex items-center gap-1.5">
              <Settings size={12} className="text-indigo-600" />
              <span>AI Confidence</span>
            </span>
            <span className="font-extrabold text-slate-800">{confidenceScore}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-600 rounded-full"
              style={{ width: `${confidenceScore}%` }}
            ></div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-4">
          <MapPin size={13} className="text-slate-400" />
          <span className="font-medium text-slate-600">{challenge.location}</span>
        </div>

        <button
          onClick={(e) => { e.stopPropagation(); navigate(`/challenges/${challenge.id}`); }}
          className="w-full text-[0.8rem] font-semibold py-2.5 px-3 rounded-xl border border-indigo-200 bg-white text-indigo-600 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-700 transition-all flex items-center justify-center gap-1.5 shadow-[0_1px_2px_rgba(15,23,42,0.02)]"
        >
          <span>View Challenge & AI Breakdown</span>
          <ArrowRight size={13} />
        </button>
      </div>
    </div>
  );
}
