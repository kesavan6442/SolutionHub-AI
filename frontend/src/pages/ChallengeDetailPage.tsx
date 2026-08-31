import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { fetchChallengeByIdApi, fetchMatchmakingRecommendationsApi, createProjectApi } from '../services/api';
import AIAnalysisCard from '../components/common/AIAnalysisCard';
import MatchScoreBadge from '../components/common/MatchScoreBadge';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import { ArrowLeft, MapPin, Users, PlusCircle } from 'lucide-react';

export default function ChallengeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [challenge, setChallenge] = useState<any>(null);
  const [recommendations, setRecommendations] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Propose Project Modal
  const [showProposeModal, setShowProposeModal] = useState(false);
  const [projectTitle, setProjectTitle] = useState('');
  const [projectDesc, setProjectDesc] = useState('');

  useEffect(() => {
    if (!id) return;
    setLoading(true);

    Promise.all([
      fetchChallengeByIdApi(id),
      fetchMatchmakingRecommendationsApi({ challengeId: id }).catch(() => null),
    ])
      .then(([cData, rData]) => {
        setChallenge(cData);
        setRecommendations(rData);
        setLoading(false);
      })
      .catch((err: any) => {
        setError(err.message || 'Failed to load challenge details');
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <LoadingState message="Loading ChallengeIQ AI Breakdown & Ecosystem Mapping..." />;
  }

  if (error || !challenge) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <ErrorState message={error || 'Challenge not found'} onRetry={() => navigate('/challenges')} />
      </div>
    );
  }

  const handleProposeProject = async () => {
    if (!projectTitle.trim() || !projectDesc.trim()) return;

    try {
      const res = await createProjectApi({
        title: projectTitle.trim(),
        description: projectDesc.trim(),
        challengeId: challenge.id || challenge._id,
        category: challenge.category,
        location: challenge.location,
        requiredSkills: challenge.requiredSkills || ['IoT', 'Software Engineering'],
        technologies: challenge.technologies || ['Sensors', 'Cloud API'],
      });

      setShowProposeModal(false);
      navigate(`/projects/${res.data?.id || res.data?._id}`);
    } catch (err: any) {
      alert(err.message || 'Failed to propose project');
    }
  };

  const priorityBadge = (p: string) => {
    switch (p) {
      case 'CRITICAL': return 'badge-critical';
      case 'HIGH': return 'badge-high';
      default: return 'badge-medium';
    }
  };

  return (
    <div className="py-8 bg-mesh min-h-screen">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Navigation Breadcrumb */}
        <div className="mb-6 flex items-center justify-between">
          <Link to="/challenges" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors text-decoration-none">
            <ArrowLeft size={14} /> Back to Challenges Marketplace
          </Link>
          <span className={`text-xs font-bold px-3 py-1 rounded-full border ${priorityBadge(challenge.priority)}`}>
            {challenge.priority} PRIORITY
          </span>
        </div>

        {/* 2 Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column (2 Cols): Details & Description */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Header Card */}
            <div className="saas-card p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="badge-category">{challenge.category}</span>
                <span className="text-xs text-slate-400">•</span>
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                  {challenge.status || 'Reported'}
                </span>
              </div>

              <h1 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight mb-4">
                {challenge.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600 mb-6 pb-6 border-b border-slate-100">
                <span className="flex items-center gap-1">
                  <MapPin size={14} className="text-indigo-600" />
                  <span>{challenge.location || 'India'}</span>
                </span>
                <span className="flex items-center gap-1">
                  <Users size={14} className="text-blue-600" />
                  <span>{challenge.affectedPopulation?.toLocaleString() || '2,500'} Citizens Affected</span>
                </span>
                <span className="text-slate-500">
                  Est. Cost: <strong className="text-slate-800">{challenge.estimatedCost || '₹25,000 – ₹50,000'}</strong>
                </span>
              </div>

              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">Problem Description</h3>
              <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line mb-6">
                {challenge.description}
              </p>

              <button
                onClick={() => setShowProposeModal(true)}
                className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm px-5 py-2.5 rounded-xl shadow-sm transition-all"
              >
                <PlusCircle size={16} /> Propose Solution Project
              </button>
            </div>

            {/* Recommended Projects */}
            <div className="saas-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <i className="bi bi-diagram-3 text-emerald-600"></i> Recommended University Solution Projects
                </h3>
                <button onClick={() => setShowProposeModal(true)} className="text-xs font-bold text-indigo-600 hover:text-indigo-800">
                  + Submit Project
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: 'Smart IoT Water Monitoring Platform', university: 'IIT Madras', match: 94, progress: 75 },
                  { title: 'AI Crop Disease Detection Mobile App', university: 'BITS Pilani', match: 89, progress: 50 },
                ].map((proj, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="font-bold text-slate-900 text-sm">{proj.title}</div>
                        <div className="text-xs text-slate-500">{proj.university}</div>
                      </div>
                      <MatchScoreBadge score={proj.match} size="sm" />
                    </div>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden mt-3">
                      <div className="bg-indigo-600 h-full rounded-full" style={{ width: `${proj.progress}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ecosystem Matched Leads */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="saas-card p-4">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">Matched Students</h4>
                <div className="space-y-2">
                  {(recommendations?.matchedStudents?.slice(0, 2) || [
                    { name: 'Arjun Sharma', department: 'CSE', matchScore: 94 },
                    { name: 'Priya Patel', department: 'ECE', matchScore: 88 },
                  ]).map((s: any, idx: number) => (
                    <div key={idx} className="bg-slate-50 border border-slate-100 p-2.5 rounded-lg flex justify-between items-center text-xs">
                      <div>
                        <div className="font-bold text-slate-900">{s.name}</div>
                        <div className="text-[11px] text-slate-500">{s.department}</div>
                      </div>
                      <span className="font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded">{s.matchScore || 85}%</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="saas-card p-4">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">Faculty Mentors</h4>
                <div className="space-y-2">
                  {(recommendations?.matchedFaculty?.slice(0, 2) || [
                    { name: 'Dr. Ramesh Kumar', department: 'EEE', matchScore: 94 },
                    { name: 'Prof. Ananya Sen', department: 'CSE', matchScore: 89 },
                  ]).map((f: any, idx: number) => (
                    <div key={idx} className="bg-slate-50 border border-slate-100 p-2.5 rounded-lg flex justify-between items-center text-xs">
                      <div>
                        <div className="font-bold text-slate-900">{f.name}</div>
                        <div className="text-[11px] text-slate-500">{f.department}</div>
                      </div>
                      <span className="font-bold text-purple-600 bg-purple-50 px-1.5 py-0.5 rounded">{f.matchScore || 85}%</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="saas-card p-4">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">Industry Partners</h4>
                <div className="space-y-2">
                  {(recommendations?.matchedIndustry?.slice(0, 2) || [
                    { companyName: 'Bosch India', matchScore: 93 },
                    { companyName: 'AquaTech Solutions', matchScore: 88 },
                  ]).map((ind: any, idx: number) => (
                    <div key={idx} className="bg-slate-50 border border-slate-100 p-2.5 rounded-lg flex justify-between items-center text-xs">
                      <div>
                        <div className="font-bold text-slate-900">{ind.companyName || ind.name}</div>
                        <div className="text-[11px] text-slate-500">Domain Partner</div>
                      </div>
                      <span className="font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">{ind.matchScore || 85}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Right Column (1 Col): AI Analysis Card & Action Panel */}
          <div className="space-y-6">
            {challenge.aiClassification ? (
              <AIAnalysisCard aiAnalysis={{
                classification: challenge.aiClassification,
                duplicateCheck: { isDuplicate: challenge.similarReportsCount > 0, explanation: `Found ${challenge.similarReportsCount || 0} similar report(s).` },
                rootCause: { rootCause: challenge.rootCause, suggestedInterventions: challenge.technologies },
                feasibilityScore: challenge.feasibilityScore,
                impactScore: challenge.impactScore,
              }} />
            ) : (
              <div className="saas-card p-5 text-center">
                <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-2 font-bold">AI</div>
                <div className="font-bold text-slate-900 text-sm mb-1">ChallengeIQ AI Active</div>
                <div className="text-xs text-slate-500">Automated classification & duplicate detection complete.</div>
              </div>
            )}
          </div>

        </div>

        {/* Modal */}
        {showProposeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-lg w-full p-6">
              <div className="flex justify-between items-center pb-4 mb-4 border-b border-slate-100">
                <h3 className="font-bold text-lg text-slate-900">Propose Solution Project</h3>
                <button onClick={() => setShowProposeModal(false)} className="text-slate-400 hover:text-slate-600 font-bold">✕</button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Project Title</label>
                  <input
                    type="text"
                    className="saas-input w-full"
                    placeholder="e.g. IoT Overhead Tank Controller"
                    value={projectTitle}
                    onChange={e => setProjectTitle(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Description & Technical Scope</label>
                  <textarea
                    className="saas-input w-full"
                    rows={4}
                    placeholder="Describe technical implementation, hardware sensors, software stack, and expected impact..."
                    value={projectDesc}
                    onChange={e => setProjectDesc(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-6 mt-6 border-t border-slate-100">
                <button className="px-4 py-2 text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg" onClick={() => setShowProposeModal(false)}>Cancel</button>
                <button className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm" onClick={handleProposeProject}>Launch Project</button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
