export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export interface UserPersona {
  id: number;
  email: string;
  full_name: string;
  department: string;
  role: string;
  is_active: boolean;
}

export interface NotificationItem {
  id: number;
  event_type: string;
  assessment_code: string;
  application_name: string;
  channel: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface ScanStreamLogEvent {
  type?: "log";
  timestamp: string;
  level: "INFO" | "CMD" | "SCAN" | "OK" | "WARN" | "ERR";
  stage: string;
  message: string;
}

export interface SystemSettings {
  scanner_mode: string;
  production_ready: boolean;
  max_zip_size_mb: number;
  max_expanded_size_mb: number;
  max_file_count: number;
  max_scan_seconds: number;
  security_intel_status: string;
  trivy_db_available: boolean;
  trivy_version: string;
  gitleaks_version: string;
  semgrep_version: string;
  osv_version?: string;
  guarddog_version?: string;
  sharepoint_vault_url: string;
  teams_webhook_url: string;
  freshservice_domain: string;
  updated_at?: string | null;
}

export interface AuditEvent {
  id: number;
  assessment_code?: string | null;
  sgates_app_id?: string | null;
  actor_email: string;
  actor_role: string;
  event_type: string;
  previous_state: string;
  new_state: string;
  sha256_file_hash: string;
  summary: string;
  immutable_signature: string;
  created_at: string;
}

export interface ScannerSummaryCounts {
  critical?: number;
  high?: number;
  medium?: number;
  low?: number;
  total?: number;
  secrets_detected?: number;
  redaction_enforced?: boolean;
}

export interface AssessmentSummary {
  id: number;
  assessment_code: string;
  application_id?: number;
  application_name: string;
  sgates_app_id?: string;
  department: string;
  business_owner?: string;
  technical_owner?: string;
  ai_tool: string;
  version: string;
  technical_status: string;
  risk_level: string;
  final_decision: string;
  trivy_summary: ScannerSummaryCounts;
  gitleaks_summary: ScannerSummaryCounts;
  semgrep_summary: ScannerSummaryCounts;
  av_status: string;
  sandbox_required: boolean;
  sandbox_status: string;
  created_at: string;
}

export interface FindingItem {
  id: number;
  finding_code: string;
  scanner: string;
  finding_type: string;
  severity: string;
  title: string;
  description: string;
  file_path: string;
  line_number: number;
  package_name: string;
  installed_version: string;
  fixed_version: string;
  vulnerability_id: string;
  redacted_value: string;
  recommendation: string;
  status: string;
  reviewer_comment: string;
  itsm_ticket_id: string;
}

export interface DependencyItem {
  id: number;
  package_name: string;
  version: string;
  ecosystem: string;
  vulnerability_id: string;
  severity: string;
  fixed_version: string;
  reviewer_status: string;
  last_release_date: string;
  maintainer_status: string;
  publisher_identity: string;
  alternative_package: string;
  malicious_risk: string;
  reviewer_notes: string;
}

export interface AssessmentDetail {
  id: number;
  assessment_code: string;
  version: string;
  submitter_email: string;
  submitter_name: string;
  zip_filename: string;
  zip_size_bytes: number;
  expanded_size_bytes: number;
  file_count: number;
  sha256_hash: string;
  zip_valid: boolean;
  zip_validation_errors: string[];
  file_inventory_preview: Array<Record<string, unknown>>;
  technical_status: string;
  risk_level: string;
  status_reasons: string[];
  governance_disclaimer: string;
  scanner_versions: Record<string, string>;
  trivy_summary: ScannerSummaryCounts;
  gitleaks_summary: ScannerSummaryCounts;
  semgrep_summary: ScannerSummaryCounts;
  av_status: string;
  av_notes: string;
  av_evidence_ref: string;
  av_reviewed_by: string;
  sandbox_required: boolean;
  sandbox_reasons: string[];
  sandbox_status: string;
  sandbox_technology: string;
  sandbox_notes: string;
  sandbox_reviewed_by: string;
  final_decision: string;
  decision_by: string;
  decision_role: string;
  decision_notes: string;
  decision_at: string | null;
  evidence_vault_path: string;
  sharepoint_synced: boolean;
  sharepoint_url: string;
  created_at: string;
  application: {
    id: number;
    sgates_app_id: string;
    name: string;
    department: string;
    business_owner: string;
    technical_owner: string;
    description: string;
    ai_tool: string;
    app_type: string;
    data_classification: string;
    external_connections: string[];
    expected_users: number;
    requires_admin_privileges: boolean;
    production_status: string;
    next_review_date: string;
  } | null;
  findings: FindingItem[];
  dependencies: DependencyItem[];
  vault_artifacts: Array<{
    relative_path: string;
    folder: string;
    filename: string;
    size_bytes: number;
  }>;
  audit_history: AuditEvent[];
}

export interface ApplicationSummary {
  id: number;
  sgates_app_id: string;
  name: string;
  latest_version: string;
  department: string;
  business_owner: string;
  technical_owner: string;
  description: string;
  ai_tool: string;
  app_type: string;
  data_classification: string;
  external_connections: string[];
  expected_users: number;
  requires_admin_privileges: boolean;
  risk_level: string;
  security_status: string;
  production_status: string;
  last_scan_date: string;
  next_review_date: string;
  assessments: Array<{
    assessment_code: string;
    version: string;
    technical_status: string;
    risk_level: string;
    final_decision: string;
    created_at: string;
  }>;
}

export interface DashboardSummary {
  scanner_mode: string;
  production_ready: boolean;
  security_intelligence: {
    status: string;
    trivy_db_available: boolean;
    trivy_version: string;
    gitleaks_version: string;
    semgrep_version: string;
    osv_version?: string;
    guarddog_version?: string;
  };
  kpis: {
    registered_apps_count: number;
    total_assessments_count: number;
    registered_scoped_apps_pct: number;
    scanned_before_pilot_pct: number;
    unresolved_critical_at_approval: number;
    exposed_secrets_at_approval: number;
    source_code_retained_pct: number;
    owners_defined_pct: number;
    evidence_retained_pct: number;
    total_secrets_discovered: number;
    total_vulnerabilities_detected: number;
    applications_rejected: number;
    applications_requiring_review: number;
  };
  status_breakdown: Record<string, number>;
  unread_notifications: number;
  recent_assessments: AssessmentSummary[];
}

const TOKEN_STORAGE_KEY = "codesecgates_access_token";

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setStoredToken(token: string): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
}

export function clearStoredToken(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(TOKEN_STORAGE_KEY);
}

function buildApiUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  return path.startsWith("/") ? path : `/${path}`;
}

function buildAuthHeaders(init?: RequestInit): Headers {
  const headers = new Headers(init?.headers || {});
  const token = getStoredToken();
  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  if (
    init?.body &&
    !(init.body instanceof FormData) &&
    !headers.has("Content-Type")
  ) {
    headers.set("Content-Type", "application/json");
  }
  return headers;
}

async function extractErrorDetail(res: Response): Promise<string> {
  const text = await res.text();
  if (!text) return `Request failed with HTTP ${res.status}`;
  try {
    const parsed = JSON.parse(text) as { detail?: unknown; message?: unknown };
    if (typeof parsed.detail === "string") return parsed.detail;
    if (typeof parsed.message === "string") return parsed.message;
  } catch {
    // Fall back to raw text
  }
  return text;
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(buildApiUrl(path), {
    ...init,
    headers: buildAuthHeaders(init),
  });
  if (!res.ok) {
    throw new ApiError(await extractErrorDetail(res), res.status);
  }
  if (res.status === 204) {
    return undefined as T;
  }
  return (await res.json()) as T;
}

export async function apiDownload(path: string): Promise<Blob> {
  const res = await fetch(buildApiUrl(path), {
    method: "GET",
    headers: buildAuthHeaders(),
  });
  if (!res.ok) {
    throw new ApiError(await extractErrorDetail(res), res.status);
  }
  return res.blob();
}

export async function streamScanRequest(
  path: string,
  init: RequestInit,
  handlers: {
    onLog?: (ev: ScanStreamLogEvent) => void;
    onResult?: (assessment: AssessmentDetail) => void;
    onError?: (detail: string) => void;
  }
): Promise<void> {
  const res = await fetch(buildApiUrl(path), {
    ...init,
    headers: buildAuthHeaders(init),
  });
  if (!res.ok) {
    const detail = await extractErrorDetail(res);
    handlers.onError?.(detail);
    throw new ApiError(detail, res.status);
  }
  if (!res.body) {
    throw new ApiError("Streaming response body is unavailable.", 500);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  const processLine = (line: string) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    const payload = JSON.parse(trimmed) as
      | (ScanStreamLogEvent & { type: "log" })
      | { type: "result"; assessment: AssessmentDetail }
      | { type: "error"; detail: string };

    if (payload.type === "log") {
      handlers.onLog?.(payload);
    } else if (payload.type === "result") {
      handlers.onResult?.(payload.assessment);
    } else if (payload.type === "error") {
      handlers.onError?.(payload.detail);
      throw new ApiError(payload.detail, 400);
    }
  };

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      processLine(line);
    }
  }
  if (buffer.trim()) {
    processLine(buffer);
  }
}

export async function deleteAssessment(
  assessmentCode: string
): Promise<{ message?: string }> {
  return apiFetch<{ message?: string }>(
    `/api/v1/assessments/${encodeURIComponent(assessmentCode)}`,
    { method: "DELETE" }
  );
}

export async function deleteApplication(
  sgatesAppId: string
): Promise<{ message?: string }> {
  return apiFetch<{ message?: string }>(
    `/api/v1/applications/${encodeURIComponent(sgatesAppId)}`,
    { method: "DELETE" }
  );
}

export async function purgeAllAssessments(): Promise<{ message?: string }> {
  return apiFetch<{ message?: string }>("/api/v1/assessments/purge-history", {
    method: "DELETE",
  });
}
