import React from 'react';
import { Link } from 'react-router-dom';
import MatchScoreBadge from './MatchScoreBadge';

interface ProjectCardProps {
  project: any;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  if (!project) return null;

  return (
    <div
      className="card border-0 h-100 shadow-sm hover-card transition-all theme-card"
      style={{
        borderRadius: '16px',
      }}
    >
      <div className="card-body p-4 d-flex flex-column">
        {/* Top Badges */}
        <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
          <span className="badge bg-secondary bg-opacity-40 text-slate-800 dark:text-light fw-medium">{project.category}</span>
          <MatchScoreBadge score={project.aiMatchScore || 92} size="sm" />
        </div>

        {/* Title */}
        <h5 className="card-title text-slate-900 dark:text-light fw-bold mb-2 line-clamp-2" style={{ minHeight: '2.8rem' }}>
          <Link to={`/projects/${project.id || project._id}`} className="text-slate-900 dark:text-light text-decoration-none hover-purple">
            {project.title}
          </Link>
        </h5>

        {/* University & Location */}
        <div className="text-slate-500 dark:text-muted small mb-3">
          <i className="bi bi-bank me-1 text-info"></i>{project.universityName || 'IIT Madras'}
          <span className="mx-2">•</span>
          <i className="bi bi-geo-alt me-1"></i>{project.location || 'India'}
        </div>

        {/* Description */}
        <p className="card-text text-slate-600 dark:text-muted small line-clamp-3 mb-4 flex-grow-1" style={{ fontSize: '0.85rem' }}>
          {project.description}
        </p>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center mb-1 text-slate-600 dark:text-muted" style={{ fontSize: '0.75rem' }}>
            <span>Project Progress</span>
            <span className="text-primary fw-bold">{project.progress}%</span>
          </div>
          <div className="progress" style={{ height: '6px' }}>
            <div
              className={`progress-bar ${project.progress === 100 ? 'bg-success' : 'bg-primary'}`}
              style={{ width: `${project.progress}%` }}
            ></div>
          </div>
        </div>

        {/* Footer Button */}
        <Link
          to={`/projects/${project.id || project._id}`}
          className="btn btn-outline-primary btn-sm w-100 rounded-3 mt-auto d-flex align-items-center justify-content-center gap-1.5"
        >
          <span>Open Project Command Center</span>
          <i className="bi bi-arrow-right"></i>
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;
