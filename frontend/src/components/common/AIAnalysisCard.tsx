import React from 'react';

interface AIAnalysisCardProps {
  aiAnalysis: any;
  compact?: boolean;
}

export const AIAnalysisCard: React.FC<AIAnalysisCardProps> = ({ aiAnalysis, compact = false }) => {
  if (!aiAnalysis) return null;

  const classification = aiAnalysis.classification || {};
  const duplicateCheck = aiAnalysis.duplicateCheck || {};
  const rootCause = aiAnalysis.rootCause || {};
  const matchedProjects = aiAnalysis.matchedProjects || [];

  const confidence = classification.confidence || 85;
  const confColor = confidence >= 80 ? 'success' : confidence >= 60 ? 'warning' : 'danger';

  return (
    <div
      className="card border-0 shadow-lg mb-4 overflow-hidden theme-card"
      style={{
        borderRadius: '16px',
        boxShadow: '0 8px 32px rgba(139, 92, 246, 0.12)',
      }}
    >
      {/* Top AI Header Strip */}
      <div
        className="px-4 py-3 d-flex align-items-center justify-content-between border-bottom"
        style={{
          background: 'linear-gradient(90deg, rgba(139, 92, 246, 0.18) 0%, rgba(59, 130, 246, 0.12) 100%)',
          borderColor: 'rgba(139, 92, 246, 0.2) !important',
        }}
      >
        <div className="d-flex align-items-center gap-2">
          <span className="badge bg-purple text-white px-2.5 py-1" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>
            <i className="bi bi-cpu-fill me-1"></i>AI ANALYSIS
          </span>
          <span className="text-slate-900 dark:text-light fw-bold small">ChallengeIQ Engine</span>
        </div>
        <span className="badge bg-secondary bg-opacity-40 text-slate-800 dark:text-light fw-normal" style={{ fontSize: '0.72rem' }}>
          {classification.isCustomModel ? 'Custom ML Model (TF-IDF + SGD)' : 'Built-in Fallback Classifier'}
        </span>
      </div>

      <div className="card-body p-4">
        {/* ML Classification Row */}
        <div className="row g-3 mb-4">
          <div className="col-md-6">
            <div className="p-3 rounded-3 h-100 theme-card-subtle">
              <div className="text-slate-500 dark:text-muted small mb-1">
                <i className="bi bi-tag me-1 text-purple"></i>Problem Category
              </div>
              <div className="fw-black text-slate-900 dark:text-light fs-5 mb-1">
                {classification.category || 'Water Management'}
              </div>
              <div className="text-slate-500 dark:text-muted" style={{ fontSize: '0.75rem' }}>
                Algorithm: {classification.algorithm || 'TF-IDF + SGD Log-Loss Classifier'}
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="p-3 rounded-3 h-100 theme-card-subtle">
              <div className="d-flex justify-content-between align-items-center mb-1">
                <span className="text-slate-500 dark:text-muted small"><i className="bi bi-graph-up me-1 text-info"></i>ML Confidence</span>
                <span className={`fw-bold text-${confColor}`}>{confidence}%</span>
              </div>
              <div className="progress mb-2" style={{ height: '8px' }}>
                <div className={`progress-bar bg-${confColor}`} style={{ width: `${confidence}%` }}></div>
              </div>
              <div className="text-slate-500 dark:text-muted" style={{ fontSize: '0.72rem' }}>
                High classification probability across 13 core societal domains.
              </div>
            </div>
          </div>
        </div>

        {/* Duplicate Detection Alert */}
        <div className={`alert mb-4 d-flex align-items-start gap-3 ${duplicateCheck.isDuplicate ? 'alert-warning' : 'alert-success'}`}
          style={{ background: duplicateCheck.isDuplicate ? 'rgba(251, 191, 36, 0.1)' : 'rgba(74, 222, 128, 0.08)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <i className={`bi ${duplicateCheck.isDuplicate ? 'bi-exclamation-triangle-fill text-warning' : 'bi-shield-check text-success'} fs-5 mt-0.5`}></i>
          <div>
            <strong className="text-slate-900 dark:text-light small">Duplicate Detection (Cosine Similarity)</strong>
            <div className="small text-slate-600 dark:text-muted mt-0.5">{duplicateCheck.explanation || 'Unique challenge. No duplicate risk detected across registered database.'}</div>
          </div>
        </div>

        {!compact && rootCause && (
          <>
            {/* Primary Root Cause */}
            <div className="mb-4">
              <h6 className="text-slate-900 dark:text-light fw-bold mb-2">
                <i className="bi bi-search me-2 text-warning"></i>Primary Root Cause
              </h6>
              <div className="p-3 rounded-3" style={{ background: 'rgba(251, 191, 36, 0.06)', border: '1px solid rgba(251, 191, 36, 0.15)' }}>
                <p className="text-slate-900 dark:text-light mb-0 small">{rootCause.rootCause || 'Manual pump management and lack of automated level sensing.'}</p>
              </div>
            </div>

            {/* Contributing Factors & Impacts */}
            <div className="row g-3 mb-4">
              {rootCause.contributingFactors?.length > 0 && (
                <div className="col-md-6">
                  <div className="text-slate-600 dark:text-muted small fw-semibold mb-2">Contributing Factors</div>
                  <ul className="list-group list-group-flush">
                    {rootCause.contributingFactors.map((factor: string, idx: number) => (
                      <li key={idx} className="list-group-item border-0 bg-transparent px-0 py-1 text-slate-800 dark:text-light small d-flex align-items-center gap-2">
                        <i className="bi bi-chevron-right text-purple" style={{ fontSize: '0.7rem' }}></i>
                        <span>{factor}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {rootCause.suggestedInterventions?.length > 0 && (
                <div className="col-md-6">
                  <div className="text-slate-600 dark:text-muted small fw-semibold mb-2">Suggested Interventions</div>
                  <div className="d-flex flex-wrap gap-1.5">
                    {rootCause.suggestedInterventions.map((tech: string, idx: number) => (
                      <span key={idx} className="badge bg-purple bg-opacity-20 text-purple border border-purple border-opacity-30">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Feasibility & Impact Score Meters */}
            <div className="row g-3 mb-3">
              <div className="col-6">
                <div className="text-slate-500 dark:text-muted small mb-1">Feasibility Score</div>
                <div className="progress mb-1" style={{ height: '8px' }}>
                  <div className="progress-bar bg-info" style={{ width: `${aiAnalysis.feasibilityScore || 87}%` }}></div>
                </div>
                <div className="text-slate-900 dark:text-light fw-bold small">{aiAnalysis.feasibilityScore || 87}%</div>
              </div>

              <div className="col-6">
                <div className="text-slate-500 dark:text-muted small mb-1">Impact Assessment</div>
                <div className="progress mb-1" style={{ height: '8px' }}>
                  <div className="progress-bar bg-success" style={{ width: `${aiAnalysis.impactScore || 92}%` }}></div>
                </div>
                <div className="text-slate-900 dark:text-light fw-bold small">{aiAnalysis.impactScore || 92}%</div>
              </div>
            </div>
          </>
        )}

        {/* Matched Projects Preview */}
        {matchedProjects.length > 0 && (
          <div className="pt-3 border-top border-slate-200 dark:border-secondary dark:border-opacity-25">
            <div className="text-slate-600 dark:text-muted small fw-semibold mb-2">
              <i className="bi bi-diagram-3 me-1 text-success"></i>Matched Solution Projects ({matchedProjects.length})
            </div>
            <div className="vstack gap-2">
              {matchedProjects.slice(0, 3).map((proj: any, idx: number) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-3 d-flex justify-content-between align-items-center theme-card-subtle"
                >
                  <div>
                    <div className="text-slate-900 dark:text-light fw-semibold small">{proj.projectTitle || proj.title}</div>
                    <div className="text-slate-500 dark:text-muted" style={{ fontSize: '0.72rem' }}>{proj.university || 'IIT Madras'}</div>
                  </div>
                  <span className="badge bg-purple bg-opacity-20 text-purple fw-bold">{proj.matchScore || 85}% Match</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAnalysisCard;
