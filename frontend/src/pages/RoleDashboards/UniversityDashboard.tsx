import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchProjectsApi, fetchChallengesApi, fetchAdminUsers } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const CARD_STYLE = { background: 'rgba(255,255,255,0.04)', borderRadius: '16px' };

export default function UniversityDashboard() {
  const { user } = useAuth();
  const [projects, setProjects] = useState<any[]>([]);
  const [challenges, setChallenges] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetchProjectsApi(),
      fetchChallengesApi(),
      fetchAdminUsers().catch(() => []),
    ]).then(([projs, chals, us]) => {
      setProjects(projs || []);
      setChallenges(chals || []);
      setUsers(us || []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="py-5 text-center text-muted">
        <div className="spinner-border text-success mb-2" role="status"></div>
        <div className="small">Loading University Dashboard...</div>
      </div>
    );
  }

  const uniName = user?.institution || 'IIT Madras';
  const uniProjects = projects.filter(p => p.universityName?.includes(uniName.split(' ')[0]));
  const displayProjects = uniProjects.length > 0 ? uniProjects : projects.slice(0, 5);

  const students = users.filter(u => u.role === 'STUDENT' && (u.institution?.includes(uniName.split(' ')[0]) || true));
  const faculty = users.filter(u => u.role === 'FACULTY' && (u.institution?.includes(uniName.split(' ')[0]) || true));
  const completedProjects = displayProjects.filter(p => p.status === 'COMPLETED').length;
  const industryPartners = [...new Set(displayProjects.filter(p => p.industryPartnerName).map(p => p.industryPartnerName))];

  return (
    <div className="py-2">
      {/* University Profile Banner */}
      <div className="card border-0 shadow-lg mb-4" style={CARD_STYLE}>
        <div className="card-body p-4">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div className="d-flex align-items-center gap-3">
              <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white fs-3"
                style={{ width: 56, height: 56, background: 'linear-gradient(135deg, #059669, #10b981)', flexShrink: 0 }}>
                🏛️
              </div>
              <div>
                <span className="badge bg-success bg-opacity-25 text-success mb-1">🏛️ University Admin</span>
                <h4 className="text-light fw-bold mb-0">{uniName}</h4>
                <div className="text-muted small">
                  <i className="bi bi-geo-alt me-1"></i>Innovation Ecosystem Command Center
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="row g-3 mb-4">
        {[
          { label: 'Students', value: students.length, icon: 'bi-people', color: 'text-primary', bg: 'rgba(96,165,250,0.10)' },
          { label: 'Faculty', value: faculty.length, icon: 'bi-person-badge', color: 'text-info', bg: 'rgba(34,211,238,0.10)' },
          { label: 'Active Projects', value: displayProjects.length, icon: 'bi-diagram-3', color: 'text-warning', bg: 'rgba(251,191,36,0.10)' },
          { label: 'Completed Projects', value: completedProjects, icon: 'bi-check-circle', color: 'text-success', bg: 'rgba(74,222,128,0.10)' },
          { label: 'Challenges Tackled', value: challenges.length, icon: 'bi-exclamation-diamond', color: 'text-danger', bg: 'rgba(248,113,113,0.10)' },
          { label: 'Industry Partners', value: industryPartners.length, icon: 'bi-building', color: 'text-purple', bg: 'rgba(139,92,246,0.10)' },
        ].map(stat => (
          <div key={stat.label} className="col-6 col-md-4 col-lg-2">
            <div className="card border-0 p-3 h-100" style={{ background: stat.bg, borderRadius: '14px' }}>
              <div className="d-flex justify-content-between align-items-center mb-1">
                <span className="text-muted" style={{ fontSize: '0.7rem' }}>{stat.label}</span>
                <i className={`bi ${stat.icon} ${stat.color}`} style={{ fontSize: '0.9rem' }}></i>
              </div>
              <div className={`fw-black fs-4 ${stat.color}`}>{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4">
        {/* LEFT: Projects */}
        <div className="col-lg-8">
          <div className="card border-0 mb-4" style={CARD_STYLE}>
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="text-light fw-bold mb-0">
                  <i className="bi bi-diagram-3 me-2 text-warning"></i>University Projects ({displayProjects.length})
                </h5>
              </div>
              <div className="table-responsive">
                <table className="table table-dark table-hover align-middle mb-0" style={{ fontSize: '0.82rem' }}>
                  <thead>
                    <tr className="text-muted">
                      <th>Project</th>
                      <th>Category</th>
                      <th>Students</th>
                      <th>Progress</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayProjects.map(p => (
                      <tr key={p.id || p._id}>
                        <td>
                          <Link to={`/projects/${p.id || p._id}`} className="text-light fw-semibold text-decoration-none">
                            {p.title.length > 35 ? p.title.slice(0, 35) + '...' : p.title}
                          </Link>
                        </td>
                        <td className="text-muted">{p.category}</td>
                        <td className="text-light">{p.students?.length || 0}</td>
                        <td style={{ width: '120px' }}>
                          <div className="d-flex align-items-center gap-2">
                            <div className="progress flex-grow-1" style={{ height: '5px' }}>
                              <div className={`progress-bar ${p.status === 'COMPLETED' ? 'bg-success' : 'bg-primary'}`} style={{ width: `${p.progress}%` }}></div>
                            </div>
                            <span className="text-muted" style={{ fontSize: '0.7rem', width: '30px' }}>{p.progress}%</span>
                          </div>
                        </td>
                        <td>
                          <span className={`badge ${p.status === 'COMPLETED' ? 'bg-success' : p.status === 'ACTIVE' ? 'bg-primary' : 'bg-secondary'} bg-opacity-20 text-${p.status === 'COMPLETED' ? 'success' : p.status === 'ACTIVE' ? 'primary' : 'muted'}`} style={{ fontSize: '0.65rem' }}>
                            {p.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Students & Faculty */}
          <div className="row g-3">
            <div className="col-md-6">
              <div className="card border-0 h-100" style={CARD_STYLE}>
                <div className="card-body p-4">
                  <h6 className="text-light fw-bold mb-3">
                    <i className="bi bi-people me-2 text-primary"></i>Students ({students.length})
                  </h6>
                  <div className="vstack gap-2">
                    {students.slice(0, 5).map((s: any, i: number) => (
                      <div key={i} className="d-flex align-items-center gap-2">
                        <div className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold"
                          style={{ width: 28, height: 28, background: 'rgba(96,165,250,0.3)', fontSize: '0.75rem', flexShrink: 0 }}>
                          {s.name[0]}
                        </div>
                        <div>
                          <div className="text-light small fw-semibold">{s.name}</div>
                          <div className="text-muted" style={{ fontSize: '0.68rem' }}>{s.department || 'CSE'}</div>
                        </div>
                      </div>
                    ))}
                    {students.length > 5 && <div className="text-muted small">+{students.length - 5} more students</div>}
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card border-0 h-100" style={CARD_STYLE}>
                <div className="card-body p-4">
                  <h6 className="text-light fw-bold mb-3">
                    <i className="bi bi-person-badge me-2 text-info"></i>Faculty ({faculty.length})
                  </h6>
                  <div className="vstack gap-2">
                    {faculty.slice(0, 5).map((f: any, i: number) => (
                      <div key={i} className="d-flex align-items-center gap-2">
                        <div className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold"
                          style={{ width: 28, height: 28, background: 'rgba(34,211,238,0.3)', fontSize: '0.75rem', flexShrink: 0 }}>
                          {f.name[0]}
                        </div>
                        <div>
                          <div className="text-light small fw-semibold">{f.name}</div>
                          <div className="text-muted" style={{ fontSize: '0.68rem' }}>{f.department || 'EEE'}</div>
                        </div>
                      </div>
                    ))}
                    {faculty.length > 5 && <div className="text-muted small">+{faculty.length - 5} more faculty</div>}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="col-lg-4">
          {/* Industry Partners */}
          <div className="card border-0 mb-4" style={CARD_STYLE}>
            <div className="card-body p-4">
              <h6 className="text-light fw-bold mb-3">
                <i className="bi bi-building me-2 text-purple"></i>Industry Partners ({industryPartners.length})
              </h6>
              {industryPartners.length === 0 ? (
                <div className="text-muted small">No active industry partnerships yet.</div>
              ) : (
                <div className="vstack gap-2">
                  {industryPartners.slice(0, 6).map((ip: any, i: number) => (
                    <div key={i} className="p-2 rounded-3 d-flex align-items-center gap-2" style={{ background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.15)' }}>
                      <i className="bi bi-building text-purple"></i>
                      <span className="text-light small fw-semibold">{ip}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Challenge Coverage */}
          <div className="card border-0" style={CARD_STYLE}>
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="text-light fw-bold mb-0">
                  <i className="bi bi-exclamation-diamond me-2 text-warning"></i>Open Challenges
                </h6>
                <Link to="/challenges" className="btn btn-outline-secondary btn-sm py-0 px-2" style={{ fontSize: '0.7rem' }}>Browse</Link>
              </div>
              <div className="vstack gap-2">
                {challenges.slice(0, 5).map(c => (
                  <div key={c.id || c._id} className="d-flex align-items-center justify-content-between gap-2">
                    <Link to={`/challenges/${c.id || c._id}`} className="text-light text-decoration-none small fw-semibold" style={{ lineHeight: 1.3 }}>
                      {c.title.length > 35 ? c.title.slice(0, 35) + '...' : c.title}
                    </Link>
                    <span className="badge bg-secondary bg-opacity-30 text-muted shrink-0" style={{ fontSize: '0.6rem' }}>{c.category}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
