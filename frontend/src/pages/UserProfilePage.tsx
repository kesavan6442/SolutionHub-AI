import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateUserProfileApi } from '../services/api';
import { Save, CheckCircle2 } from 'lucide-react';

export default function UserProfilePage() {
  const { user } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [institution, setInstitution] = useState(user?.institution || user?.organization || '');
  const [department, setDepartment] = useState(user?.department || '');
  const [skillsText, setSkillsText] = useState((user?.skills || []).join(', '));
  const [bio, setBio] = useState(user?.location || 'Student innovator building AI solutions for societal impact.');
  const [success, setSuccess] = useState('');

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess('');
    try {
      const skills = skillsText.split(',').map(s => s.trim()).filter(Boolean);
      await updateUserProfileApi({ name, institution, department, skills, bio });
      setSuccess('Profile updated successfully!');
    } catch (err: any) {
      alert(err.message || 'Profile update failed');
    }
  };

  return (
    <div className="py-10 bg-mesh min-h-screen">
      <div className="max-w-3xl mx-auto px-4">

        {/* Profile Card Header */}
        <div className="saas-card p-6 md:p-8">

          {success && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-600" />
              <span>{success}</span>
            </div>
          )}

          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100">
            <div className="w-16 h-16 rounded-full bg-indigo-100 border-2 border-indigo-200 text-indigo-700 flex items-center justify-center font-extrabold text-2xl">
              {user?.name?.slice(0, 1) || 'U'}
            </div>
            <div>
              <span className="badge-category mb-1 inline-block">{user?.role || 'STUDENT'}</span>
              <h2 className="text-2xl font-bold text-slate-900 mb-0.5">{user?.name || 'User Profile'}</h2>
              <div className="text-xs text-slate-500 font-medium">
                {user?.email} • Innovation Score: <strong className="text-emerald-600">{user?.innovationScore || 920} pts</strong>
              </div>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">Full Name</label>
                <input
                  type="text"
                  className="saas-input w-full"
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">Institution / University / Org</label>
                <input
                  type="text"
                  className="saas-input w-full"
                  value={institution}
                  onChange={e => setInstitution(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">Department</label>
                <input
                  type="text"
                  className="saas-input w-full"
                  placeholder="e.g. Computer Science Engineering (CSE)"
                  value={department}
                  onChange={e => setDepartment(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">Skills (comma separated)</label>
                <input
                  type="text"
                  className="saas-input w-full"
                  placeholder="e.g. React, Node.js, IoT, Python"
                  value={skillsText}
                  onChange={e => setSkillsText(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">Bio / Personal Statement</label>
              <textarea
                className="saas-input w-full"
                rows={3}
                value={bio}
                onChange={e => setBio(e.target.value)}
              />
            </div>

            <div className="pt-2">
              <button type="submit" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all flex items-center gap-2">
                <Save size={15} /> Save Profile Changes
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}
