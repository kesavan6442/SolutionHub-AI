import { useAuth } from '../context/AuthContext';
import StudentDashboard from './RoleDashboards/StudentDashboard';
import FacultyDashboard from './RoleDashboards/FacultyDashboard';
import UniversityDashboard from './RoleDashboards/UniversityDashboard';
import IndustryDashboard from './RoleDashboards/IndustryDashboard';
import AdminDashboard from './RoleDashboards/AdminDashboard';

export default function DashboardPage() {
  const { user } = useAuth();

  const role = user?.role || 'STUDENT';

  return (
    <div className="py-5" style={{ minHeight: '100vh' }}>
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-4">
          <span className="badge bg-primary bg-opacity-20 text-primary mb-2">
            {role === 'STUDENT' && '🎓 Student Workspace'}
            {role === 'FACULTY' && '👨‍🏫 Faculty Workspace'}
            {role === 'UNIVERSITY_ADMIN' && '🏛️ University Command Center'}
            {role === 'INDUSTRY' && '🏢 Industry Partner Workspace'}
            {role === 'ADMIN' && '⚡ System Administration'}
            {(role === 'CITIZEN' || role === 'NGO') && '🌍 Citizen Workspace'}
          </span>
          <h1 className="fw-black mb-1 text-slate-900 dark:text-light" style={{ fontSize: '1.9rem' }}>
            {role === 'ADMIN' ? 'SolutionHub AI — Platform Admin' : `Welcome, ${user?.name || 'User'}`}
          </h1>
          <p className="text-slate-600 dark:text-muted small mb-0">
            {role === 'STUDENT' && 'Your AI-powered student innovation workspace'}
            {role === 'FACULTY' && 'Mentor projects and guide students toward societal solutions'}
            {role === 'UNIVERSITY_ADMIN' && 'Manage your university\'s innovation ecosystem'}
            {role === 'INDUSTRY' && 'Connect with university projects and fund social innovation'}
            {role === 'ADMIN' && 'Complete platform control, analytics and AI operations'}
            {(role === 'CITIZEN' || role === 'NGO') && 'Report societal challenges and track solutions'}
          </p>
        </div>

        {/* Role-Specific Dashboard */}
        {role === 'STUDENT' && <StudentDashboard />}
        {role === 'FACULTY' && <FacultyDashboard />}
        {role === 'UNIVERSITY_ADMIN' && <UniversityDashboard />}
        {role === 'INDUSTRY' && <IndustryDashboard />}
        {role === 'ADMIN' && <AdminDashboard />}
        {(role === 'CITIZEN' || role === 'NGO') && <StudentDashboard />}
      </div>
    </div>
  );
}
