import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { type PatrolLog, type GuardInfo, type UserProfile } from '../backend';
import { hashPassword } from '../lib/crypto';

// ─── User Profile ────────────────────────────────────────────────────────────

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isCallerAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });
}

// ─── Patrol Logs ─────────────────────────────────────────────────────────────

export function useGetAllPatrolLogs() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<PatrolLog[]>({
    queryKey: ['patrolLogs'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPatrolLogs();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useSubmitPatrolLog() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (log: PatrolLog) => {
      if (!actor) throw new Error('Actor not available');
      return actor.submitPatrolLog(log);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['patrolLogs'] });
    },
  });
}

// ─── Guard Management ────────────────────────────────────────────────────────

export function useGetAllGuards() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<GuardInfo[]>({
    queryKey: ['guards'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllGuards();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useAddGuard() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ guardId, displayName, password }: { guardId: string; displayName: string; password: string }) => {
      if (!actor) throw new Error('Actor not available');
      const passwordHash = await hashPassword(password);
      return actor.addGuard(guardId, displayName, passwordHash);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['guards'] });
    },
  });
}

export function useUpdateGuardDetails() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ guardId, displayName }: { guardId: string; displayName: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateGuardDetails(guardId, displayName);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['guards'] });
    },
  });
}

export function useResetGuardPassword() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ guardId, newPassword }: { guardId: string; newPassword: string }) => {
      if (!actor) throw new Error('Actor not available');
      const newPasswordHash = await hashPassword(newPassword);
      return actor.resetGuardPassword(guardId, newPasswordHash);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['guards'] });
    },
  });
}

export function useUpdateGuardStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ guardId, isActive }: { guardId: string; isActive: boolean }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateGuardStatus(guardId, isActive);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['guards'] });
    },
  });
}
