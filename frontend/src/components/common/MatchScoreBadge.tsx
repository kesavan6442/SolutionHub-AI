import React from 'react';

interface MatchScoreBadgeProps {
  score: number; // 0 to 100
  showBreakdown?: boolean;
  skillMatch?: number;
  techMatch?: number;
  categoryMatch?: number;
  domainMatch?: number;
  size?: 'sm' | 'md' | 'lg';
}

export const MatchScoreBadge: React.FC<MatchScoreBadgeProps> = ({
  score,
  showBreakdown = false,
  skillMatch,
  techMatch,
  categoryMatch,
  domainMatch,
  size = 'md',
}) => {
  const getBadgeColor = (val: number) => {
    if (val >= 85) return 'bg-purple bg-opacity-25 text-purple border-purple border-opacity-40';
    if (val >= 70) return 'bg-success bg-opacity-25 text-success border-success border-opacity-40';
    if (val >= 50) return 'bg-info bg-opacity-25 text-info border-info border-opacity-40';
    return 'bg-secondary bg-opacity-25 text-secondary border-secondary border-opacity-40';
  };

  const padSize = size === 'sm' ? 'px-2 py-1 fs-7' : size === 'lg' ? 'px-3.5 py-2 fs-5' : 'px-3 py-1.5 fs-6';

  return (
    <div className="d-inline-block">
      <div
        className={`badge border fw-bold rounded-pill d-inline-flex align-items-center gap-1.5 ${getBadgeColor(score)} ${padSize}`}
        style={{ letterSpacing: '0.02em' }}
      >
        <i className="bi bi-stars"></i>
        <span>{score}% Match</span>
      </div>

      {showBreakdown && (
        <div className="mt-2 p-3 rounded-3" style={{ background: 'rgba(21,27,45,0.85)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="text-muted small fw-semibold mb-2">Match Breakdown</div>
          <div className="vstack gap-1.5">
            <div>
              <div className="d-flex justify-content-between text-muted" style={{ fontSize: '0.72rem' }}>
                <span>Skill Alignment</span>
                <span className="text-light fw-bold">{skillMatch || Math.min(100, score + 4)}%</span>
              </div>
              <div className="progress" style={{ height: '4px' }}>
                <div className="progress-bar bg-purple" style={{ width: `${skillMatch || Math.min(100, score + 4)}%` }}></div>
              </div>
            </div>
            <div>
              <div className="d-flex justify-content-between text-muted" style={{ fontSize: '0.72rem' }}>
                <span>Technology Match</span>
                <span className="text-light fw-bold">{techMatch || Math.max(50, score - 3)}%</span>
              </div>
              <div className="progress" style={{ height: '4px' }}>
                <div className="progress-bar bg-info" style={{ width: `${techMatch || Math.max(50, score - 3)}%` }}></div>
              </div>
            </div>
            <div>
              <div className="d-flex justify-content-between text-muted" style={{ fontSize: '0.72rem' }}>
                <span>Category Alignment</span>
                <span className="text-light fw-bold">{categoryMatch || Math.min(100, score + 2)}%</span>
              </div>
              <div className="progress" style={{ height: '4px' }}>
                <div className="progress-bar bg-success" style={{ width: `${categoryMatch || Math.min(100, score + 2)}%` }}></div>
              </div>
            </div>
            <div>
              <div className="d-flex justify-content-between text-muted" style={{ fontSize: '0.72rem' }}>
                <span>Domain Relevance</span>
                <span className="text-light fw-bold">{domainMatch || Math.min(100, score + 1)}%</span>
              </div>
              <div className="progress" style={{ height: '4px' }}>
                <div className="progress-bar bg-warning" style={{ width: `${domainMatch || Math.min(100, score + 1)}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MatchScoreBadge;
