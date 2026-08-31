import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  fetchProjectByIdApi,
  joinProjectApi,
  requestMentorshipApi,
  requestCollaborationApi,
  updateProjectProgressApi,
  completeProjectAndRecordImpactApi,
  fetchMatchmakingRecommendationsApi,
} from '../services/api';
import { ArrowLeft, MapPin, CheckCircle, Plus, Award, Building, Sparkles } from 'lucide-react';

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [recommendations, setRecommendations] = useState<any>(null);

  // Modals & Action States
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [showMentorModal, setShowMentorModal] = useState(false);
  const [showCollabModal, setShowCollabModal] = useState(false);
  const [showImpactModal, setShowImpactModal] = useState(false);

  // Form Inputs
  const [joinMessage, setJoinMessage] = useState('');
  const [collabOffer, setCollabOffer] = useState('');
  const [impactBeneficiaries, setImpactBeneficiaries] = useState(2500);
  const [impactCostSaved, setImpactCostSaved] = useState('₹45,000 / year');
  const [impactTimeSaved, setImpactTimeSaved] = useState('15 hours / week');
  const [impactDescription, setImpactDescription] = useState('');
  const [actionSuccess, setActionSuccess] = useState('');

  useEffect(() => {
    if (!id) return;
    setLoading(true);

    Promise.all([
      fetchProjectByIdApi(id),
      fetchMatchmakingRecommendationsApi({ projectId: id }).catch(() => null),
    ])
      .then(([projData, recsData]) => {
        setProject(projData);
        setRecommendations(recsData);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="py-12 text-center text-slate-600">
        <div className="spinner-border text-indigo-600 mb-3" role="status"></div>
        <div className="font-semibold text-sm">Loading Project Command Center...</div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="max-w-xl mx-auto py-16 text-center">
        <div className="alert alert-warning mb-4">Project not found or removed.</div>
        <button className="btn btn-outline-primary" onClick={() => navigate('/challenges')}>Back to Marketplace</button>
      </div>
    );
  }

  const handleToggleMilestone = async (mIndex: number) => {
    const updatedMilestones = project.milestones.map((m: any, i: number) =>
      i === mIndex ? { ...m, completed: !m.completed } : m
    );

    const completedCount = updatedMilestones.filter((m: any) => m.completed).length;
    const newProgress = Math.round((completedCount / updatedMilestones.length) * 100);

    try {
      const res = await updateProjectProgressApi(project.id || project._id, {
        progress: newProgress,
        milestones: updatedMilestones,
      });
      setProject(res.project);
    } catch (err: any) {
      alert(err.message || 'Failed to update milestone');
    }
  };

  const handleJoinSubmit = async () => {
    try {
      const res = await joinProjectApi(project.id || project._id, {
        studentId: user?.id || 's1',
        name: user?.name || 'Student Lead',
        email: user?.email || 'student@university.edu',
        skills: user?.skills || ['React', 'IoT'],
        department: user?.department || 'CSE',
        message: joinMessage,
      });
      setProject(res.project);
      setShowJoinModal(false);
      setActionSuccess('Your request to join this project has been submitted!');
    } catch (err: any) {
      alert(err.message || 'Join request failed');
    }
  };

  const handleMentorSubmit = async (facultyId: string, facultyName: string) => {
    try {
      const res = await requestMentorshipApi(project.id || project._id, { facultyId, facultyName });
      setProject(res.project);
      setShowMentorModal(false);
      setActionSuccess(`Mentorship request sent to ${facultyName}!`);
    } catch (err: any) {
      alert(err.message || 'Mentorship request failed');
    }
  };

  const handleCollabSubmit = async () => {
    try {
      const res = await requestCollaborationApi(project.id || project._id, {
        partnerId: user?.id || 'ind1',
        companyName: user?.companyName || user?.organization || 'Industry Partner',
        offerDetails: collabOffer || 'Technical Mentorship & Hardware Sponsorship',
      });
      setProject(res.project);
      setShowCollabModal(false);
      setActionSuccess('Industry collaboration offer submitted successfully!');
    } catch (err: any) {
      alert(err.message || 'Collaboration request failed');
    }
  };

  const handleImpactSubmit = async () => {
    try {
      const res = await completeProjectAndRecordImpactApi(project.id || project._id, {
        description: impactDescription || 'Full system deployed and verified in community.',
        beneficiaries: impactBeneficiaries,
        costSaved: impactCostSaved,
        timeSaved: impactTimeSaved,
        impact: 'Direct social & technological impact delivered.',
      });
      setProject(res.project);
      setShowImpactModal(false);
      setActionSuccess('Project marked COMPLETED and Challenge marked SOLVED!');
    } catch (err: any) {
      alert(err.message || 'Impact recording failed');
    }
  };

  return (
    <div className="py-8 bg-mesh min-h-screen">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Notification Alert */}
        {actionSuccess && (
          <div className="p-4 mb-6 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-2">
              <CheckCircle size={18} className="text-emerald-600" />
              <span>{actionSuccess}</span>
            </div>
            <button className="text-slate-400 hover:text-slate-600 font-bold" onClick={() => setActionSuccess('')}>✕</button>
          </div>
        )}

        {/* Navigation Breadcrumb */}
        <div className="flex justify-between items-center mb-4">
          <Link to="/challenges" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors text-decoration-none">
            <ArrowLeft size={14} /> Back to Marketplace
          </Link>
          <span className={`text-xs font-bold px-3 py-1 rounded-full border ${
            project.status === 'COMPLETED' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-indigo-50 text-indigo-700 border-indigo-200'
          }`}>
            {project.status}
          </span>
        </div>

        {/* Project Header Card */}
        <div className="saas-card p-6 md:p-8 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div>
              <span className="badge-category mb-2 inline-block">{project.category}</span>
              <h1 className="text-2xl md:text-3xl font-black text-slate-900 mb-2">{project.title}</h1>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 font-medium">
                <span>🏛️ {project.universityName || 'IIT Madras'}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><MapPin size={13} />{project.location}</span>
              </div>
            </div>

            <div className="text-right bg-indigo-50/50 border border-indigo-100 rounded-xl p-3.5">
              <div className="text-xs text-slate-500 font-medium">AI Match Score</div>
              <div className="text-3xl font-black text-indigo-600">{project.aiMatchScore || 94}%</div>
            </div>
          </div>

          <p className="text-slate-600 text-sm leading-relaxed mb-6">{project.description}</p>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between items-center text-xs font-bold mb-1.5">
              <span className="text-slate-700">Project Progress</span>
              <span className="text-indigo-600">{project.progress}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${project.progress === 100 ? 'bg-emerald-500' : 'bg-indigo-600'}`}
                style={{ width: `${project.progress}%` }}
              ></div>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex flex-wrap gap-2.5 pt-4 border-t border-slate-100">
            <button className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm flex items-center gap-1.5" onClick={() => setShowJoinModal(true)}>
              <Plus size={14} /> Join Team
            </button>
            <button className="px-4 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg flex items-center gap-1.5" onClick={() => setShowMentorModal(true)}>
              <Award size={14} /> Request Mentorship
            </button>
            <button className="px-4 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg flex items-center gap-1.5" onClick={() => setShowCollabModal(true)}>
              <Building size={14} /> Sponsor / Collaborate
            </button>
            {project.progress < 100 && (
              <button className="px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm ml-auto flex items-center gap-1.5" onClick={() => setShowImpactModal(true)}>
                <Sparkles size={14} /> Complete & Record Impact
              </button>
            )}
          </div>
        </div>

        {/* 2 Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            
            {/* Milestones */}
            <div className="saas-card p-6">
              <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
                <i className="bi bi-list-check text-indigo-600"></i> Project Milestones
              </h3>
              <div className="space-y-2.5">
                {project.milestones?.map((m: any, i: number) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-100 rounded-xl">
                    <input
                      type="checkbox"
                      className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 h-4 w-4"
                      checked={m.completed}
                      onChange={() => handleToggleMilestone(i)}
                    />
                    <span className={`text-xs font-medium flex-1 ${m.completed ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                      {m.title}
                    </span>
                    {m.dueDate && (
                      <span className="text-[10px] font-semibold text-slate-500 bg-white border border-slate-200 px-2 py-0.5 rounded">
                        Due {m.dueDate}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Team Roster */}
            <div className="saas-card p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-base font-bold text-slate-900">Student Team Roster</h3>
                <span className="text-xs font-bold text-indigo-600 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-full">{project.students?.length || 0} Members</span>
              </div>
              <div className="space-y-2">
                {project.students?.map((s: any, i: number) => (
                  <div key={i} className="flex justify-between items-center p-3 bg-slate-50 border border-slate-100 rounded-xl">
                    <div>
                      <div className="font-bold text-slate-900 text-xs">{s.name}</div>
                      <div className="text-[11px] text-slate-500">{s.department || 'CSE'} • {s.email}</div>
                    </div>
                    <span className="text-xs font-semibold text-slate-700 bg-white border border-slate-200 px-2.5 py-1 rounded-lg">{s.roleInProject || 'Developer'}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          <div className="space-y-6">
            {/* Faculty Mentor */}
            <div className="saas-card p-5">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">Faculty Mentor</h4>
              {project.facultyMentorName ? (
                <div className="bg-purple-50/60 border border-purple-200 p-3.5 rounded-xl">
                  <div className="font-bold text-slate-900 text-xs">{project.facultyMentorName}</div>
                  <div className="text-[11px] text-slate-500">Academic Mentor • {project.universityName || 'IIT Madras'}</div>
                </div>
              ) : (
                <div className="text-xs text-slate-500">No mentor assigned yet. Click "Request Mentorship" to invite faculty.</div>
              )}
            </div>

            {/* Industry Partner */}
            <div className="saas-card p-5">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">Industry Partner</h4>
              {project.industryPartnerName ? (
                <div className="bg-emerald-50/60 border border-emerald-200 p-3.5 rounded-xl">
                  <div className="font-bold text-slate-900 text-xs">{project.industryPartnerName}</div>
                  <div className="text-[11px] text-slate-500">CSR Sponsor & Tech Partner</div>
                </div>
              ) : (
                <div className="text-xs text-slate-500">Open for corporate sponsorship & technical partnership.</div>
              )}
            </div>
          </div>
        </div>

        {/* MODALS */}
        {/* Join Modal */}
        {showJoinModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-lg w-full p-6">
              <div className="flex justify-between items-center pb-4 mb-4 border-b border-slate-100">
                <h3 className="font-bold text-lg text-slate-900">Join Project Team</h3>
                <button onClick={() => setShowJoinModal(false)} className="text-slate-400 hover:text-slate-600 font-bold">✕</button>
              </div>
              <textarea
                className="saas-input w-full mb-4"
                rows={3}
                placeholder="Briefly state your technical skills and how you will contribute..."
                value={joinMessage}
                onChange={e => setJoinMessage(e.target.value)}
              />
              <div className="flex justify-end gap-2">
                <button className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 rounded-lg" onClick={() => setShowJoinModal(false)}>Cancel</button>
                <button className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 rounded-lg" onClick={handleJoinSubmit}>Submit Application</button>
              </div>
            </div>
          </div>
        )}

        {/* Mentor Modal */}
        {showMentorModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-lg w-full p-6">
              <div className="flex justify-between items-center pb-4 mb-4 border-b border-slate-100">
                <h3 className="font-bold text-lg text-slate-900">Request Faculty Mentorship</h3>
                <button onClick={() => setShowMentorModal(false)} className="text-slate-400 hover:text-slate-600 font-bold">✕</button>
              </div>
              <div className="space-y-2 mb-4">
                {(recommendations?.matchedFaculty?.slice(0, 3) || [
                  { facultyId: 'f1', name: 'Dr. Ramesh Kumar', department: 'EEE', matchScore: 94 },
                  { facultyId: 'f2', name: 'Prof. Ananya Sen', department: 'CSE', matchScore: 89 },
                ]).map((f: any) => (
                  <div
                    key={f.facultyId}
                    className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl cursor-pointer flex justify-between items-center"
                    onClick={() => handleMentorSubmit(f.facultyId, f.name)}
                  >
                    <div>
                      <div className="font-bold text-slate-900 text-xs">{f.name}</div>
                      <div className="text-[11px] text-slate-500">{f.department}</div>
                    </div>
                    <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">{f.matchScore || 85}%</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-end">
                <button className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 rounded-lg" onClick={() => setShowMentorModal(false)}>Close</button>
              </div>
            </div>
          </div>
        )}

        {/* Collaborate Modal */}
        {showCollabModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-lg w-full p-6">
              <div className="flex justify-between items-center pb-4 mb-4 border-b border-slate-100">
                <h3 className="font-bold text-lg text-slate-900">Industry Collaboration Offer</h3>
                <button onClick={() => setShowCollabModal(false)} className="text-slate-400 hover:text-slate-600 font-bold">✕</button>
              </div>
              <textarea
                className="saas-input w-full mb-4"
                rows={3}
                placeholder="Specify CSR sponsorship, hardware grant, or technical mentorship details..."
                value={collabOffer}
                onChange={e => setCollabOffer(e.target.value)}
              />
              <div className="flex justify-end gap-2">
                <button className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 rounded-lg" onClick={() => setShowCollabModal(false)}>Cancel</button>
                <button className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 rounded-lg" onClick={handleCollabSubmit}>Send Collaboration Offer</button>
              </div>
            </div>
          </div>
        )}

        {/* Impact Modal */}
        {showImpactModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-lg w-full p-6 space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                <h3 className="font-bold text-lg text-slate-900">Complete Project & Record Impact</h3>
                <button onClick={() => setShowImpactModal(false)} className="text-slate-400 hover:text-slate-600 font-bold">✕</button>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1">Impact Summary</label>
                <input
                  type="text"
                  className="saas-input w-full"
                  placeholder="e.g. Deployed smart water sensors in 4 village tanks"
                  value={impactDescription}
                  onChange={e => setImpactDescription(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Beneficiaries</label>
                  <input
                    type="number"
                    className="saas-input w-full"
                    value={impactBeneficiaries}
                    onChange={e => setImpactBeneficiaries(Number(e.target.value))}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Cost Saved</label>
                  <input
                    type="text"
                    className="saas-input w-full"
                    value={impactCostSaved}
                    onChange={e => setImpactCostSaved(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Time Saved</label>
                  <input
                    type="text"
                    className="saas-input w-full"
                    value={impactTimeSaved}
                    onChange={e => setImpactTimeSaved(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-slate-100">
                <button className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 rounded-lg" onClick={() => setShowImpactModal(false)}>Cancel</button>
                <button className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 rounded-lg" onClick={handleImpactSubmit}>Record Impact & Resolve Challenge</button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
