import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { fetchProjectsApi, fetchChallengesApi, requestCollaborationApi } from '../../services/api';

const CARD_STYLE = { background: 'rgba(255,255,255,0.04)', borderRadius: '16px' };

export default function IndustryDashboard() {
  const { user } = useAuth();
  const [projects, setProjects] = useState<any[]>([]);
  const [challenges, setChallenges] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [collaboratingId, setCollaboratingId] = useState<string | null>(null);
  const [collabMsg, setCollabMsg] = useState('');

  useEffect(() => {
    Promise.all([
      fetchProjectsApi(),
      fetchChallengesApi(),
    ]).then(([projs, chals]) => {
      setProjects(projs || []);
      setChallenges(chals || []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="py-5 text-center text-muted">
        <div className="spinner-border text-warning mb-2" role="status"></div>
        <div className="small">Loading Industry Dashboard...</div>
      </div>
    );
  }

  const companyName = user?.companyName || user?.organization || 'Bosch India Solutions';
  const domains = user?.industryDomain || ['IoT', 'Smart Cities', 'CleanTech', 'AI'];
  const technologies = user?.technologies || ['Sensors', 'Cloud', 'Embedded Systems'];

  // Active collaborations = projects where this company is partner
  const activeCollabs = projects.filter(p =>
    p.industryPartnerName?.includes(companyName.split(' ')[0]) || p.industryPartnerId === user?.id
  );

  // AI-matched projects (by domain overlap)
  const matchedProjects = projects
    .filter(p => !activeCollabs.find(ac => ac.id === p.id))
    .map(p => {
      const domainScore = domains.filter((d: string) =>
        p.category?.toLowerCase().includes(d.toLowerCase()) ||
        p.technologies?.some((t: string) => t.toLowerCase().includes(d.toLowerCase()))
      ).length;
      const score = Math.min(97, 72 + domainScore * 6 + (p.aiMatchScore ? Math.floor(p.aiMatchScore / 15) : 5));
      return { ...p, matchScore: score };
    })
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 4);

  const relevantChallenges = challenges.filter(c =>
    domains.some((d: string) =>
      c.category?.toLowerCase().includes(d.toLowerCase()) ||
      c.title?.toLowerCase().includes(d.toLowerCase())
    )
  ).slice(0, 5);
  const displayChallenges = relevantChallenges.length > 0 ? relevantChallenges : challenges.slice(0, 4);

  const handleCollaborate = async (projectId: string, projectTitle: string) => {
    if (!user) return alert('Please log in');
    setCollaboratingId(projectId);
    try {
      await requestCollaborationApi(projectId, {
        partnerId: user.id,
        companyName,
        offerDetails: `CSR Sponsorship & Technology Partnership from ${companyName}`,
      });
      setCollabMsg(`✅ Collaboration request sent for "${projectTitle}"!`);
      // Add to active collabs
      const proj = projects.find(p => p.id === projectId || p._id === projectId);
      if (proj) {
        setProjects(prev => prev.map(p => (p.id === projectId || p._id === projectId) ? { ...p, industryPartnerName: companyName } : p));
      }
    } catch (e: any) {
      setCollabMsg(`❌ ${e.response?.data?.message || 'Failed to send collaboration request'}`);
    } finally {
      setCollaboratingId(null);
      setTimeout(() => setCollabMsg(''), 4000);
    }
  };

  return (
    <div className="py-2">
      {/* Industry Profile Banner */}
      <div className="card border-0 shadow-lg mb-4" style={CARD_STYLE}>
        <div className="card-body p-4">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div className="d-flex align-items-center gap-3">
              <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white fs-4"
                style={{ width: 52, height: 52, background: 'linear-gradient(135deg, #d97706, #f59e0b)', flexShrink: 0 }}>
                {companyName[0]}
              </div>
              <div>
                <span className="badge bg-warning bg-opacity-25 text-warning mb-1">🏢 Industry CSR & Technology Partner</span>
                <h4 className="text-light fw-bold mb-0">{companyName}</h4>
                <div className="text-muted small">
                  <i className="bi bi-briefcase me-1"></i>Corporate CSR &amp; R&D Sponsorship Division
                </div>
              </div>
            </div>
            <div className="d-flex flex-wrap gap-1">
              {domains.map((d: string) => (
                <span key={d} className="badge bg-primary bg-opacity-20 text-primary border border-primary border-opacity-25">{d}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="row g-3 mb-4">
        {[
          { label: 'Active Collaborations', value: activeCollabs.length, icon: 'bi-handshake', color: 'text-success', bg: 'rgba(74,222,128,0.10)' },
          { label: 'Recommended Projects', value: matchedProjects.length, icon: 'bi-diagram-3', color: 'text-primary', bg: 'rgba(96,165,250,0.10)' },
          { label: 'Relevant Challenges', value: displayChallenges.length, icon: 'bi-exclamation-diamond', color: 'text-warning', bg: 'rgba(251,191,36,0.10)' },
          { label: 'Social Impact Focus', value: domains.length + ' domains', icon: 'bi-globe', color: 'text-info', bg: 'rgba(34,211,238,0.10)' },
        ].map(stat => (
          <div key={stat.label} className="col-6 col-md-3">
            <div className="card border-0 p-3 h-100" style={{ background: stat.bg, borderRadius: '14px' }}>
              <div className="d-flex justify-content-between align-items-center mb-1">
                <span className="text-muted small">{stat.label}</span>
                <i className={`bi ${stat.icon} ${stat.color}`}></i>
              </div>
              <div className={`fw-black fs-3 ${stat.color}`}>{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Flash message */}
      {collabMsg && (
        <div className={`alert border-0 mb-4 ${collabMsg.startsWith('✅') ? 'alert-success' : 'alert-danger'}`}>
          {collabMsg}
        </div>
      )}

      <div className="row g-4">
        {/* LEFT */}
        <div className="col-lg-7">

          {/* AI-Matched Projects */}
          <div className="card border-0 mb-4" style={CARD_STYLE}>
            <div className="card-body p-4">
              <div className="d-flex align-items-center gap-2 mb-3">
                <span className="badge bg-purple bg-opacity-25 text-purple" style={{ fontSize: '0.7rem' }}>
                  <i className="bi bi-stars me-1"></i>AI MATCH
                </span>
                <h5 className="text-light fw-bold mb-0">University Projects Seeking CSR Partnership</h5>
              </div>
              {matchedProjects.length === 0 ? (
                <div className="text-muted small py-3 text-center">No unsponsored projects available at the moment.</div>
              ) : (
                <div className="vstack gap-3">
                  {matchedProjects.map(p => (
                    <div key={p.id || p._id} className="p-3 rounded-3" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <div>
                          <Link to={`/projects/${p.id || p._id}`} className="text-light fw-bold text-decoration-none small">
                            {p.title}
                          </Link>
                          <div className="text-muted" style={{ fontSize: '0.72rem' }}>
                            {p.universityName || 'IIT Madras'} &bull; {p.category} &bull; {p.students?.length || 0} students
                          </div>
                        </div>
                        <span className="badge bg-success bg-opacity-25 text-success fw-bold">{p.matchScore}% Match</span>
                      </div>
                      <div className="progress mb-3" style={{ height: '4px' }}>
                        <div className="progress-bar bg-warning" style={{ width: `${p.progress}%` }}></div>
                      </div>
                      <div className="d-flex gap-2">
                        <Link to={`/projects/${p.id || p._id}`} className="btn btn-outline-light btn-sm py-0 px-2" style={{ fontSize: '0.72rem' }}>
                          View Project
                        </Link>
                        <button
                          className="btn btn-warning btn-sm py-0 px-2"
                          style={{ fontSize: '0.72rem' }}
                          disabled={collaboratingId === (p.id || p._id)}
                          onClick={() => handleCollaborate(p.id || p._id, p.title)}
                        >
                          {collaboratingId === (p.id || p._id) ? '...' : '🤝 Collaborate'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Active Collaborations */}
          {activeCollabs.length > 0 && (
            <div className="card border-0" style={CARD_STYLE}>
              <div className="card-body p-4">
                <h6 className="text-light fw-bold mb-3">
                  <i className="bi bi-handshake me-2 text-success"></i>Active Collaborations ({activeCollabs.length})
                </h6>
                <div className="vstack gap-2">
                  {activeCollabs.map(p => (
                    <div key={p.id || p._id} className="p-3 rounded-3 d-flex justify-content-between align-items-center" style={{ background: 'rgba(74,222,128,0.06)', border: '1px solid rgba(74,222,128,0.15)' }}>
                      <div>
                        <Link to={`/projects/${p.id || p._id}`} className="text-light fw-semibold text-decoration-none small">{p.title}</Link>
                        <div className="text-muted" style={{ fontSize: '0.72rem' }}>{p.universityName} &bull; {p.progress}% complete</div>
                      </div>
                      <span className="badge bg-success">Sponsored</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT */}
        <div className="col-lg-5">

          {/* Relevant Challenges */}
          <div className="card border-0 mb-4" style={CARD_STYLE}>
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="text-light fw-bold mb-0">
                  <i className="bi bi-globe me-2 text-info"></i>High Impact Challenges
                </h6>
                <Link to="/challenges" className="btn btn-outline-secondary btn-sm py-0 px-2" style={{ fontSize: '0.72rem' }}>View All</Link>
              </div>
              <div className="vstack gap-2">
                {displayChallenges.map(c => (
                  <div key={c.id || c._id} className="d-flex align-items-center justify-content-between gap-2 p-2 rounded-3" style={{ background: 'rgba(255,255,255,0.02)' }}>
                    <div>
                      <Link to={`/challenges/${c.id || c._id}`} className="text-light text-decoration-none small fw-semibold">
                        {c.title.length > 40 ? c.title.slice(0, 40) + '...' : c.title}
                      </Link>
                      <div className="text-muted" style={{ fontSize: '0.7rem' }}>{c.category} &bull; {c.location}</div>
                    </div>
                    <span className={`badge shrink-0 ${c.priority === 'CRITICAL' ? 'bg-danger' : c.priority === 'HIGH' ? 'bg-warning text-dark' : 'bg-secondary'}`} style={{ fontSize: '0.6rem' }}>
                      {c.priority}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Technology Profile */}
          <div className="card border-0" style={CARD_STYLE}>
            <div className="card-body p-4">
              <h6 className="text-light fw-bold mb-3">
                <i className="bi bi-cpu me-2 text-warning"></i>Technology Portfolio
              </h6>
              <div className="text-muted small fw-semibold mb-2">Tech Stack</div>
              <div className="d-flex flex-wrap gap-1 mb-3">
                {technologies.map((t: string) => (
                  <span key={t} className="badge bg-primary bg-opacity-20 text-primary">{t}</span>
                ))}
              </div>
              <div className="text-muted small fw-semibold mb-2">CSR Focus Domains</div>
              <div className="d-flex flex-wrap gap-1">
                {domains.map((d: string) => (
                  <span key={d} className="badge bg-warning bg-opacity-20 text-warning">{d}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
