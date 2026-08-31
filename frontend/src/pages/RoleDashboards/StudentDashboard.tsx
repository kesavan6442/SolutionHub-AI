import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { fetchProjectsApi, fetchChallengesApi, fetchNotificationsApi, fetchMatchmakingRecommendationsApi, joinProjectApi } from '../../services/api';
import { GraduationCap, FolderCheck, AlertTriangle, Zap, Bell, ChevronRight, Plus } from 'lucide-react';

export default function StudentDashboard() {
  const { user } = useAuth();
  const [projects, setProjects] = useState<any[]>([]);
  const [challenges, setChallenges] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [_recommendations, setRecommendations] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [joiningId, setJoiningId] = useState<string | null>(null);
  const [joinMsg, setJoinMsg] = useState('');

  useEffect(() => {
    Promise.all([
      fetchProjectsApi(),
      fetchChallengesApi(),
      fetchNotificationsApi().catch(() => []),
    ]).then(([projData, chalData, notifData]) => {
      setProjects(projData || []);
      setChallenges(chalData || []);
      setNotifications(notifData || []);
      if (projData?.[0]?.id || projData?.[0]?._id) {
        const pid = projData[0].id || projData[0]._id;
        fetchMatchmakingRecommendationsApi({ projectId: pid })
          .then(r => setRecommendations(r))
          .catch(() => {});
      }
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="py-12 text-center text-slate-600">
        <div className="spinner-border text-indigo-600 mb-3" role="status"></div>
        <div className="font-semibold text-sm">Loading Student Workspace...</div>
      </div>
    );
  }

  const myProjects = projects.filter(p =>
    p.students?.some((s: any) => s.studentId === user?.id || s.email === user?.email)
  ).slice(0, 4);
  const displayProjects = myProjects.length > 0 ? myProjects : projects.slice(0, 3);

  const mySkills = user?.skills || [];
  const recommendedProjects = projects
    .filter(p => !myProjects.find(mp => mp.id === p.id))
    .map(p => {
      const skillMatch = p.requiredSkills?.filter((s: string) =>
        mySkills.some((ms: string) => ms.toLowerCase().includes(s.toLowerCase()) || s.toLowerCase().includes(ms.toLowerCase()))
      ).length || 0;
      const score = Math.min(98, 70 + skillMatch * 8 + 3);
      return { ...p, matchScore: score };
    })
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 4);

  const skillList = user?.skills?.length ? user.skills : ['Python', 'IoT', 'React', 'Machine Learning'];

  const handleJoin = async (projectId: string, projectTitle: string) => {
    if (!user) return alert('Please log in to join a project');
    setJoiningId(projectId);
    try {
      await joinProjectApi(projectId, {
        studentId: user.id,
        name: user.name,
        email: user.email,
        skills: user.skills || [],
        department: user.department || 'CSE',
        message: 'I would like to contribute my skills to this project.',
      });
      setJoinMsg(`✅ Join request sent for "${projectTitle}"! Awaiting approval.`);
    } catch (e: any) {
      setJoinMsg(`❌ ${e.response?.data?.message || 'Failed to send join request'}`);
    } finally {
      setJoiningId(null);
      setTimeout(() => setJoinMsg(''), 4000);
    }
  };

  return (
    <div className="space-y-6">

      {/* Student Banner */}
      <div className="saas-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center font-extrabold text-xl shadow-sm">
              {(user?.name || 'A')[0]}
            </div>
            <div>
              <span className="badge-category mb-1 inline-flex items-center gap-1">
                <GraduationCap size={12} /> Student Innovator
              </span>
              <h2 className="text-xl font-bold text-slate-900 mb-0.5">{user?.name || 'Arjun Sharma'}</h2>
              <div className="text-xs text-slate-500 font-medium">
                🏛️ {user?.institution || 'IIT Madras'} • {user?.department || 'CSE'} • Innovation Score: <strong className="text-emerald-600">{user?.innovationScore || 920} pts</strong>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {skillList.slice(0, 4).map((s: string) => (
              <span key={s} className="text-xs font-semibold text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-lg">{s}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'My Projects', value: displayProjects.length, icon: <FolderCheck size={20} className="text-indigo-600" />, bg: 'bg-indigo-50/50' },
          { label: 'Open Challenges', value: challenges.length, icon: <AlertTriangle size={20} className="text-amber-600" />, bg: 'bg-amber-50/50' },
          { label: 'My Skills', value: skillList.length, icon: <Zap size={20} className="text-emerald-600" />, bg: 'bg-emerald-50/50' },
          { label: 'Notifications', value: notifications.length, icon: <Bell size={20} className="text-purple-600" />, bg: 'bg-purple-50/50' },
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

      {joinMsg && (
        <div className={`p-4 rounded-xl text-xs font-semibold ${joinMsg.startsWith('✅') ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'}`}>
          {joinMsg}
        </div>
      )}

      {/* 2 Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Columns */}
        <div className="lg:col-span-7 space-y-6">

          {/* My Active Projects */}
          <div className="saas-card p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <FolderCheck size={18} className="text-indigo-600" /> My Projects ({displayProjects.length})
              </h3>
              <Link to="/challenges" className="text-xs font-bold text-indigo-600 hover:text-indigo-800">Browse Challenges</Link>
            </div>
            <div className="space-y-3">
              {displayProjects.map(p => (
                <div key={p.id || p._id} className="p-3.5 bg-slate-50 border border-slate-200/70 rounded-xl">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <Link to={`/projects/${p.id || p._id}`} className="font-bold text-slate-900 text-xs hover:text-indigo-600 text-decoration-none">
                        {p.title}
                      </Link>
                      <div className="text-[11px] text-slate-500">{p.category} • {p.universityName || 'IIT Madras'}</div>
                    </div>
                    <span className="text-xs font-bold text-indigo-600 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-full">{p.progress}% Done</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-indigo-600 h-full rounded-full" style={{ width: `${p.progress}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Recommended Projects */}
          <div className="saas-card p-6 border-indigo-200">
            <div className="flex items-center gap-2 mb-4">
              <span className="badge-category">AI Recommended</span>
              <h3 className="text-base font-bold text-slate-900">Projects Matching Your Skills</h3>
            </div>
            <div className="space-y-3">
              {recommendedProjects.map(p => (
                <div key={p.id || p._id} className="p-3.5 bg-slate-50 border border-slate-200/70 rounded-xl flex justify-between items-center gap-3">
                  <div>
                    <div className="font-bold text-slate-900 text-xs">{p.title}</div>
                    <div className="text-[11px] text-slate-500">
                      Skills: {p.requiredSkills?.slice(0, 3).join(' • ') || 'IoT, Python, AI'}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-bold text-purple-700 bg-purple-50 border border-purple-200 px-2 py-0.5 rounded-full">{p.matchScore}% Match</span>
                    <button
                      disabled={joiningId === (p.id || p._id)}
                      onClick={() => handleJoin(p.id || p._id, p.title)}
                      className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg shadow-2xs flex items-center gap-1"
                    >
                      <Plus size={12} /> {joiningId === (p.id || p._id) ? '...' : 'Join'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right 5 Columns */}
        <div className="lg:col-span-5 space-y-6">

          {/* Notifications */}
          <div className="saas-card p-5">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center justify-between">
              <span>Notifications</span>
              {notifications.length > 0 && <span className="bg-indigo-600 text-white text-[10px] px-1.5 py-0.5 rounded-full">{notifications.length}</span>}
            </h4>
            <div className="space-y-2">
              {notifications.slice(0, 4).map((n: any, i: number) => (
                <div key={i} className="p-2.5 bg-slate-50 border border-slate-100 rounded-lg text-xs">
                  <div className="font-bold text-slate-900 mb-0.5">{n.title}</div>
                  <div className="text-slate-500 text-[11px]">{n.message}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Relevant Challenges */}
          <div className="saas-card p-5">
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Challenges For You</h4>
              <Link to="/challenges" className="text-xs font-bold text-indigo-600 flex items-center gap-0.5">View All <ChevronRight size={13} /></Link>
            </div>
            <div className="space-y-2">
              {challenges.slice(0, 5).map(c => (
                <div key={c.id || c._id} className="p-2.5 bg-slate-50 border border-slate-100 rounded-lg flex justify-between items-center text-xs">
                  <div>
                    <Link to={`/challenges/${c.id || c._id}`} className="font-bold text-slate-900 hover:text-indigo-600 text-decoration-none block">
                      {c.title.length > 32 ? c.title.slice(0, 32) + '...' : c.title}
                    </Link>
                    <div className="text-[11px] text-slate-500">{c.category}</div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-700 bg-white border border-slate-200 px-1.5 py-0.5 rounded">{c.priority}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
