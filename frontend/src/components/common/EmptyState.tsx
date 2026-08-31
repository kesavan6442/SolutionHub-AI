import React from 'react';
import { Link } from 'react-router-dom';

interface EmptyStateProps {
  icon?: string;
  title?: string;
  description?: string;
  actionText?: string;
  actionLink?: string;
  onActionClick?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = 'bi-inbox',
  title = 'No Items Found',
  description = 'There are no records matching your current filter criteria or selection.',
  actionText,
  actionLink,
  onActionClick,
}) => {
  return (
    <div
      className="card border-0 text-center p-5 my-4 theme-card"
      style={{
        borderRadius: '16px',
      }}
    >
      <div className="card-body">
        <div
          className="d-inline-flex items-center justify-content-center mb-3 rounded-circle"
          style={{ width: '64px', height: '64px', background: 'rgba(139, 92, 246, 0.1)', color: '#8b5cf6' }}
        >
          <i className={`bi ${icon} fs-2`}></i>
        </div>
        <h5 className="text-slate-900 dark:text-light fw-bold mb-2">{title}</h5>
        <p className="text-slate-600 dark:text-muted small mx-auto mb-4" style={{ maxWidth: '420px' }}>
          {description}
        </p>

        {actionText && actionLink && (
          <Link to={actionLink} className="btn btn-primary px-4">
            {actionText}
          </Link>
        )}

        {actionText && !actionLink && onActionClick && (
          <button className="btn btn-primary px-4" onClick={onActionClick}>
            {actionText}
          </button>
        )}
      </div>
    </div>
  );
};

export default EmptyState;
