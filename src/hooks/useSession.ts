import { useMutation, useQuery } from "@tanstack/react-query";
import { useApi } from "./useApi";
import { toast } from "sonner";
import { AxiosError } from "axios";

export const useActiveSessions = () => {
  const api = useApi();
  return useQuery({
    queryKey: ["active-sessions"],
    queryFn: async () => {
      const res = await api.get("/session/active");
      return res.data;
    },
  });
};

export const useCreateSession = () => {
  const api = useApi();
  return useMutation({
    mutationFn: async (data: { problem: string; difficulty: string }) => {
      const res = await api.post("/session", data);
      return res.data;
    },
    onSuccess: () => {
      toast.success("Session created successfully");
    },
    onError: (error: unknown) => {
      if (error instanceof AxiosError) {
        toast.error(error.response?.data.message || "Failed to create session");
      } else {
        toast.error("Failed to create session");
      }
    },
  });
};

export const useRecentSessions = () => {
  const api = useApi();
  return useQuery({
    queryKey: ["recent-sessions"],
    queryFn: async () => {
      const res = await api.get("/session/recent");
      return res.data;
    },
  });
};

export const useSessionById = (id: string) => {
  const api = useApi();
  return useQuery({
    queryKey: ["session", id],
    queryFn: async () => {
      const res = await api.get(`/session/${id}`);
      return res.data;
    },
    enabled: !!id,
    refetchInterval: 5000,
  });
};

export const useJoinSession = (id: string) => {
  const api = useApi();
  return useMutation({
    mutationFn: async () => {
      const res = await api.post(`/session/${id}/join`);
      return res.data;
    },
    onSuccess: () => {
      toast.success("Session joined successfully");
    },
    onError: (error: unknown) => {
      if (error instanceof AxiosError) {
        toast.error(error.response?.data.message || "Failed to join session");
      } else {
        toast.error("Failed to join session");
      }
    },
  });
};

export const useEndSession = (id: string) => {
  const api = useApi();
  return useMutation({
    mutationFn: async () => {
      const res = await api.post(`/session/${id}/end`);
      return res.data;
    },
    onSuccess: () => {
      toast.success("Session ended successfully");
    },
    onError: (error: unknown) => {
      if (error instanceof AxiosError) {
        toast.error(error.response?.data.message || "Failed to end session");
      } else {
        toast.error("Failed to end session");
      }
    },
  });
};
