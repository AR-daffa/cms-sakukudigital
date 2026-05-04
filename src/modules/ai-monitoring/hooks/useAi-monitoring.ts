import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Ai-monitoring, Ai-monitoringList, CreateAi-monitoring } from "../types";

export const AI-MONITORING_KEYS = {
  all: ["ai-monitoring"] as const,
  lists: () => [...AI-MONITORING_KEYS.all, "list"] as const,
  list: (filters: string) => [...AI-MONITORING_KEYS.lists(), { filters }] as const,
  details: () => [...AI-MONITORING_KEYS.all, "detail"] as const,
  detail: (id: string) => [...AI-MONITORING_KEYS.details(), id] as const,
};

// GET All Ai-monitoring
export const useAi-monitoringList = (filters?: string) => {
  return useQuery({
    queryKey: AI-MONITORING_KEYS.list(filters || ""),
    queryFn: async (): Promise<Ai-monitoringList> => {
      const { data } = await axios.get("/api/ai-monitoring", {
        params: filters ? { filters } : undefined,
      });
      return data;
    },
  });
};

// GET Single Ai-monitoring
export const useAi-monitoring = (id: string) => {
  return useQuery({
    queryKey: AI-MONITORING_KEYS.detail(id),
    queryFn: async (): Promise<Ai-monitoring> => {
      const { data } = await axios.get(`/api/ai-monitoring/${id}`);
      return data;
    },
    enabled: !!id,
  });
};

// CREATE Ai-monitoring
export const useCreateAi-monitoring = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateAi-monitoring): Promise<Ai-monitoring> => {
      const { data } = await axios.post("/api/ai-monitoring", input);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: AI-MONITORING_KEYS.lists() });
    },
  });
};

// UPDATE Ai-monitoring
export const useUpdateAi-monitoring = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      input,
    }: {
      id: string;
      input: Partial<CreateAi-monitoring>;
    }): Promise<Ai-monitoring> => {
      const { data } = await axios.put(`/api/ai-monitoring/${id}`, input);
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: AI-MONITORING_KEYS.lists() });
      queryClient.setQueryData(AI-MONITORING_KEYS.detail(data.id), data);
    },
  });
};

// DELETE Ai-monitoring
export const useDeleteAi-monitoring = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      await axios.delete(`/api/ai-monitoring/${id}`);
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: AI-MONITORING_KEYS.lists() });
      queryClient.removeQueries({ queryKey: AI-MONITORING_KEYS.detail(id) });
    },
  });
};

// PREFETCH Ai-monitoring
export const usePrefetchAi-monitoring = () => {
  const queryClient = useQueryClient();

  return (id: string) => {
    queryClient.prefetchQuery({
      queryKey: AI-MONITORING_KEYS.detail(id),
      queryFn: async (): Promise<Ai-monitoring> => {
        const { data } = await axios.get(`/api/ai-monitoring/${id}`);
        return data;
      },
    });
  };
};

// INVALIDATE Ai-monitoring
export const useInvalidateAi-monitoring = () => {
  const queryClient = useQueryClient();

  return {
    invalidateAll: () => {
      queryClient.invalidateQueries({ queryKey: AI-MONITORING_KEYS.all });
    },
    invalidateLists: () => {
      queryClient.invalidateQueries({ queryKey: AI-MONITORING_KEYS.lists() });
    },
    invalidateDetail: (id: string) => {
      queryClient.invalidateQueries({ queryKey: AI-MONITORING_KEYS.detail(id) });
    },
  };
};

// BULK DELETE Ai-monitoring
export const useBulkDeleteAi-monitoring = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (ids: string[]): Promise<void> => {
      await Promise.all(ids.map((id) => axios.delete(`/api/ai-monitoring/${id}`)));
    },
    onSuccess: (_, ids) => {
      queryClient.invalidateQueries({ queryKey: AI-MONITORING_KEYS.lists() });
      ids.forEach((id) => {
        queryClient.removeQueries({ queryKey: AI-MONITORING_KEYS.detail(id) });
      });
    },
  });
};

// BULK UPDATE Status
export const useBulkUpdateAi-monitoringStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      ids,
      status,
    }: {
      ids: string[];
      status: string;
    }): Promise<Ai-monitoring[]> => {
      const promises = ids.map((id) =>
        axios.put(`/api/ai-monitoring/${id}`, { status }),
      );
      const responses = await Promise.all(promises);
      return responses.map((response) => response.data);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: AI-MONITORING_KEYS.lists() });
      data.forEach((item) => {
        queryClient.setQueryData(AI-MONITORING_KEYS.detail(item.id), item);
      });
    },
  });
};
