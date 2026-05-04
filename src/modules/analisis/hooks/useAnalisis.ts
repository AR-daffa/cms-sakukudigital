import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Analisis, AnalisisList, CreateAnalisis } from "../types";

export const ANALISIS_KEYS = {
  all: ["analisis"] as const,
  lists: () => [...ANALISIS_KEYS.all, "list"] as const,
  list: (filters: string) => [...ANALISIS_KEYS.lists(), { filters }] as const,
  details: () => [...ANALISIS_KEYS.all, "detail"] as const,
  detail: (id: string) => [...ANALISIS_KEYS.details(), id] as const,
};

// GET All Analisis
export const useAnalisisList = (filters?: string) => {
  return useQuery({
    queryKey: ANALISIS_KEYS.list(filters || ""),
    queryFn: async (): Promise<AnalisisList> => {
      const { data } = await axios.get("/api/analisis", {
        params: filters ? { filters } : undefined,
      });
      return data;
    },
  });
};

// GET Single Analisis
export const useAnalisis = (id: string) => {
  return useQuery({
    queryKey: ANALISIS_KEYS.detail(id),
    queryFn: async (): Promise<Analisis> => {
      const { data } = await axios.get(`/api/analisis/${id}`);
      return data;
    },
    enabled: !!id,
  });
};

// CREATE Analisis
export const useCreateAnalisis = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateAnalisis): Promise<Analisis> => {
      const { data } = await axios.post("/api/analisis", input);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ANALISIS_KEYS.lists() });
    },
  });
};

// UPDATE Analisis
export const useUpdateAnalisis = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      input,
    }: {
      id: string;
      input: Partial<CreateAnalisis>;
    }): Promise<Analisis> => {
      const { data } = await axios.put(`/api/analisis/${id}`, input);
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ANALISIS_KEYS.lists() });
      queryClient.setQueryData(ANALISIS_KEYS.detail(data.id), data);
    },
  });
};

// DELETE Analisis
export const useDeleteAnalisis = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      await axios.delete(`/api/analisis/${id}`);
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ANALISIS_KEYS.lists() });
      queryClient.removeQueries({ queryKey: ANALISIS_KEYS.detail(id) });
    },
  });
};

// PREFETCH Analisis
export const usePrefetchAnalisis = () => {
  const queryClient = useQueryClient();

  return (id: string) => {
    queryClient.prefetchQuery({
      queryKey: ANALISIS_KEYS.detail(id),
      queryFn: async (): Promise<Analisis> => {
        const { data } = await axios.get(`/api/analisis/${id}`);
        return data;
      },
    });
  };
};

// INVALIDATE Analisis
export const useInvalidateAnalisis = () => {
  const queryClient = useQueryClient();

  return {
    invalidateAll: () => {
      queryClient.invalidateQueries({ queryKey: ANALISIS_KEYS.all });
    },
    invalidateLists: () => {
      queryClient.invalidateQueries({ queryKey: ANALISIS_KEYS.lists() });
    },
    invalidateDetail: (id: string) => {
      queryClient.invalidateQueries({ queryKey: ANALISIS_KEYS.detail(id) });
    },
  };
};

// BULK DELETE Analisis
export const useBulkDeleteAnalisis = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (ids: string[]): Promise<void> => {
      await Promise.all(ids.map((id) => axios.delete(`/api/analisis/${id}`)));
    },
    onSuccess: (_, ids) => {
      queryClient.invalidateQueries({ queryKey: ANALISIS_KEYS.lists() });
      ids.forEach((id) => {
        queryClient.removeQueries({ queryKey: ANALISIS_KEYS.detail(id) });
      });
    },
  });
};

// BULK UPDATE Status
export const useBulkUpdateAnalisisStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      ids,
      status,
    }: {
      ids: string[];
      status: string;
    }): Promise<Analisis[]> => {
      const promises = ids.map((id) =>
        axios.put(`/api/analisis/${id}`, { status }),
      );
      const responses = await Promise.all(promises);
      return responses.map((response) => response.data);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ANALISIS_KEYS.lists() });
      data.forEach((item) => {
        queryClient.setQueryData(ANALISIS_KEYS.detail(item.id), item);
      });
    },
  });
};
