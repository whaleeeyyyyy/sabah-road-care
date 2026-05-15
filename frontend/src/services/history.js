// src/services/history.js
import axios from "axios";
import { demoReports } from "./demoData";
import { API_BASE_URL, isDemoMode, wait } from "./demoMode";

// Create an Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
});

// Attach token dynamically before each request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // Or sessionStorage if you use that
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Get the current user's report history
 * @param {Object} filters Optional filters: { status_filter, district_filter, severity_filter }
 * @returns {Promise<Object>} Response with reports array and metadata
 */
export const getUserReports = async (filters = {}) => {
  if (isDemoMode()) {
    await wait(700);

    let reports = [...demoReports];
    if (filters.status_filter) {
      reports = reports.filter((report) => report.status === filters.status_filter);
    }
    if (filters.district_filter) {
      reports = reports.filter(
        (report) => report.district === filters.district_filter
      );
    }
    if (filters.severity_filter) {
      reports = reports.filter(
        (report) => report.severity === filters.severity_filter
      );
    }

    return { reports };
  }

  try {
    const response = await api.get("/api/user/reports", {
      params: filters,
    });
    return response.data;
  } catch (error) {
    console.error(
      "❌ Error fetching report history:",
      error.response?.data || error.message
    );
    throw error;
  }
};

/**
 * Generate AI analysis for a specific report
 * @param {string} caseId - The case ID of the report to analyze
 * @returns {Promise<Object>} AI analysis results
 */
export const generateAIAnalysis = async (caseId) => {
  if (isDemoMode()) {
    await wait(900);
    const report = demoReports.find((item) => item.case_id === caseId);
    return {
      case_id: caseId,
      base_severity: report?.severity || "Medium",
      final_priority: report?.priority || "Medium",
      analysis_details:
        "Demo AI analysis suggests this case should be prioritized based on road damage visibility and traffic impact.",
    };
  }

  try {
    const response = await api.post(`/api/${caseId}/analyze`);
    return response.data;
  } catch (error) {
    console.error(
      `❌ Error generating AI analysis for ${caseId}:`,
      error.response?.data || error.message
    );
    throw error;
  }
};

/**
 * Get detailed information for a specific report
 * @param {string} caseId - The case ID of the report
 * @returns {Promise<Object>} Detailed report information
 */
export const getReportDetails = async (caseId) => {
  if (isDemoMode()) {
    await wait(400);
    return demoReports.find((report) => report.case_id === caseId) || null;
  }

  try {
    console.log(`📋 API Call: getReportDetails for case ${caseId}`);

    const response = await api.get(`/api/${caseId}`);

    console.log("✅ Report Details Response:", response.data);
    return response.data;
  } catch (error) {
    console.error(
      `❌ Error fetching report details for ${caseId}:`,
      error.response?.data || error.message
    );
    throw error;
  }
};

/**
 * Get AI analysis status for all user reports (optional)
 * @returns {Promise<Object>} Analysis status summary
 */
export const getAnalysisStatus = async () => {
  if (isDemoMode()) {
    await wait(300);
    return {
      total_reports: demoReports.length,
      analyzed_reports: demoReports.filter((report) => report.ai_analysis_details)
        .length,
    };
  }

  try {
    console.log("📊 API Call: getAnalysisStatus");

    const response = await api.get("/api/analysis-status");

    console.log("✅ Analysis Status Response:", response.data);
    return response.data;
  } catch (error) {
    console.error(
      "❌ Error fetching analysis status:",
      error.response?.data || error.message
    );
    throw error;
  }
};
