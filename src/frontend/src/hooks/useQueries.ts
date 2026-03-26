import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Niche, PlatformStats } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllNiches() {
  const { actor, isFetching } = useActor();
  return useQuery<Niche[]>({
    queryKey: ["niches"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllNiches();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetPlatformStats() {
  const { actor, isFetching } = useActor();
  return useQuery<PlatformStats | null>({
    queryKey: ["platformStats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getPlatformStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRecordSignup() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (email: string) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.recordSignup(email);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["waitlistCount"] });
    },
  });
}

export function useGetWaitlistCount() {
  const { actor, isFetching } = useActor();
  return useQuery<bigint>({
    queryKey: ["waitlistCount"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getWaitlistCount();
    },
    enabled: !!actor && !isFetching,
  });
}
