import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('solutionhub_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// AUTH APIs
export const loginApi = async (credentials: any) => {
  const res = await api.post('/auth/login', credentials);
  return res.data;
};

export const registerApi = async (userData: any) => {
  const res = await api.post('/auth/register', userData);
  return res.data;
};

export const getMeApi = async () => {
  const res = await api.get('/auth/me');
  return res.data;
};

export const updateUserProfileApi = async (userData: any) => {
  const res = await api.put('/users/profile', userData);
  return res.data;
};

// Aliases for AuthContext
export const loginUser = loginApi;
export const registerUser = registerApi;
export const getCurrentUser = getMeApi;

// CHALLENGES APIs
export const fetchChallengesApi = async (params?: any) => {
  const res = await api.get('/challenges', { params });
  return res.data.data;
};

export const fetchChallengeByIdApi = async (id: string) => {
  const res = await api.get(`/challenges/${id}`);
  return res.data.data;
};

export const createChallengeApi = async (challengeData: any) => {
  const res = await api.post('/challenges', challengeData);
  return res.data;
};

// Aliases for Challenge pages
export const fetchChallenges = fetchChallengesApi;
export const fetchChallengeById = fetchChallengeByIdApi;

// REPORTS & AI ANALYSIS APIs
export const submitReportApi = async (reportData: any) => {
  const res = await api.post('/reports', reportData);
  return res.data;
};

// PROJECTS APIs
export const fetchProjectsApi = async (params?: any) => {
  const res = await api.get('/projects', { params });
  return res.data.data;
};

export const fetchProjectByIdApi = async (id: string) => {
  const res = await api.get(`/projects/${id}`);
  return res.data.data;
};

export const createProjectApi = async (projectData: any) => {
  const res = await api.post('/projects', projectData);
  return res.data;
};

// Aliases for Project pages
export const fetchProjects = fetchProjectsApi;
export const fetchProjectById = fetchProjectByIdApi;

// UNIVERSITIES APIs
export const fetchUniversitiesApi = async () => {
  const res = await api.get('/universities');
  return res.data.data;
};

export const fetchUniversityByIdApi = async (id: string) => {
  const res = await api.get(`/universities/${id}`);
  return res.data.data;
};

// WORKFLOWS APIs
export const joinProjectApi = async (projectId: string, data: any) => {
  const res = await api.post(`/workflows/projects/${projectId}/join`, data);
  return res.data;
};

export const respondJoinRequestApi = async (projectId: string, requestId: string, status: 'APPROVED' | 'REJECTED') => {
  const res = await api.put(`/workflows/projects/${projectId}/join/${requestId}`, { status });
  return res.data;
};

export const requestMentorshipApi = async (projectId: string, data: any) => {
  const res = await api.post(`/workflows/projects/${projectId}/mentor`, data);
  return res.data;
};

export const requestCollaborationApi = async (projectId: string, data: any) => {
  const res = await api.post(`/workflows/projects/${projectId}/collaborate`, data);
  return res.data;
};

export const updateProjectProgressApi = async (projectId: string, data: { progress: number; milestones?: any[] }) => {
  const res = await api.put(`/workflows/projects/${projectId}/progress`, data);
  return res.data;
};

export const completeProjectAndRecordImpactApi = async (projectId: string, impactData: any) => {
  const res = await api.post(`/workflows/projects/${projectId}/complete`, impactData);
  return res.data;
};

export const fetchMatchmakingRecommendationsApi = async (params?: { projectId?: string; challengeId?: string }) => {
  const res = await api.get('/workflows/recommendations', { params });
  return res.data;
};

// NOTIFICATIONS APIs
export const fetchNotificationsApi = async () => {
  const res = await api.get('/notifications');
  return res.data.data;
};

export const markNotificationReadApi = async (id: string) => {
  const res = await api.put(`/notifications/${id}/read`);
  return res.data;
};

// DASHBOARD & ADMIN APIs
export const fetchDashboardStats = async () => {
  const res = await api.get('/dashboard/stats');
  return res.data;
};

export const fetchAdminUsers = async () => {
  const res = await api.get('/dashboard/admin/users');
  return res.data.data;
};

export default api;
