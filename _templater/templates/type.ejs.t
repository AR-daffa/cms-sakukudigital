---
to: src/modules/<%=name%>/types/index.ts
---
// Base <%= h.changeCase.pascalCase(name) %> type
export type <%= h.changeCase.pascalCase(name) %> = {
  id: string;
  name: string;
  description?: string;
  status: string;
  createdAt: string;
  updatedAt: string;
};

// List response type for API
export type <%= h.changeCase.pascalCase(name) %>List = {
  data: <%= h.changeCase.pascalCase(name) %>[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

// Create <%= h.changeCase.pascalCase(name) %> input type
export type Create<%= h.changeCase.pascalCase(name) %> = {
  name: string;
  description?: string;
  status: string;
};