// Base Analisis type
export type Analisis = {
  id: string;
  name: string;
  description?: string;
  status: string;
  createdAt: string;
  updatedAt: string;
};

// List response type for API
export type AnalisisList = {
  data: Analisis[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

// Create Analisis input type
export type CreateAnalisis = {
  name: string;
  description?: string;
  status: string;
};