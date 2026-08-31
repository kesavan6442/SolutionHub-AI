import React from 'react';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  message = 'An unexpected error occurred while processing your request.',
  onRetry,
}) => {
  return (
    <div
      className="alert alert-danger border-0 d-flex align-items-center justify-content-between p-4 my-3 shadow"
      style={{ background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.3) !important', borderRadius: '12px' }}
    >
      <div className="d-flex align-items-center gap-3">
        <i className="bi bi-exclamation-octagon-fill fs-3 text-danger"></i>
        <div>
          <strong className="text-slate-900 dark:text-light">Service Notice</strong>
          <div className="small text-slate-600 dark:text-muted mt-0.5">{message}</div>
        </div>
      </div>

      {onRetry && (
        <button className="btn btn-outline-danger btn-sm shrink-0" onClick={onRetry}>
          <i className="bi bi-arrow-clockwise me-1"></i>Retry
        </button>
      )}
    </div>
  );
};

export default ErrorState;
