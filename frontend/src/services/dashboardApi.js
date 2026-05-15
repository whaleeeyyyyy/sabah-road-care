import axios from "axios";
import { demoChartsData, demoDashboardStats } from "./demoData";
import { API_BASE_URL, isDemoMode, wait } from "./demoMode";

// Ensure the base URL matches the backend's URL
const api2 = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 seconds for file uploads
});

// Request interceptor for auth
api2.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api2.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized
      localStorage.removeItem("authToken");
      window.location.href = "/";
    }
    return Promise.reject(error);
  }
);

export const dashboardAPI = {
  getDashboardStats: async (filters = {}) => {
    if (isDemoMode()) {
      await wait(700);
      return { data: demoDashboardStats };
    }

    // Remove empty/null/undefined values from filters
    const cleanFilters = Object.fromEntries(
      Object.entries(filters).filter(
        ([key, value]) => value !== null && value !== undefined && value !== ""
      )
    );

    const params = new URLSearchParams(cleanFilters);
    console.log("Sending request with params:", params.toString()); // Debugging statement

    // FIXED: Remove /api prefix to match backend routes
    const response = await api2.get(`api/dashboard/stats?${params}`);
    console.log("Received response:", response.data); // Debugging statement
    return response;
  },

  getChartsData: async (filters = {}) => {
    if (isDemoMode()) {
      await wait(600);
      return { data: demoChartsData };
    }

    // Remove empty/null/undefined values from filters
    const cleanFilters = Object.fromEntries(
      Object.entries(filters).filter(
        ([key, value]) => value !== null && value !== undefined && value !== ""
      )
    );

    const params = new URLSearchParams(cleanFilters);
    console.log("Sending request with params:", params.toString()); // Debugging statement

    // FIXED: Remove /api prefix to match backend routes
    const response = await api2.get(`api/dashboard/charts?${params}`);
    console.log("Received response:", response.data); // Debugging statement
    return response;
  },

  // Added the missing report count endpoint
  getReportCount: async (filters = {}) => {
    if (isDemoMode()) {
      await wait(400);
      return { data: { number_of_cases: demoDashboardStats.totalCases } };
    }

    // Remove empty/null/undefined values from filters
    const cleanFilters = Object.fromEntries(
      Object.entries(filters).filter(
        ([key, value]) => value !== null && value !== undefined && value !== ""
      )
    );

    const params = new URLSearchParams(cleanFilters);
    console.log("Sending request with params:", params.toString());

    const response = await api2.get(`api/dashboard/reports/count?${params}`);
    console.log("Received response:", response.data);
    return response;
  },

  exportDashboard: async (format = "pdf") => {
    if (isDemoMode()) {
      await wait(1000);
      const csvContent = `Report Type,Count\nTotal Cases,${demoDashboardStats.totalCases}\nUnder Review,${demoDashboardStats.underReview}\nApproved,${demoDashboardStats.approved}\nIn Progress,${demoDashboardStats.inProgress}\nCompleted,${demoDashboardStats.completed}\nRejected,${demoDashboardStats.rejected}`;
      const blob = new Blob([csvContent], { type: "text/csv" });
      return { data: blob };
    }

    // FIXED: Remove /api prefix (you'll need to implement this endpoint in backend)
    const response = await api2.get(`api/dashboard/export?format=${format}`, {
      responseType: "blob",
    });
    console.log("Received response:", response); // Debugging statement
    return response;
  },
};

export default api2;
