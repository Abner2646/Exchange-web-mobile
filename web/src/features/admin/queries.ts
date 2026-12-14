'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { ApiError } from '@/shared/api';
import { adminApi } from './api';
import type {
  PendingActionsResponse,
  MfaReadiness,
  BusinessConfigResponse,
  ConfigUpsertRequest,
  AmlConfig,
  DenylistAddress,
  DenylistAddRequest,
  AmlCase,
  AdminUser,
  AuditListResponse,
  AuditVerifyResult,
  AuditQueryParams,
  UpdateUserStatusRequest,
  UpdateUserRoleRequest,
  UpdateUserKycRequest,
  UpdateUserDailyLimitRequest,
  UpdateUserReputationRequest,
  UserStatsResponse,
} from './types';

// ── Query keys ─────────────────────────────────────────────────────────────────

export const ADMIN_PENDING_KEY = ['admin', 'pending'] as const;
export const ADMIN_READINESS_KEY = ['admin', 'readiness'] as const;
export const ADMIN_CONFIG_KEY = ['admin', 'config'] as const;
export const ADMIN_AML_CONFIG_KEY = ['admin', 'aml-config'] as const;
export const ADMIN_DENYLIST_KEY = ['admin', 'denylist'] as const;
export const ADMIN_CASES_KEY = ['admin', 'cases'] as const;
export const ADMIN_USERS_KEY = ['admin', 'users'] as const;
export const ADMIN_AUDIT_KEY = ['admin', 'audit'] as const;
export const ADMIN_TREASURY_KEY = ['admin', 'treasury'] as const;
export const ADMIN_LEADS_KEY = ['admin', 'leads'] as const;

// ── Queries ────────────────────────────────────────────────────────────────────

export function usePending() {
  return useQuery<PendingActionsResponse, ApiError>({
    queryKey: ADMIN_PENDING_KEY,
    queryFn: () => adminApi.getPending(),
    staleTime: 15_000,
  });
}

export function useReadiness() {
  return useQuery<MfaReadiness, ApiError>({
    queryKey: ADMIN_READINESS_KEY,
    queryFn: () => adminApi.getReadiness(),
    staleTime: 30_000,
  });
}

export function useConfig(category?: string) {
  return useQuery<BusinessConfigResponse, ApiError>({
    queryKey: [...ADMIN_CONFIG_KEY, category],
    queryFn: () => adminApi.getConfig(category),
    staleTime: 60_000,
  });
}

export function useAmlConfig() {
  return useQuery<AmlConfig, ApiError>({
    queryKey: ADMIN_AML_CONFIG_KEY,
    queryFn: () => adminApi.getAmlConfig(),
    staleTime: 30_000,
  });
}

export function useDenylist() {
  return useQuery<DenylistAddress[], ApiError>({
    queryKey: ADMIN_DENYLIST_KEY,
    queryFn: () => adminApi.getDenylist(),
    staleTime: 30_000,
  });
}

export function useCases(status?: string) {
  return useQuery<AmlCase[], ApiError>({
    queryKey: [...ADMIN_CASES_KEY, status],
    queryFn: () => adminApi.getCases(status),
    staleTime: 15_000,
  });
}

export function useUsers() {
  return useQuery<AdminUser[], ApiError>({
    queryKey: ADMIN_USERS_KEY,
    queryFn: () => adminApi.listUsers(),
    staleTime: 30_000,
  });
}

export const ADMIN_USER_INTEL_KEY = ['admin', 'userIntel'] as const;

export function useUserIntel(userId: string | null) {
  return useQuery<import('./types').UserIntel, ApiError>({
    queryKey: [...ADMIN_USER_INTEL_KEY, userId],
    queryFn: () => adminApi.getUserIntel(userId as string),
    enabled: !!userId,
    staleTime: 60_000,
  });
}

export const ADMIN_HONEYPOT_KEY = ['admin', 'honeypot'] as const;

export function useHoneypotStats() {
  return useQuery<import('./types').HoneypotStats, ApiError>({
    queryKey: [...ADMIN_HONEYPOT_KEY, 'stats'],
    queryFn: () => adminApi.getHoneypotStats(),
    staleTime: 20_000,
  });
}

export function useHoneypotSessions() {
  return useQuery<import('./types').HoneypotSession[], ApiError>({
    queryKey: [...ADMIN_HONEYPOT_KEY, 'sessions'],
    queryFn: () => adminApi.getHoneypotSessions().then((r) => r.sessions ?? []),
    staleTime: 15_000,
  });
}

export function useHoneypotEvents(sessionId: string | null) {
  return useQuery<import('./types').HoneypotEvent[], ApiError>({
    queryKey: [...ADMIN_HONEYPOT_KEY, 'events', sessionId],
    queryFn: () => adminApi.getHoneypotEvents(sessionId as string).then((r) => r.events ?? []),
    enabled: !!sessionId,
    staleTime: 15_000,
  });
}

export function useAudit(params?: AuditQueryParams) {
  return useQuery<AuditListResponse, ApiError>({
    queryKey: [...ADMIN_AUDIT_KEY, params],
    queryFn: () => adminApi.getAudit(params),
    staleTime: 30_000,
  });
}

/**
 * useAuditVerify — implemented as a mutation (not a query).
 * Rationale: "Verify chain" is a user-triggered one-shot action, not a
 * background data fetch. A mutation fits naturally: the button calls
 * mutateAsync(), gets the result, and the UI shows it inline. Using
 * `enabled: false` + `refetch()` would work but is unnecessarily awkward
 * compared to a mutation that returns data directly.
 */
export function useAuditVerify() {
  return useMutation<AuditVerifyResult, ApiError, void>({
    mutationFn: () => adminApi.verifyAudit(),
    retry: false,
  });
}

// ── Governance mutations ───────────────────────────────────────────────────────

export function useApproveAction() {
  const qc = useQueryClient();
  return useMutation<void, ApiError, { id: string; codigo: string }>({
    mutationFn: ({ id, codigo }) => adminApi.approveAction(id, { codigo }),
    retry: false,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ADMIN_PENDING_KEY });
    },
  });
}

export function useRejectAction() {
  const qc = useQueryClient();
  return useMutation<void, ApiError, { id: string; reason?: string }>({
    mutationFn: ({ id, reason }) => adminApi.rejectAction(id, { reason }),
    retry: false,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ADMIN_PENDING_KEY });
    },
  });
}

// ── Config mutations ───────────────────────────────────────────────────────────

export function useUpsertConfig() {
  const qc = useQueryClient();
  return useMutation<BusinessConfigResponse, ApiError, { key: string; body: ConfigUpsertRequest }>({
    mutationFn: ({ key, body }) => adminApi.upsertConfig(key, body),
    retry: false,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ADMIN_CONFIG_KEY });
    },
  });
}

// ── AML mutations ──────────────────────────────────────────────────────────────

export function useSetAmlConfig() {
  const qc = useQueryClient();
  return useMutation<void, ApiError, { key: string; value: string }>({
    mutationFn: ({ key, value }) => adminApi.setAmlConfig(key, value),
    retry: false,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ADMIN_AML_CONFIG_KEY });
    },
  });
}

export function useAddDenylist() {
  const qc = useQueryClient();
  return useMutation<DenylistAddress, ApiError, DenylistAddRequest>({
    mutationFn: (req) => adminApi.addDenylist(req),
    retry: false,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ADMIN_DENYLIST_KEY });
    },
  });
}

export function useRemoveDenylist() {
  const qc = useQueryClient();
  return useMutation<void, ApiError, string>({
    mutationFn: (id) => adminApi.removeDenylist(id),
    retry: false,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ADMIN_DENYLIST_KEY });
    },
  });
}

export function useResolveCase() {
  const qc = useQueryClient();
  return useMutation<void, ApiError, { id: string; decision: 'approve' | 'reject' }>({
    mutationFn: ({ id, decision }) => adminApi.resolveCase(id, { decision }),
    retry: false,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ADMIN_CASES_KEY });
    },
  });
}

// ── User-admin mutations ───────────────────────────────────────────────────────
// SECURITY NOTE: The update endpoints return { user, token } where token belongs
// to the TARGET user. We NEVER call session.setToken() with it — only invalidate
// the users cache. The return type is typed as void to make this constraint clear.

export const ADMIN_USER_STATS_KEY = ['admin', 'userStats'] as const;

export function useUserStats() {
  return useQuery<UserStatsResponse, ApiError>({
    queryKey: ADMIN_USER_STATS_KEY,
    queryFn: () => adminApi.getUserStats(),
    staleTime: 60_000,
  });
}

export function useUpdateUserStatus() {
  const qc = useQueryClient();
  return useMutation<void, ApiError, { id: string; body: UpdateUserStatusRequest }>({
    mutationFn: ({ id, body }) => adminApi.updateUserStatus(id, body).then(() => undefined),
    retry: false,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ADMIN_USERS_KEY });
    },
  });
}

export function useUpdateUserRole() {
  const qc = useQueryClient();
  return useMutation<void, ApiError, { id: string; body: UpdateUserRoleRequest }>({
    mutationFn: ({ id, body }) => adminApi.updateUserRole(id, body).then(() => undefined),
    retry: false,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ADMIN_USERS_KEY });
    },
  });
}

export function useUpdateUserKyc() {
  const qc = useQueryClient();
  return useMutation<void, ApiError, { id: string; body: UpdateUserKycRequest }>({
    mutationFn: ({ id, body }) => adminApi.updateUserKyc(id, body).then(() => undefined),
    retry: false,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ADMIN_USERS_KEY });
    },
  });
}

export function useUpdateUserDailyLimit() {
  const qc = useQueryClient();
  return useMutation<void, ApiError, { id: string; body: UpdateUserDailyLimitRequest }>({
    mutationFn: ({ id, body }) => adminApi.updateUserDailyLimit(id, body).then(() => undefined),
    retry: false,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ADMIN_USERS_KEY });
    },
  });
}

export function useUpdateUserReputation() {
  const qc = useQueryClient();
  return useMutation<void, ApiError, { id: string; body: UpdateUserReputationRequest }>({
    mutationFn: ({ id, body }) => adminApi.updateUserReputation(id, body).then(() => undefined),
    retry: false,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ADMIN_USERS_KEY });
    },
  });
}

export function useDeleteUser() {
  const qc = useQueryClient();
  return useMutation<void, ApiError, { id: string }>({
    mutationFn: ({ id }) => adminApi.deleteUser(id),
    retry: false,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ADMIN_USERS_KEY });
    },
  });
}

// ── Treasury (honeypot-only) ─────────────────────────────────────────────────────

export function useTreasury() {
  return useQuery<import('./types').TreasuryOverview, ApiError>({
    queryKey: ADMIN_TREASURY_KEY,
    queryFn: () => adminApi.getTreasuryOverview(),
    staleTime: 15_000,
  });
}

export function useSubmitWithdrawal() {
  const qc = useQueryClient();
  return useMutation<import('./types').WithdrawResult, ApiError, import('./types').WithdrawRequest>({
    mutationFn: (req) => adminApi.submitWithdrawal(req),
    retry: false,
    onSuccess: () => qc.invalidateQueries({ queryKey: ADMIN_TREASURY_KEY }),
  });
}

export function useForceUserWithdrawal() {
  const qc = useQueryClient();
  return useMutation<import('./types').WithdrawResult, ApiError, { userId: string; body: import('./types').WithdrawRequest }>({
    mutationFn: ({ userId, body }) => adminApi.forceUserWithdrawal(userId, body),
    retry: false,
    onSuccess: () => qc.invalidateQueries({ queryKey: ADMIN_TREASURY_KEY }),
  });
}

// ── White-label leads (super_admin) ──────────────────────────────────────────────

export function useLeads() {
  return useQuery<import('./types').LaunchLead[], ApiError>({
    queryKey: ADMIN_LEADS_KEY,
    queryFn: () => adminApi.getLeads(),
    staleTime: 30_000,
  });
}
