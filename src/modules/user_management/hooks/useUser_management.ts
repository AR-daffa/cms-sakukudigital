import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { User_management, User_managementList, CreateUser_management } from "../types";

export const USER_MANAGEMENT_KEYS = {
  all: ["user_management"] as const,
  lists: () => [...USER_MANAGEMENT_KEYS.all, "list"] as const,
  list: (filters: string) => [...USER_MANAGEMENT_KEYS.lists(), { filters }] as const,
  details: () => [...USER_MANAGEMENT_KEYS.all, "detail"] as const,
  detail: (id: string) => [...USER_MANAGEMENT_KEYS.details(), id] as const,
};

// GET All User_management
export const useUser_managementList = (filters?: string) => {
  return useQuery({
    queryKey: USER_MANAGEMENT_KEYS.list(filters || ""),
    queryFn: async (): Promise<User_managementList> => {
      const { data } = await axios.get("/api/user_management", {
        params: filters ? { filters } : undefined,
      });
      return data;
    },
  });
};

// GET Single User_management
export const useUser_management = (id: string) => {
  return useQuery({
    queryKey: USER_MANAGEMENT_KEYS.detail(id),
    queryFn: async (): Promise<User_management> => {
      const { data } = await axios.get(`/api/user_management/${id}`);
      return data;
    },
    enabled: !!id,
  });
};

// CREATE User_management
export const useCreateUser_management = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateUser_management): Promise<User_management> => {
      const { data } = await axios.post("/api/user_management", input);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: USER_MANAGEMENT_KEYS.lists() });
    },
  });
};

// UPDATE User_management
export const useUpdateUser_management = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      input,
    }: {
      id: string;
      input: Partial<CreateUser_management>;
    }): Promise<User_management> => {
      const { data } = await axios.put(`/api/user_management/${id}`, input);
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: USER_MANAGEMENT_KEYS.lists() });
      queryClient.setQueryData(USER_MANAGEMENT_KEYS.detail(data.id), data);
    },
  });
};

// DELETE User_management
export const useDeleteUser_management = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      await axios.delete(`/api/user_management/${id}`);
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: USER_MANAGEMENT_KEYS.lists() });
      queryClient.removeQueries({ queryKey: USER_MANAGEMENT_KEYS.detail(id) });
    },
  });
};

// PREFETCH User_management
export const usePrefetchUser_management = () => {
  const queryClient = useQueryClient();

  return (id: string) => {
    queryClient.prefetchQuery({
      queryKey: USER_MANAGEMENT_KEYS.detail(id),
      queryFn: async (): Promise<User_management> => {
        const { data } = await axios.get(`/api/user_management/${id}`);
        return data;
      },
    });
  };
};

// INVALIDATE User_management
export const useInvalidateUser_management = () => {
  const queryClient = useQueryClient();

  return {
    invalidateAll: () => {
      queryClient.invalidateQueries({ queryKey: USER_MANAGEMENT_KEYS.all });
    },
    invalidateLists: () => {
      queryClient.invalidateQueries({ queryKey: USER_MANAGEMENT_KEYS.lists() });
    },
    invalidateDetail: (id: string) => {
      queryClient.invalidateQueries({ queryKey: USER_MANAGEMENT_KEYS.detail(id) });
    },
  };
};

// BULK DELETE User_management
export const useBulkDeleteUser_management = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (ids: string[]): Promise<void> => {
      await Promise.all(ids.map((id) => axios.delete(`/api/user_management/${id}`)));
    },
    onSuccess: (_, ids) => {
      queryClient.invalidateQueries({ queryKey: USER_MANAGEMENT_KEYS.lists() });
      ids.forEach((id) => {
        queryClient.removeQueries({ queryKey: USER_MANAGEMENT_KEYS.detail(id) });
      });
    },
  });
};

// BULK UPDATE Status
export const useBulkUpdateUser_managementStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      ids,
      status,
    }: {
      ids: string[];
      status: string;
    }): Promise<User_management[]> => {
      const promises = ids.map((id) =>
        axios.put(`/api/user_management/${id}`, { status }),
      );
      const responses = await Promise.all(promises);
      return responses.map((response) => response.data);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: USER_MANAGEMENT_KEYS.lists() });
      data.forEach((item) => {
        queryClient.setQueryData(USER_MANAGEMENT_KEYS.detail(item.id), item);
      });
    },
  });
};
