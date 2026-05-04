import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Ocr, OcrList, CreateOcr } from "../types";

export const OCR_KEYS = {
  all: ["ocr"] as const,
  lists: () => [...OCR_KEYS.all, "list"] as const,
  list: (filters: string) => [...OCR_KEYS.lists(), { filters }] as const,
  details: () => [...OCR_KEYS.all, "detail"] as const,
  detail: (id: string) => [...OCR_KEYS.details(), id] as const,
};

// GET All Ocr
export const useOcrList = (filters?: string) => {
  return useQuery({
    queryKey: OCR_KEYS.list(filters || ""),
    queryFn: async (): Promise<OcrList> => {
      const { data } = await axios.get("/api/ocr", {
        params: filters ? { filters } : undefined,
      });
      return data;
    },
  });
};

// GET Single Ocr
export const useOcr = (id: string) => {
  return useQuery({
    queryKey: OCR_KEYS.detail(id),
    queryFn: async (): Promise<Ocr> => {
      const { data } = await axios.get(`/api/ocr/${id}`);
      return data;
    },
    enabled: !!id,
  });
};

// CREATE Ocr
export const useCreateOcr = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateOcr): Promise<Ocr> => {
      const { data } = await axios.post("/api/ocr", input);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: OCR_KEYS.lists() });
    },
  });
};

// UPDATE Ocr
export const useUpdateOcr = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      input,
    }: {
      id: string;
      input: Partial<CreateOcr>;
    }): Promise<Ocr> => {
      const { data } = await axios.put(`/api/ocr/${id}`, input);
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: OCR_KEYS.lists() });
      queryClient.setQueryData(OCR_KEYS.detail(data.id), data);
    },
  });
};

// DELETE Ocr
export const useDeleteOcr = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      await axios.delete(`/api/ocr/${id}`);
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: OCR_KEYS.lists() });
      queryClient.removeQueries({ queryKey: OCR_KEYS.detail(id) });
    },
  });
};

// PREFETCH Ocr
export const usePrefetchOcr = () => {
  const queryClient = useQueryClient();

  return (id: string) => {
    queryClient.prefetchQuery({
      queryKey: OCR_KEYS.detail(id),
      queryFn: async (): Promise<Ocr> => {
        const { data } = await axios.get(`/api/ocr/${id}`);
        return data;
      },
    });
  };
};

// INVALIDATE Ocr
export const useInvalidateOcr = () => {
  const queryClient = useQueryClient();

  return {
    invalidateAll: () => {
      queryClient.invalidateQueries({ queryKey: OCR_KEYS.all });
    },
    invalidateLists: () => {
      queryClient.invalidateQueries({ queryKey: OCR_KEYS.lists() });
    },
    invalidateDetail: (id: string) => {
      queryClient.invalidateQueries({ queryKey: OCR_KEYS.detail(id) });
    },
  };
};

// BULK DELETE Ocr
export const useBulkDeleteOcr = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (ids: string[]): Promise<void> => {
      await Promise.all(ids.map((id) => axios.delete(`/api/ocr/${id}`)));
    },
    onSuccess: (_, ids) => {
      queryClient.invalidateQueries({ queryKey: OCR_KEYS.lists() });
      ids.forEach((id) => {
        queryClient.removeQueries({ queryKey: OCR_KEYS.detail(id) });
      });
    },
  });
};

// BULK UPDATE Status
export const useBulkUpdateOcrStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      ids,
      status,
    }: {
      ids: string[];
      status: string;
    }): Promise<Ocr[]> => {
      const promises = ids.map((id) =>
        axios.put(`/api/ocr/${id}`, { status }),
      );
      const responses = await Promise.all(promises);
      return responses.map((response) => response.data);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: OCR_KEYS.lists() });
      data.forEach((item) => {
        queryClient.setQueryData(OCR_KEYS.detail(item.id), item);
      });
    },
  });
};
