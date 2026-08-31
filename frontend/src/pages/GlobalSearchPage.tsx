import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchChallengesApi, fetchProjectsApi, fetchUniversitiesApi, fetchAdminUsers } from '../services/api';
import { Search, MapPin, Building, Users, AlertTriangle, FolderCheck } from 'lucide-react';

export default function GlobalSearchPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'challenges' | 'projects' | 'universities' | 'people'>('all');

  const [challenges, setChallenges] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [universities, setUniversities] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetchChallengesApi(),
      fetchProjectsApi(),
      fetchUniversitiesApi(),
      fetchAdminUsers().catch(() => []),
    ]).then(([chals, projs, unis, usrList]) => {
      setChallenges(chals || []);
      setProjects(projs || []);
      setUniversities(unis || []);
      setUsers(usrList || []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const query = searchTerm.toLowerCase().trim();

  const filteredChallenges = challenges.filter(c => {
    const matchesSearch = !query || c.title?.toLowerCase().includes(query) || c.description?.toLowerCase().includes(query);
    const matchesCat = !categoryFilter || c.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const filteredProjects = projects.filter(p => {
    const matchesSearch = !query || p.title?.toLowerCase().includes(query) || p.description?.toLowerCase().includes(query);
    const matchesCat = !categoryFilter || p.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const filteredUniversities = universities.filter(u =>
    !query || u.name?.toLowerCase().includes(query) || u.location?.toLowerCase().includes(query)
  );

  const filteredPeople = users.filter(u =>
    !query || u.name?.toLowerCase().includes(query) || u.email?.toLowerCase().includes(query) || u.role?.toLowerCase().includes(query)
  );

  if (loading) {
    return (
      <div className="py-12 text-center text-slate-600">
        <div className="spinner-border text-indigo-600 mb-3" role="status"></div>
        <div className="font-semibold text-sm">Searching SolutionHub Ecosystem...</div>
      </div>
    );
  }

  const totalResults = filteredChallenges.length + filteredProjects.length + filteredUniversities.length + filteredPeople.length;

  return (
    <div className="py-10 bg-mesh min-h-screen">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 mb-3">
            <Search size={14} className="text-indigo-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
              Global Ecosystem Search
            </span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 mb-2">
            Find Challenges, Projects, Universities & Experts
          </h1>
          <p className="text-slate-600 text-sm max-w-xl mx-auto">
            Search across India's largest societal innovation database with instant AI filtering.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="saas-card p-4 md:p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 relative">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                className="saas-input w-full pl-10"
                placeholder="Search by title, keyword, skill, university, or technology..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <select
                className="saas-input w-full cursor-pointer"
                value={categoryFilter}
                onChange={e => setCategoryFilter(e.target.value)}
              >
                <option value="">All Categories</option>
                <option value="Water Management">Water Management</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Agriculture">Agriculture</option>
                <option value="Education">Education</option>
                <option value="Waste Management">Waste Management</option>
                <option value="Public Safety">Public Safety</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-6 border-b border-slate-200 pb-3">
          {[
            { id: 'all', label: `All Results (${totalResults})` },
            { id: 'challenges', label: `Challenges (${filteredChallenges.length})` },
            { id: 'projects', label: `Projects (${filteredProjects.length})` },
            { id: 'universities', label: `Universities (${filteredUniversities.length})` },
            { id: 'people', label: `People (${filteredPeople.length})` },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Results Section */}
        {totalResults === 0 ? (
          <div className="saas-card p-12 text-center">
            <Search size={32} className="text-slate-400 mx-auto mb-3" />
            <h3 className="font-bold text-slate-900 text-base mb-1">No Matching Results Found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">Try searching for broader keywords like "Water", "IoT", "IIT Madras", or clear filters.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Challenges */}
            {(activeTab === 'all' || activeTab === 'challenges') && filteredChallenges.length > 0 && (
              <div className="saas-card p-6">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <AlertTriangle size={16} className="text-amber-500" />
                  Societal Challenges ({filteredChallenges.length})
                </h3>
                <div className="divide-y divide-slate-100">
                  {filteredChallenges.map(c => (
                    <div key={c.id || c._id} className="py-3 flex justify-between items-center text-xs">
                      <div>
                        <Link to={`/challenges/${c.id || c._id}`} className="font-bold text-slate-900 hover:text-indigo-600 transition-colors text-sm text-decoration-none block mb-0.5">
                          {c.title}
                        </Link>
                        <div className="text-slate-500 font-medium flex items-center gap-2">
                          <span className="badge-category">{c.category}</span>
                          <span><MapPin size={12} className="inline mr-0.5 text-slate-400" />{c.location}</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">{c.priority}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Projects */}
            {(activeTab === 'all' || activeTab === 'projects') && filteredProjects.length > 0 && (
              <div className="saas-card p-6">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <FolderCheck size={16} className="text-emerald-600" />
                  Solution Projects ({filteredProjects.length})
                </h3>
                <div className="divide-y divide-slate-100">
                  {filteredProjects.map(p => (
                    <div key={p.id || p._id} className="py-3 flex justify-between items-center text-xs">
                      <div>
                        <Link to={`/projects/${p.id || p._id}`} className="font-bold text-slate-900 hover:text-indigo-600 transition-colors text-sm text-decoration-none block mb-0.5">
                          {p.title}
                        </Link>
                        <div className="text-slate-500 font-medium">
                          {p.category} • {p.universityName || 'IIT Madras'}
                        </div>
                      </div>
                      <span className="font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">{p.progress}% Progress</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Universities */}
            {(activeTab === 'all' || activeTab === 'universities') && filteredUniversities.length > 0 && (
              <div className="saas-card p-6">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Building size={16} className="text-indigo-600" />
                  Universities ({filteredUniversities.length})
                </h3>
                <div className="divide-y divide-slate-100">
                  {filteredUniversities.map(u => (
                    <div key={u.id || u._id} className="py-3 flex justify-between items-center text-xs">
                      <div>
                        <div className="font-bold text-slate-900 text-sm mb-0.5">{u.name}</div>
                        <div className="text-slate-500 font-medium">{u.location} • Code: {u.code}</div>
                      </div>
                      <span className="font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">NIRF Rank #{u.ranking}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* People */}
            {(activeTab === 'all' || activeTab === 'people') && filteredPeople.length > 0 && (
              <div className="saas-card p-6">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Users size={16} className="text-purple-600" />
                  People & Experts ({filteredPeople.length})
                </h3>
                <div className="divide-y divide-slate-100">
                  {filteredPeople.map(u => (
                    <div key={u.id || u._id} className="py-3 flex justify-between items-center text-xs">
                      <div>
                        <div className="font-bold text-slate-900 text-sm mb-0.5">{u.name}</div>
                        <div className="text-slate-500 font-medium">{u.email} • {u.institution || u.organization || 'N/A'}</div>
                      </div>
                      <span className="badge-category">{u.role}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
