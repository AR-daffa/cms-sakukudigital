---
to: src/modules/<%= name %>/hooks/use<%= Name %>.ts
---
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { <%= Name %>, <%= Name %>List, Create<%= Name %> } from "../types";

export const <%= Name.toUpperCase() %>_KEYS = {
  all: ["<%= name %>"] as const,
  lists: () => [...<%= Name.toUpperCase() %>_KEYS.all, "list"] as const,
  list: (filters: string) => [...<%= Name.toUpperCase() %>_KEYS.lists(), { filters }] as const,
  details: () => [...<%= Name.toUpperCase() %>_KEYS.all, "detail"] as const,
  detail: (id: string) => [...<%= Name.toUpperCase() %>_KEYS.details(), id] as const,
};

// GET All <%= Name %>
export const use<%= Name %>List = (filters?: string) => {
  return useQuery({
    queryKey: <%= Name.toUpperCase() %>_KEYS.list(filters || ""),
    queryFn: async (): Promise<<%= Name %>List> => {
      const { data } = await axios.get("/api/<%= name %>", {
        params: filters ? { filters } : undefined,
      });
      return data;
    },
  });
};

// GET Single <%= Name %>
export const use<%= Name %> = (id: string) => {
  return useQuery({
    queryKey: <%= Name.toUpperCase() %>_KEYS.detail(id),
    queryFn: async (): Promise<<%= Name %>> => {
      const { data } = await axios.get(`/api/<%= name %>/${id}`);
      return data;
    },
    enabled: !!id,
  });
};

// CREATE <%= Name %>
export const useCreate<%= Name %> = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: Create<%= Name %>): Promise<<%= Name %>> => {
      const { data } = await axios.post("/api/<%= name %>", input);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: <%= Name.toUpperCase() %>_KEYS.lists() });
    },
  });
};

// UPDATE <%= Name %>
export const useUpdate<%= Name %> = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      input,
    }: {
      id: string;
      input: Partial<Create<%= Name %>>;
    }): Promise<<%= Name %>> => {
      const { data } = await axios.put(`/api/<%= name %>/${id}`, input);
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: <%= Name.toUpperCase() %>_KEYS.lists() });
      queryClient.setQueryData(<%= Name.toUpperCase() %>_KEYS.detail(data.id), data);
    },
  });
};

// DELETE <%= Name %>
export const useDelete<%= Name %> = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      await axios.delete(`/api/<%= name %>/${id}`);
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: <%= Name.toUpperCase() %>_KEYS.lists() });
      queryClient.removeQueries({ queryKey: <%= Name.toUpperCase() %>_KEYS.detail(id) });
    },
  });
};

// PREFETCH <%= Name %>
export const usePrefetch<%= Name %> = () => {
  const queryClient = useQueryClient();

  return (id: string) => {
    queryClient.prefetchQuery({
      queryKey: <%= Name.toUpperCase() %>_KEYS.detail(id),
      queryFn: async (): Promise<<%= Name %>> => {
        const { data } = await axios.get(`/api/<%= name %>/${id}`);
        return data;
      },
    });
  };
};

// INVALIDATE <%= Name %>
export const useInvalidate<%= Name %> = () => {
  const queryClient = useQueryClient();

  return {
    invalidateAll: () => {
      queryClient.invalidateQueries({ queryKey: <%= Name.toUpperCase() %>_KEYS.all });
    },
    invalidateLists: () => {
      queryClient.invalidateQueries({ queryKey: <%= Name.toUpperCase() %>_KEYS.lists() });
    },
    invalidateDetail: (id: string) => {
      queryClient.invalidateQueries({ queryKey: <%= Name.toUpperCase() %>_KEYS.detail(id) });
    },
  };
};

// BULK DELETE <%= Name %>
export const useBulkDelete<%= Name %> = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (ids: string[]): Promise<void> => {
      await Promise.all(ids.map((id) => axios.delete(`/api/<%= name %>/${id}`)));
    },
    onSuccess: (_, ids) => {
      queryClient.invalidateQueries({ queryKey: <%= Name.toUpperCase() %>_KEYS.lists() });
      ids.forEach((id) => {
        queryClient.removeQueries({ queryKey: <%= Name.toUpperCase() %>_KEYS.detail(id) });
      });
    },
  });
};

// BULK UPDATE Status
export const useBulkUpdate<%= Name %>Status = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      ids,
      status,
    }: {
      ids: string[];
      status: string;
    }): Promise<<%= Name %>[]> => {
      const promises = ids.map((id) =>
        axios.put(`/api/<%= name %>/${id}`, { status }),
      );
      const responses = await Promise.all(promises);
      return responses.map((response) => response.data);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: <%= Name.toUpperCase() %>_KEYS.lists() });
      data.forEach((item) => {
        queryClient.setQueryData(<%= Name.toUpperCase() %>_KEYS.detail(item.id), item);
      });
    },
  });
};
