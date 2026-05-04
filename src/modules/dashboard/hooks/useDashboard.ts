import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Dashboard, DashboardList, CreateDashboard } from "../types";

export const DASHBOARD_KEYS = {
  all: ["dashboard"] as const,
  lists: () => [...DASHBOARD_KEYS.all, "list"] as const,
  list: (filters: string) => [...DASHBOARD_KEYS.lists(), { filters }] as const,
  details: () => [...DASHBOARD_KEYS.all, "detail"] as const,
  detail: (id: string) => [...DASHBOARD_KEYS.details(), id] as const,
};

// GET All Dashboard
export const useDashboardList = (filters?: string) => {
  return useQuery({
    queryKey: DASHBOARD_KEYS.list(filters || ""),
    queryFn: async (): Promise<DashboardList> => {
      const { data } = await axios.get("/api/dashboard", {
        params: filters ? { filters } : undefined,
      });
      return data;
    },
  });
};

// GET Single Dashboard
export const useDashboard = (id: string) => {
  return useQuery({
    queryKey: DASHBOARD_KEYS.detail(id),
    queryFn: async (): Promise<Dashboard> => {
      const { data } = await axios.get(`/api/dashboard/${id}`);
      return data;
    },
    enabled: !!id,
  });
};

// CREATE Dashboard
export const useCreateDashboard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateDashboard): Promise<Dashboard> => {
      const { data } = await axios.post("/api/dashboard", input);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DASHBOARD_KEYS.lists() });
    },
  });
};

// UPDATE Dashboard
export const useUpdateDashboard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      input,
    }: {
      id: string;
      input: Partial<CreateDashboard>;
    }): Promise<Dashboard> => {
      const { data } = await axios.put(`/api/dashboard/${id}`, input);
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: DASHBOARD_KEYS.lists() });
      queryClient.setQueryData(DASHBOARD_KEYS.detail(data.id), data);
    },
  });
};

// DELETE Dashboard
export const useDeleteDashboard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      await axios.delete(`/api/dashboard/${id}`);
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: DASHBOARD_KEYS.lists() });
      queryClient.removeQueries({ queryKey: DASHBOARD_KEYS.detail(id) });
    },
  });
};

// PREFETCH Dashboard
export const usePrefetchDashboard = () => {
  const queryClient = useQueryClient();

  return (id: string) => {
    queryClient.prefetchQuery({
      queryKey: DASHBOARD_KEYS.detail(id),
      queryFn: async (): Promise<Dashboard> => {
        const { data } = await axios.get(`/api/dashboard/${id}`);
        return data;
      },
    });
  };
};

// INVALIDATE Dashboard
export const useInvalidateDashboard = () => {
  const queryClient = useQueryClient();

  return {
    invalidateAll: () => {
      queryClient.invalidateQueries({ queryKey: DASHBOARD_KEYS.all });
    },
    invalidateLists: () => {
      queryClient.invalidateQueries({ queryKey: DASHBOARD_KEYS.lists() });
    },
    invalidateDetail: (id: string) => {
      queryClient.invalidateQueries({ queryKey: DASHBOARD_KEYS.detail(id) });
    },
  };
};

// BULK DELETE Dashboard
export const useBulkDeleteDashboard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (ids: string[]): Promise<void> => {
      await Promise.all(ids.map((id) => axios.delete(`/api/dashboard/${id}`)));
    },
    onSuccess: (_, ids) => {
      queryClient.invalidateQueries({ queryKey: DASHBOARD_KEYS.lists() });
      ids.forEach((id) => {
        queryClient.removeQueries({ queryKey: DASHBOARD_KEYS.detail(id) });
      });
    },
  });
};

// BULK UPDATE Status
export const useBulkUpdateDashboardStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      ids,
      status,
    }: {
      ids: string[];
      status: string;
    }): Promise<Dashboard[]> => {
      const promises = ids.map((id) =>
        axios.put(`/api/dashboard/${id}`, { status }),
      );
      const responses = await Promise.all(promises);
      return responses.map((response) => response.data);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: DASHBOARD_KEYS.lists() });
      data.forEach((item) => {
        queryClient.setQueryData(DASHBOARD_KEYS.detail(item.id), item);
      });
    },
  });
};
