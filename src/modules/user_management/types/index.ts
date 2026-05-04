// Base UserManagement type
export type UserManagement = {
  id: string;
  name: string;
  description?: string;
  status: string;
  createdAt: string;
  updatedAt: string;
};

// List response type for API
export type UserManagementList = {
  data: UserManagement[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

// Create UserManagement input type
export type CreateUserManagement = {
  name: string;
  description?: string;
  status: string;
};