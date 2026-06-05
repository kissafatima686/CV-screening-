// src/services/api.js
const API_URL = "http://localhost:5000/api";

// Helper to get auth token
const getToken = () => localStorage.getItem("token");

// Helper for API calls
async function apiCall(endpoint, options = {}) {
  const token = getToken();

  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  // Don't set Content-Type for FormData
  if (options.body instanceof FormData) {
    delete headers["Content-Type"];
  }

  const config = {
    ...options,
    headers,
  };

  const response = await fetch(`${API_URL}${endpoint}`, config);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

// Job APIs
export const getJobs = () => apiCall("/jobs");
export const getJob = (id) => apiCall(`/jobs/${id}`);

// Auth APIs
export const register = (userData) =>
  apiCall("/auth/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });

export const login = (credentials) =>
  apiCall("/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });

// Application APIs
export const applyForJob = (jobId, formData) =>
  apiCall(`/applications/apply/${jobId}`, {
    method: "POST",
    body: formData,
  });

export const getMyApplications = () => apiCall("/applications/my-applications");

// Profile APIs
export const getProfile = () => apiCall("/profile");
export const updateProfile = (profileData) =>
  apiCall("/profile", {
    method: "PUT",
    body: JSON.stringify(profileData),
  });

// Admin APIs
export const getAdminStats = () => apiCall("/admin/stats");
export const getAllJobs = () => apiCall("/admin/jobs");
export const createJob = (jobData) =>
  apiCall("/admin/jobs", {
    method: "POST",
    body: JSON.stringify(jobData),
  });
export const updateJob = (id, jobData) =>
  apiCall(`/admin/jobs/${id}`, {
    method: "PUT",
    body: JSON.stringify(jobData),
  });
export const deleteJob = (id) =>
  apiCall(`/admin/jobs/${id}`, {
    method: "DELETE",
  });
export const getApplicantsForJob = (jobId) =>
  apiCall(`/admin/applicants/${jobId}`);
export const updateApplicationStatus = (appId, status) =>
  apiCall(`/admin/applications/${appId}/status`, {
    method: "PUT",
    body: JSON.stringify({ status }),
  });
export const getAnalytics = () => apiCall("/admin/analytics");
