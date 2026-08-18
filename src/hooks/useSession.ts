import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useApi } from "./useApi";
import { toast } from "sonner";
import { AxiosError } from "axios";
import { useAuth } from "@clerk/nextjs";

export const useActiveSessions = () => {
  const api = useApi();
  const { isLoaded, isSignedIn } = useAuth();
  return useQuery({
    queryKey: ["active-sessions"],
    queryFn: async ({ signal }) => {
      const res = await api.get("/session/active", { signal });
      return res.data;
    },
    refetchInterval: 10_000,
    refetchOnWindowFocus: true,
    refetchOnMount: "always",
    retry: false,
    enabled: isLoaded && isSignedIn,
  });
};

export const useCreateSession = () => {
  const api = useApi();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { problem: string; difficulty: string }) => {
      const res = await api.post("/session", data);
      return res.data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["active-sessions"] });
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
  const { isLoaded, isSignedIn } = useAuth();
  return useQuery({
    queryKey: ["recent-sessions"],
    queryFn: async ({ signal }) => {
      const res = await api.get("/session/recent", { signal });
      return res.data;
    },
    refetchOnMount: "always",
    retry: false,
    enabled: isLoaded && isSignedIn,
  });
};

export const useSessionById = (id: string) => {
  const api = useApi();
  const { isLoaded, isSignedIn } = useAuth();
  return useQuery({
    queryKey: ["session", id],
    queryFn: async () => {
      const res = await api.get(`/session/${id}`);
      return res.data;
    },
    enabled: Boolean(id) && isLoaded && isSignedIn,
    refetchInterval: 5000,
  });
};

export const useJoinSession = () => {
  const api = useApi();
  return useMutation({
    mutationFn: async (id: string) => {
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

export const useEndSession = () => {
  const api = useApi();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await api.post(`/session/${id}/end`);
      return res.data;
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["active-sessions"] }),
        queryClient.invalidateQueries({ queryKey: ["recent-sessions"] }),
      ]);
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
