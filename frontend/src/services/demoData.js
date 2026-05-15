export const demoUser = {
  id: "demo-user-001",
  full_name: "Demo User",
  email: "demo@sabahroadcare.com",
  profile_picture: null,
};

export const demoReports = [
  {
    case_id: "SRC-2026-001",
    district: "Kota Kinabalu",
    status: "Under Review",
    severity: "High",
    priority: "High",
    description: "Deep pothole near a busy traffic junction causing sudden braking.",
    date_created: "2026-05-10T08:30:00Z",
    latitude: 5.9804,
    longitude: 116.0735,
    ai_analysis_details: null,
  },
  {
    case_id: "SRC-2026-002",
    district: "Sandakan",
    status: "Approved",
    severity: "Medium",
    priority: "Medium",
    description: "Cracked road surface widening after recent heavy rain.",
    date_created: "2026-05-08T02:15:00Z",
    latitude: 5.8402,
    longitude: 118.1179,
    ai_analysis_details: null,
  },
  {
    case_id: "SRC-2026-003",
    district: "Tawau",
    status: "In Progress",
    severity: "High",
    priority: "High",
    description: "Multiple potholes along the main approach road to the market.",
    date_created: "2026-05-05T11:45:00Z",
    latitude: 4.244,
    longitude: 117.8912,
    ai_analysis_details: null,
  },
  {
    case_id: "SRC-2026-004",
    district: "Ranau",
    status: "Completed",
    severity: "Low",
    priority: "Low",
    description: "Minor edge pothole on a residential stretch, already repaired.",
    date_created: "2026-04-28T06:20:00Z",
    latitude: 5.9538,
    longitude: 116.6641,
    ai_analysis_details: {
      base_severity: "Low",
      final_priority: "Low",
      analysis_details: "Surface defect was shallow and isolated.",
    },
  },
  {
    case_id: "SRC-2026-005",
    district: "Penampang",
    status: "Rejected",
    severity: "Low",
    priority: "Low",
    description: "Duplicate report of previously logged road damage.",
    date_created: "2026-04-25T03:05:00Z",
    latitude: 5.9077,
    longitude: 116.1018,
    ai_analysis_details: null,
  },
];

export const demoDashboardStats = {
  totalCases: 58,
  underReview: 14,
  approved: 16,
  inProgress: 12,
  completed: 10,
  rejected: 6,
};

export const demoChartsData = {
  pieData: [
    { name: "Low", value: 18, color: "#82ca9d" },
    { name: "Medium", value: 21, color: "#ffc658" },
    { name: "High", value: 19, color: "#ff7c7c" },
  ],
  trendData: [
    { month: "Jan", cases: 18 },
    { month: "Feb", cases: 24 },
    { month: "Mar", cases: 33 },
    { month: "Apr", cases: 41 },
    { month: "May", cases: 58 },
  ],
};
