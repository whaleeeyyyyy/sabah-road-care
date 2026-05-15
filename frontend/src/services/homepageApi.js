// src/services/homepageApi.js
import axios from "axios";
import { demoReports } from "./demoData";
import { API_BASE_URL, isDemoMode, wait } from "./demoMode";

// Create an Axios instance
const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
});

// Attach token dynamically before each request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * ✅ Submit a new pothole report
 */
export const submitReport = async (formData, token) => {
  if (isDemoMode()) {
    await wait(900);
    return {
      success: true,
      message: "Report submitted successfully in demo mode.",
      report: {
        case_id: `SRC-DEMO-${Date.now()}`,
        district: formData.get?.("district") || "Kota Kinabalu",
        status: "Under Review",
        severity: "Medium",
        priority: "High",
        description: formData.get?.("description") || "Demo report submission",
        date_created: new Date().toISOString(),
      },
    };
  }

  try {
    const response = await api.post(`/report`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("❌ Error submitting report:", error);
    // ✅ Throw the full error object so we can access status codes
    throw error;
  }
};

/**
 * ✅ Fetch recent submissions for the current user
 * Backend returns: { success: true, reports: [...] }
 */
export const getRecentSubmissions = async (token) => {
  if (isDemoMode()) {
    await wait();
    return {
      success: true,
      reports: demoReports.slice(0, 3),
    };
  }

  try {
    const response = await api.get(`/recent-submissions`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data; // ✅ Return full response (has success + reports)
  } catch (error) {
    console.error("❌ Error fetching recent submissions:", error);
    throw error;
  }
};

/**
 * ✅ Check for duplicates before submission
 */
export const checkDuplicates = async (latitude, longitude, token) => {
  if (isDemoMode()) {
    await wait(500);
    const similarReports = demoReports.filter(
      (report) =>
        Math.abs(report.latitude - latitude) < 0.15 &&
        Math.abs(report.longitude - longitude) < 0.15
    );

    return {
      similar_reports_count: similarReports.length,
      calculated_priority: similarReports.length > 1 ? "High" : "Medium",
      nearby_reports: similarReports,
    };
  }

  try {
    const formData = new FormData();
    formData.append("latitude", latitude);
    formData.append("longitude", longitude);

    const response = await api.post(`/check-duplicates`, formData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    console.error("❌ Error checking duplicates:", error);
    throw error;
  }
};

/**
 * ✅ Get nearby reports count
 * Backend returns: { success: true, nearby_cases_count: 5, radius_km: 5 }
 */
export const getNearbyReportsCount = async (lat, lng, radiusKm = 5) => {
  if (isDemoMode()) {
    await wait(400);
    return demoReports.filter(
      (report) =>
        Math.abs(report.latitude - lat) < 0.2 &&
        Math.abs(report.longitude - lng) < 0.2
    ).length;
  }

  try {
    const response = await api.get(`/nearby-reports`, {
      params: { lat, lng, radius_km: radiusKm },
    });
    return response.data.nearby_cases_count; // ✅ Return just the count
  } catch (error) {
    console.error("❌ Error fetching nearby reports count:", error);
    return 0; // ✅ Return 0 on error instead of throwing
  }
};
