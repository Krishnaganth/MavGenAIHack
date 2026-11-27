import type {
  CaseActionResponse,
  CaseListResponse,
  CaseRecord,
  ChallengePrompt,
  DemoScenario,
  FeedbackRequest,
  MakerCheckerRequest,
  SessionSubmitRequest,
  SessionSubmitResponse,
  SystemStatus,
  UserRole,
} from '../types';

let currentActiveRole: UserRole = 'applicant';

export function setActiveUserRole(role: UserRole): void {
  currentActiveRole = role;
}

export class ApiError extends Error {
  status: number;
  detail: string;

  constructor(status: number, detail: string) {
    super(detail);
    this.name = 'ApiError';
    this.status = status;
    this.detail = detail;
  }
}

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      'X-User-Role': currentActiveRole,
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    let detail = `Request failed (${response.status})`;
    try {
      const data = (await response.json()) as { detail?: unknown; message?: string };
      if (typeof data?.detail === 'string') {
        detail = data.detail;
      } else if (Array.isArray(data?.detail)) {
        detail = data.detail
          .map((item: { msg?: string; loc?: unknown[] }) =>
            item?.msg ? `${Array.isArray(item.loc) ? item.loc.join('.') + ': ' : ''}${item.msg}` : JSON.stringify(item)
          )
          .join('; ');
      } else if (typeof data?.message === 'string') {
        detail = data.message;
      }
    } catch {
      const text = await response.text().catch(() => '');
      if (text) detail = text;
    }
    throw new ApiError(response.status, detail);
  }

  return (await response.json()) as T;
}

export function getSystemStatus(): Promise<SystemStatus> {
  return requestJson<SystemStatus>('/api/system/status');
}

export function getNextChallenge(deterministic: boolean): Promise<ChallengePrompt> {
  return requestJson<ChallengePrompt>(`/api/challenge/next?deterministic=${deterministic ? 'true' : 'false'}`);
}

export function submitSession(payload: SessionSubmitRequest): Promise<SessionSubmitResponse> {
  return requestJson<SessionSubmitResponse>('/api/sessions', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function getDemoScenarios(): Promise<DemoScenario[]> {
  return requestJson<DemoScenario[]>('/api/demo/scenarios');
}

export function runDemoScenario(scenarioId: string): Promise<SessionSubmitResponse> {
  return requestJson<SessionSubmitResponse>(`/api/demo/run/${encodeURIComponent(scenarioId)}`, {
    method: 'POST',
  });
}

export interface ListCasesParams {
  status?: string;
  priority?: string;
  product_type?: string;
  cluster_id?: string;
  reveal_pii?: boolean;
  userRole?: UserRole;
  limit?: number;
  offset?: number;
}

export function listCases(params: ListCasesParams = {}): Promise<CaseListResponse> {
  const qs = new URLSearchParams();
  if (params.status && params.status !== 'all') qs.set('status', params.status);
  if (params.priority && params.priority !== 'all') qs.set('priority', params.priority);
  if (params.product_type && params.product_type !== 'all') qs.set('product_type', params.product_type);
  if (params.cluster_id) qs.set('cluster_id', params.cluster_id);
  if (params.reveal_pii) qs.set('reveal_pii', 'true');
  qs.set('limit', String(params.limit ?? 100));
  qs.set('offset', String(params.offset ?? 0));

  return requestJson<CaseListResponse>(`/api/cases?${qs.toString()}`, {
    headers: {
      'X-User-Role': params.userRole ?? currentActiveRole,
    },
  });
}

export function getCaseDetail(
  caseId: string,
  revealPii = false,
  userRole?: UserRole
): Promise<CaseRecord> {
  const qs = revealPii ? '?reveal_pii=true' : '';
  return requestJson<CaseRecord>(`/api/cases/${encodeURIComponent(caseId)}${qs}`, {
    headers: {
      'X-User-Role': userRole ?? currentActiveRole,
    },
  });
}

export function submitCaseFeedback(
  caseId: string,
  payload: FeedbackRequest,
  userRole?: UserRole
): Promise<CaseActionResponse> {
  return requestJson<CaseActionResponse>(`/api/cases/${encodeURIComponent(caseId)}/feedback`, {
    method: 'POST',
    headers: {
      'X-User-Role': userRole ?? currentActiveRole,
    },
    body: JSON.stringify(payload),
  });
}

export function submitChecker(
  caseId: string,
  payload: MakerCheckerRequest,
  userRole?: UserRole
): Promise<CaseActionResponse> {
  return requestJson<CaseActionResponse>(`/api/cases/${encodeURIComponent(caseId)}/checker`, {
    method: 'POST',
    headers: {
      'X-User-Role': userRole ?? currentActiveRole,
    },
    body: JSON.stringify(payload),
  });
}

export function getReportJsonUrl(caseId: string): string {
  return `/api/reports/${encodeURIComponent(caseId)}.json`;
}

export async function downloadReportJson(caseId: string, userRole?: UserRole): Promise<void> {
  const url = getReportJsonUrl(caseId);
  const response = await fetch(url, {
    headers: {
      'X-User-Role': userRole ?? currentActiveRole,
    },
  });
  if (!response.ok) {
    throw new ApiError(response.status, `Failed to export audit report JSON (${response.status})`);
  }
  const blob = await response.blob();
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = `sentinelkyc_report_${caseId}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(objectUrl);
}
