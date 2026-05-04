// Base Ocr type
export type Ocr = {
  id: string;
  name: string;
  description?: string;
  status: string;
  createdAt: string;
  updatedAt: string;
};

// List response type for API
export type OcrList = {
  data: Ocr[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

// Create Ocr input type
export type CreateOcr = {
  name: string;
  description?: string;
  status: string;
};