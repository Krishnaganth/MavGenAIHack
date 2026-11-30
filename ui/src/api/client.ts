import type {
  AuditLogEntry,
  BusinessAssumptions,
  BusinessMetrics,
  CaseActionResponse,
  CaseListResponse,
  CaseRecord,
  ChallengePrompt,
  DemoScenario,
  FairnessDriftResponse,
  FeedbackRequest,
  GraphNodeDetailResponse,
  GraphResponse,
  LearningMetrics,
  MakerCheckerRequest,
  ModelCard,
  Policy,
  PolicyApprovalRequest,
  PolicySimulationRequest,
  PolicySimulationResponse,
  PolicyUpdateRequest,
  RetentionConfig,
  RetrainResponse,
  SessionSubmitRequest,
  SessionSubmitResponse,
  SystemStatus,
  UserRole,
  WebhookConfig,
} from '../types';

let currentActiveRole: UserRole = 'applicant';
let authTokenProvider: (() => Promise<string | null>) | null = null;

export function setActiveUserRole(role: UserRole): void {
  currentActiveRole = role;
}

export function setAuthTokenProvider(
  provider: (() => Promise<string | null>) | null
): void {
  authTokenProvider = provider;
}

async function getAuthHeaders(): Promise<Record<string, string>> {
  if (!authTokenProvider) return {};
  try {
    const token = await authTokenProvider();
    if (token) {
      return { Authorization: `Bearer ${token}` };
    }
  } catch {
    // Ignore token retrieval failures and proceed without bearer header
  }
  return {};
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

async function parseErrorResponse(response: Response): Promise<ApiError> {
  let detail = `Request failed (${response.status})`;
  try {
    const data = (await response.json()) as { detail?: unknown; message?: string };
    if (typeof data?.detail === 'string') {
      detail = data.detail;
    } else if (Array.isArray(data?.detail)) {
      detail = data.detail
        .map((item: { msg?: string; loc?: unknown[] }) =>
          item?.msg
            ? `${Array.isArray(item.loc) ? item.loc.join('.') + ': ' : ''}${item.msg}`
            : JSON.stringify(item)
        )
        .join('; ');
    } else if (typeof data?.message === 'string') {
      detail = data.message;
    }
  } catch {
    const text = await response.text().catch(() => '');
    if (text) detail = text;
  }
  return new ApiError(response.status, detail);
}

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const authHeaders = await getAuthHeaders();
  const response = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      'X-User-Role': currentActiveRole,
      ...authHeaders,
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    throw await parseErrorResponse(response);
  }

  return (await response.json()) as T;
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(objectUrl);
}

/* ---------------- System & Onboarding ---------------- */

export function getSystemStatus(): Promise<SystemStatus> {
  return requestJson<SystemStatus>('/api/system/status');
}

export function getNextChallenge(deterministic: boolean): Promise<ChallengePrompt> {
  return requestJson<ChallengePrompt>(
    `/api/challenge/next?deterministic=${deterministic ? 'true' : 'false'}`
  );
}

export function submitSession(payload: SessionSubmitRequest): Promise<SessionSubmitResponse> {
  return requestJson<SessionSubmitResponse>('/api/sessions', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function submitSessionUpload(
  formData: FormData,
  userRole?: UserRole
): Promise<SessionSubmitResponse> {
  const authHeaders = await getAuthHeaders();
  const response = await fetch('/api/sessions/upload', {
    method: 'POST',
    headers: {
      'X-User-Role': userRole ?? currentActiveRole,
      ...authHeaders,
    },
    body: formData,
  });

  if (!response.ok) {
    throw await parseErrorResponse(response);
  }
  return (await response.json()) as SessionSubmitResponse;
}

export function getDemoScenarios(): Promise<DemoScenario[]> {
  return requestJson<DemoScenario[]>('/api/demo/scenarios');
}

export function runDemoScenario(scenarioId: string): Promise<SessionSubmitResponse> {
  return requestJson<SessionSubmitResponse>(`/api/demo/run/${encodeURIComponent(scenarioId)}`, {
    method: 'POST',
  });
}

/* ---------------- Analyst Queue & Maker-Checker ---------------- */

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
  if (params.product_type && params.product_type !== 'all') {
    qs.set('product_type', params.product_type);
  }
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

/* ---------------- Audit Reports (JSON + PDF) ---------------- */

export function getReportJsonUrl(caseId: string): string {
  return `/api/reports/${encodeURIComponent(caseId)}.json`;
}

export function getReportPdfUrl(caseId: string): string {
  return `/api/reports/${encodeURIComponent(caseId)}.pdf`;
}

export async function downloadReportJson(caseId: string, userRole?: UserRole): Promise<void> {
  const authHeaders = await getAuthHeaders();
  const response = await fetch(getReportJsonUrl(caseId), {
    headers: {
      'X-User-Role': userRole ?? currentActiveRole,
      ...authHeaders,
    },
  });
  if (!response.ok) {
    throw new ApiError(response.status, `Failed to export audit report JSON (${response.status})`);
  }
  const blob = await response.blob();
  triggerBlobDownload(blob, `sentinelkyc_report_${caseId}.json`);
}

export async function downloadReportPdf(caseId: string, userRole?: UserRole): Promise<void> {
  const authHeaders = await getAuthHeaders();
  const response = await fetch(getReportPdfUrl(caseId), {
    headers: {
      'X-User-Role': userRole ?? currentActiveRole,
      ...authHeaders,
    },
  });
  if (!response.ok) {
    throw new ApiError(response.status, `Failed to export audit report PDF (${response.status})`);
  }
  const blob = await response.blob();
  triggerBlobDownload(blob, `report_${caseId}.pdf`);
}

/* ---------------- Graph & Link Analysis ---------------- */

export interface GetGraphParams {
  cluster_id?: string;
  suspicious_only?: boolean;
  limit_cases?: number;
}

export function getGraph(params: GetGraphParams = {}): Promise<GraphResponse> {
  const qs = new URLSearchParams();
  if (params.cluster_id && params.cluster_id !== 'all') {
    qs.set('cluster_id', params.cluster_id);
  }
  if (params.suspicious_only) {
    qs.set('suspicious_only', 'true');
  }
  qs.set('limit_cases', String(params.limit_cases ?? 120));
  return requestJson<GraphResponse>(`/api/graph?${qs.toString()}`);
}

export function getGraphNode(nodeId: string): Promise<GraphNodeDetailResponse> {
  return requestJson<GraphNodeDetailResponse>(`/api/graph/node/${encodeURIComponent(nodeId)}`);
}

/* ---------------- Learning Loop & Champion/Challenger ---------------- */

export function getLearningMetrics(): Promise<LearningMetrics> {
  return requestJson<LearningMetrics>('/api/learning/metrics');
}

export function retrainModel(userRole?: UserRole): Promise<RetrainResponse> {
  return requestJson<RetrainResponse>('/api/learning/retrain', {
    method: 'POST',
    headers: {
      'X-User-Role': userRole ?? currentActiveRole,
    },
  });
}

/* ---------------- Product-Aware Policy Console ---------------- */

export function listPolicies(): Promise<Policy[]> {
  return requestJson<Policy[]>('/api/policies');
}

export function proposePolicy(
  payload: PolicyUpdateRequest,
  userRole?: UserRole
): Promise<Policy> {
  return requestJson<Policy>('/api/policies', {
    method: 'POST',
    headers: {
      'X-User-Role': userRole ?? currentActiveRole,
    },
    body: JSON.stringify(payload),
  });
}

export function approvePolicy(
  version: string,
  payload: PolicyApprovalRequest,
  userRole?: UserRole
): Promise<Policy> {
  return requestJson<Policy>(`/api/policies/${encodeURIComponent(version)}/approve`, {
    method: 'POST',
    headers: {
      'X-User-Role': userRole ?? currentActiveRole,
    },
    body: JSON.stringify(payload),
  });
}

export function simulatePolicy(payload: PolicySimulationRequest): Promise<PolicySimulationResponse> {
  return requestJson<PolicySimulationResponse>('/api/policies/simulate', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

/* ---------------- Business ROI, Governance, Audit, Drift ---------------- */

export function getBusinessMetrics(): Promise<BusinessMetrics> {
  return requestJson<BusinessMetrics>('/api/business/metrics');
}

export function updateBusinessAssumptions(
  payload: BusinessAssumptions,
  userRole?: UserRole
): Promise<BusinessMetrics> {
  return requestJson<BusinessMetrics>('/api/business/assumptions', {
    method: 'PUT',
    headers: {
      'X-User-Role': userRole ?? currentActiveRole,
    },
    body: JSON.stringify(payload),
  });
}

export function getModelCard(): Promise<ModelCard> {
  return requestJson<ModelCard>('/api/governance/model-card');
}

export function getAuditLog(params: { limit?: number; entity_id?: string } = {}): Promise<AuditLogEntry[]> {
  const qs = new URLSearchParams();
  qs.set('limit', String(params.limit ?? 100));
  if (params.entity_id && params.entity_id.trim()) {
    qs.set('entity_id', params.entity_id.trim());
  }
  return requestJson<AuditLogEntry[]>(`/api/governance/audit-log?${qs.toString()}`);
}

export function getFairnessDrift(): Promise<FairnessDriftResponse> {
  return requestJson<FairnessDriftResponse>('/api/governance/fairness-drift');
}

/* ---------------- Webhooks & Privacy Retention ---------------- */

export function listWebhooks(): Promise<WebhookConfig[]> {
  return requestJson<WebhookConfig[]>('/api/webhooks');
}

export function createWebhook(
  payload: WebhookConfig,
  userRole?: UserRole
): Promise<WebhookConfig> {
  return requestJson<WebhookConfig>('/api/webhooks', {
    method: 'POST',
    headers: {
      'X-User-Role': userRole ?? currentActiveRole,
    },
    body: JSON.stringify(payload),
  });
}

export function deleteWebhook(
  webhookId: string,
  userRole?: UserRole
): Promise<{ deleted: boolean; webhook_id: string }> {
  return requestJson<{ deleted: boolean; webhook_id: string }>(
    `/api/webhooks/${encodeURIComponent(webhookId)}`,
    {
      method: 'DELETE',
      headers: {
        'X-User-Role': userRole ?? currentActiveRole,
      },
    }
  );
}

export function getRetentionConfig(): Promise<RetentionConfig> {
  return requestJson<RetentionConfig>('/api/governance/retention');
}

export function updateRetentionConfig(
  payload: RetentionConfig,
  userRole?: UserRole
): Promise<RetentionConfig> {
  return requestJson<RetentionConfig>('/api/governance/retention', {
    method: 'PUT',
    headers: {
      'X-User-Role': userRole ?? currentActiveRole,
    },
    body: JSON.stringify(payload),
  });
}
