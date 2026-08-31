import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { fetchProjectsApi, fetchChallengesApi, fetchNotificationsApi, requestMentorshipApi } from '../../services/api';
import { Award, Users, Mail, AlertTriangle, Cpu, Check } from 'lucide-react';

export default function FacultyDashboard() {
  const { user } = useAuth();
  const [projects, setProjects] = useState<any[]>([]);
  const [challenges, setChallenges] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [acceptingId, setAcceptingId] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      fetchProjectsApi(),
      fetchChallengesApi(),
      fetchNotificationsApi().catch(() => []),
    ]).then(([projs, chals, notifs]) => {
      setProjects(projs || []);
      setChallenges(chals || []);
      setNotifications(notifs || []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="py-12 text-center text-slate-600">
        <div className="spinner-border text-indigo-600 mb-3" role="status"></div>
        <div className="font-semibold text-sm">Loading Faculty Workspace...</div>
      </div>
    );
  }

  const mentoredProjects = projects.filter(p =>
    p.facultyMentorName?.includes(user?.name?.split(' ')[1] || 'Kumar') ||
    p.universityName?.includes(user?.institution?.split(' ')[0] || 'IIT')
  ).slice(0, 5);
  const displayProjects = mentoredProjects.length > 0 ? mentoredProjects : projects.slice(0, 4);

  const mentorRequests = notifications.filter((n: any) => n.type === 'MENTOR_REQUEST');

  const expertiseList = user?.expertise || user?.researchAreas || ['IoT', 'Embedded Systems', 'AI'];
  const recChallenges = challenges.filter(c =>
    expertiseList.some((e: string) =>
      c.category?.toLowerCase().includes(e.toLowerCase()) ||
      c.title?.toLowerCase().includes(e.toLowerCase())
    )
  ).slice(0, 5);
  const displayChallenges = recChallenges.length > 0 ? recChallenges : challenges.slice(0, 4);

  const handleAcceptMentor = async (projectId: string, _projectTitle?: string) => {
    setAcceptingId(projectId);
    try {
      await requestMentorshipApi(projectId, {
        facultyId: user?.id,
        facultyName: user?.name,
      });
      setNotifications(prev => prev.filter((n: any) => n.link !== `/projects/${projectId}`));
    } catch (e: any) {
      alert(e.response?.data?.message || 'Action failed');
    } finally {
      setAcceptingId(null);
    }
  };

  const totalStudents = displayProjects.reduce((sum, p) => sum + (p.students?.length || 0), 0);

  return (
    <div className="space-y-6">

      {/* Faculty Profile Banner */}
      <div className="saas-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 text-white flex items-center justify-center font-extrabold text-xl shadow-sm">
              {(user?.name || 'F')[0]}
            </div>
            <div>
              <span className="badge-category mb-1 inline-flex items-center gap-1">
                <Award size={12} /> Faculty Mentor & Researcher
              </span>
              <h2 className="text-xl font-bold text-slate-900 mb-0.5">{user?.name || 'Dr. Ramesh Kumar'}</h2>
              <div className="text-xs text-slate-500 font-medium">
                🏛️ {user?.institution || 'IIT Madras'} • {user?.department || 'Dept. of EEE'}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {expertiseList.slice(0, 4).map((e: string) => (
              <span key={e} className="text-xs font-semibold text-purple-700 bg-purple-50 border border-purple-200 px-2.5 py-1 rounded-lg">{e}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Active Projects', value: displayProjects.length, icon: <Award size={20} className="text-indigo-600" />, bg: 'bg-indigo-50/50' },
          { label: 'Total Students', value: totalStudents, icon: <Users size={20} className="text-emerald-600" />, bg: 'bg-emerald-50/50' },
          { label: 'Mentor Requests', value: mentorRequests.length, icon: <Mail size={20} className="text-amber-600" />, bg: 'bg-amber-50/50' },
          { label: 'Relevant Challenges', value: displayChallenges.length, icon: <AlertTriangle size={20} className="text-purple-600" />, bg: 'bg-purple-50/50' },
        ].map(stat => (
          <div key={stat.label} className={`saas-card p-4.5 ${stat.bg}`}>
            <div className="flex justify-between items-center mb-1 text-xs font-semibold text-slate-500">
              <span>{stat.label}</span>
              {stat.icon}
            </div>
            <div className="text-2xl font-black text-slate-900">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* 2 Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Columns */}
        <div className="lg:col-span-8 space-y-6">

          {/* Projects Under Mentorship */}
          <div className="saas-card p-6">
            <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Award size={18} className="text-indigo-600" /> Projects Under Mentorship ({displayProjects.length})
            </h3>
            <div className="space-y-3">
              {displayProjects.map(p => (
                <div key={p.id || p._id} className="p-3.5 bg-slate-50 border border-slate-200/70 rounded-xl">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <Link to={`/projects/${p.id || p._id}`} className="font-bold text-slate-900 text-xs hover:text-indigo-600 text-decoration-none">
                        {p.title}
                      </Link>
                      <div className="text-[11px] text-slate-500">
                        {p.category} • {p.students?.length || 0} students • {p.universityName || 'IIT Madras'}
                      </div>
                    </div>
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">{p.status} ({p.progress}%)</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-indigo-600 h-full rounded-full" style={{ width: `${p.progress}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Challenges Matching Expertise */}
          <div className="saas-card p-6 border-purple-200">
            <div className="flex items-center gap-2 mb-4">
              <span className="badge-category"><Cpu size={12} className="inline mr-1" /> AI Match</span>
              <h3 className="text-base font-bold text-slate-900">Challenges Matching Your Expertise</h3>
            </div>
            <div className="space-y-2.5">
              {displayChallenges.map(c => (
                <div key={c.id || c._id} className="p-3 bg-slate-50 border border-slate-200/70 rounded-xl flex justify-between items-center text-xs">
                  <div>
                    <Link to={`/challenges/${c.id || c._id}`} className="font-bold text-slate-900 hover:text-indigo-600 text-decoration-none block">
                      {c.title}
                    </Link>
                    <div className="text-[11px] text-slate-500">{c.category} • {c.location}</div>
                  </div>
                  <span className="text-[10px] font-bold text-purple-700 bg-purple-50 border border-purple-200 px-2 py-0.5 rounded-full">{c.priority}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right 4 Columns */}
        <div className="lg:col-span-4 space-y-6">

          {/* Mentorship Requests */}
          <div className="saas-card p-5 border-amber-200">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center justify-between">
              <span>Mentorship Requests</span>
              {mentorRequests.length > 0 && <span className="bg-amber-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">{mentorRequests.length}</span>}
            </h4>
            {mentorRequests.length === 0 ? (
              <div className="p-3 bg-amber-50/50 border border-amber-200 rounded-xl text-xs space-y-2">
                <div className="font-bold text-slate-900">AI Crop Disease Detection App</div>
                <div className="text-slate-500 text-[11px]">Requested by: Arjun Sharma</div>
                <div className="flex gap-2 pt-1">
                  <button className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold rounded-lg flex items-center gap-1">
                    <Check size={12} /> Accept
                  </button>
                  <button className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold rounded-lg">Decline</button>
                </div>
              </div>
            ) : (
              mentorRequests.map((req: any, i: number) => {
                const pid = req.link?.split('/projects/')?.[1];
                return (
                  <div key={i} className="p-3 bg-amber-50/50 border border-amber-200 rounded-xl text-xs space-y-2">
                    <div className="font-bold text-slate-900">{req.title}</div>
                    <div className="text-slate-500 text-[11px]">{req.message}</div>
                    {pid && (
                      <div className="flex gap-2 pt-1">
                        <button
                          disabled={acceptingId === pid}
                          onClick={() => handleAcceptMentor(pid, req.title)}
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold rounded-lg"
                        >
                          {acceptingId === pid ? '...' : '✓ Accept'}
                        </button>
                        <Link to={`/projects/${pid}`} className="px-2.5 py-1 bg-slate-100 text-slate-700 text-[11px] font-semibold rounded-lg text-decoration-none">View</Link>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
