import React from 'react';
import { Link } from 'react-router-dom';

interface ChallengeCardProps {
  challenge: any;
}

export const ChallengeCard: React.FC<ChallengeCardProps> = ({ challenge }) => {
  if (!challenge) return null;

  const priorityColor = (p: string) => {
    switch (p) {
      case 'CRITICAL': return 'bg-red-100/80 text-red-600 border-red-200';
      case 'HIGH': return 'bg-amber-100/80 text-amber-700 border-amber-200';
      case 'MEDIUM': return 'bg-blue-100/80 text-blue-700 border-blue-200';
      default: return 'bg-emerald-100/80 text-emerald-700 border-emerald-200';
    }
  };

  const confidence = challenge.aiClassification?.confidence || challenge.feasibilityScore || 92;
  const targetId = challenge.id || challenge._id;

  return (
    <div className="card saas-card h-100 border border-slate-200/90 shadow-sm p-4 d-flex flex-column justify-content-between rounded-2xl">
      <div>
        {/* Top Badges */}
        <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
          <span className="text-xs font-bold text-blue-600 bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-md">
            {challenge.category}
          </span>
          <span className={`text-[11px] font-black px-2.5 py-0.5 rounded-md border uppercase tracking-wider ${priorityColor(challenge.priority)}`}>
            {challenge.priority}
          </span>
        </div>

        {/* Title */}
        <h5 className="fw-bold text-slate-900 mb-2 line-clamp-2" style={{ minHeight: '2.6rem' }}>
          <Link to={`/challenges/${targetId}`} className="text-slate-900 text-decoration-none hover-purple">
            {challenge.title}
          </Link>
        </h5>

        {/* Short Description */}
        <p className="text-slate-600 small line-clamp-3 mb-4" style={{ fontSize: '0.82rem' }}>
          {challenge.description}
        </p>
      </div>

      <div>
        {/* AI Confidence Box */}
        <div className="bg-slate-50 border border-slate-100 rounded-xl p-2.5 mb-3">
          <div className="d-flex justify-content-between align-items-center mb-1 text-slate-600" style={{ fontSize: '0.75rem' }}>
            <span><i className="bi bi-gear text-indigo-600 me-1"></i>AI Confidence</span>
            <span className="text-slate-800 fw-bold">{confidence}%</span>
          </div>
          <div className="progress" style={{ height: '6px', backgroundColor: '#e2e8f0' }}>
            <div className="progress-bar bg-primary" style={{ width: `${confidence}%` }}></div>
          </div>
        </div>

        {/* Location Info */}
        <div className="d-flex align-items-center text-slate-500 small mb-3" style={{ fontSize: '0.78rem' }}>
          <i className="bi bi-geo-alt me-1 text-slate-400"></i>
          <span>{challenge.location || 'India'}</span>
        </div>

        {/* Card Footer Button */}
        <Link
          to={`/challenges/${targetId}`}
          className="btn btn-outline-primary btn-sm w-100 rounded-xl font-semibold d-flex align-items-center justify-content-center gap-1.5 py-2"
        >
          <span>View Challenge & AI Breakdown</span>
          <i className="bi bi-arrow-right"></i>
        </Link>
      </div>
    </div>
  );
};

export default ChallengeCard;
