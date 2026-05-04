// Base AiMonitoring type
export type AiMonitoring = {
  id: string;
  name: string;
  description?: string;
  status: string;
  createdAt: string;
  updatedAt: string;
};

// List response type for API
export type AiMonitoringList = {
  data: AiMonitoring[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

// Create AiMonitoring input type
export type CreateAiMonitoring = {
  name: string;
  description?: string;
  status: string;
};