export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

export const isDemoMode = () => import.meta.env.VITE_DEMO_MODE !== "false";

export const wait = (ms = 600) =>
  new Promise((resolve) => setTimeout(resolve, ms));
