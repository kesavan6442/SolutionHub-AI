import React from 'react';

interface LoadingStateProps {
  message?: string;
  count?: number;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = 'Loading data...',
  count = 3,
}) => {
  return (
    <div className="py-4">
      <div className="text-center text-slate-600 dark:text-muted mb-4">
        <div className="spinner-border text-purple mb-2" role="status" style={{ width: '2.5rem', height: '2.5rem' }}>
          <span className="visually-hidden">Loading...</span>
        </div>
        <div className="small fw-semibold">{message}</div>
      </div>

      {/* Skeleton placeholders */}
      <div className="vstack gap-3">
        {Array.from({ length: count }).map((_, idx) => (
          <div
            key={idx}
            className="p-4 rounded-3 placeholder-glow theme-card"
          >
            <div className="placeholder col-4 mb-2 bg-secondary rounded"></div>
            <div className="placeholder col-8 mb-3 bg-secondary rounded"></div>
            <div className="d-flex gap-2">
              <div className="placeholder col-2 bg-secondary rounded"></div>
              <div className="placeholder col-3 bg-secondary rounded"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LoadingState;
