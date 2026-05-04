// Base Dashboard type
export type Dashboard = {
  id: string;
  name: string;
  description?: string;
  status: string;
  createdAt: string;
  updatedAt: string;
};

// List response type for API
export type DashboardList = {
  data: Dashboard[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

// Create Dashboard input type
export type CreateDashboard = {
  name: string;
  description?: string;
  status: string;
};