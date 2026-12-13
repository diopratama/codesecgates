"use client";

import React, { useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  FileText,
  FolderTree,
  HelpCircle,
  Package,
  RefreshCw,
  Search,
  ShieldAlert,
  Terminal,
  Ticket,
  Trash2,
  UserCheck,
  XCircle,
} from "lucide-react";
import type {
  AssessmentDetail,
  AssessmentSummary,
  FindingItem,
  UserPersona,
} from "@/lib/api";
import {
  formatDecisionLabel,
  formatStatusLabel,
  renderSeverityBadge,
  renderStatusBadge,
} from "@/components/badges";

function summarizeScannerFindings(findings: FindingItem[], scannerName: string) {
  const counts = { critical: 0, high: 0, medium: 0, low: 0 };
  for (const f of findings) {
    if (f.scanner !== scannerName) continue;
    const sev = (f.severity || "").toUpperCase();
    if (sev === "CRITICAL") counts.critical += 1;
    else if (sev === "HIGH") counts.high += 1;
    else if (sev === "MEDIUM") counts.medium += 1;
    else if (sev === "LOW") counts.low += 1;
  }
  return counts;
}

export type StudioSubTab = "summary" | "findings" | "dependencies" | "compliance";

interface AssessmentDetailViewProps {
  selectedAssessment: AssessmentDetail | null;
  assessmentsList: AssessmentSummary[];
  currentUser: UserPersona | null;
  studioSubTab: StudioSubTab;
  setStudioSubTab: (tab: StudioSubTab) => void;
  onSelectAssessment: (code: string) => void;
  onStartNewScan: () => void;
  onEvidenceDownload: (path: string, filename: string) => void;
  onReevaluate: () => void;
  onDeleteAssessment: (code: string) => void;
  deletingCode: string | null;
  onUpdateFindingStatus: (findingId: number, status: string) => void;
  onUpdateDependencyStatus: (depId: number, reviewerStatus: string) => void;
  decisionNotes: string;
  setDecisionNotes: (val: string) => void;
  onRecordDecision: (decision: string) => void;
}

export default function AssessmentDetailView({
  selectedAssessment,
  assessmentsList,
  currentUser,
  studioSubTab,
  setStudioSubTab,
  onSelectAssessment,
  onStartNewScan,
  onEvidenceDownload,
  onReevaluate,
  onDeleteAssessment,
  deletingCode,
  onUpdateFindingStatus,
  onUpdateDependencyStatus,
  decisionNotes,
  setDecisionNotes,
  onRecordDecision,
}: AssessmentDetailViewProps) {
  const [scannerFilter, setScannerFilter] = useState("ALL");
  const [severityFilter, setSeverityFilter] = useState("ALL");
  const [showAllVaultFiles, setShowAllVaultFiles] = useState(false);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [findingSearch, setFindingSearch] = useState("");
  const [copiedHash, setCopiedHash] = useState(false);

  if (!selectedAssessment) {
    return (
      <div className="os-card p-12 text-center max-w-xl mx-auto space-y-4">
        <div className="w-12 h-12 rounded-[var(--radius-media)] bg-[var(--bg-surface-2)] border border-[var(--border-strong)] flex items-center justify-center mx-auto text-[var(--accent-primary)]">
          <Terminal className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          No Assessment Selected
        </h3>
        <p className="text-sm text-[var(--text-muted)] leading-relaxed">
          Pick a past assessment below or run a new code scan.
        </p>
        {assessmentsList.length > 0 ? (
          <div className="pt-2 flex flex-col items-center gap-2">
            <label htmlFor="empty-assessment-select" className="sr-only">
              Select assessment
            </label>
            <select
              id="empty-assessment-select"
              onChange={(e) => {
                if (e.target.value) onSelectAssessment(e.target.value);
              }}
              className="os-input max-w-md px-3 py-2 text-xs font-mono font-medium text-[var(--accent-primary)]"
              defaultValue=""
            >
              <option value="" disabled>
                Select assessment...
              </option>
              {assessmentsList.map((a) => (
                <option key={a.assessment_code} value={a.assessment_code}>
                  {a.assessment_code}: {a.application_name} (v{a.version}) [
                  {formatStatusLabel(a.technical_status)}]
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div className="pt-2">
            <button
              type="button"
              onClick={onStartNewScan}
              className="os-btn os-btn-primary os-btn-sm"
            >
              Start New Scan
            </button>
          </div>
        )}
      </div>
    );
  }

  const filteredFindings = selectedAssessment.findings.filter((f) => {
    if (scannerFilter !== "ALL" && f.scanner !== scannerFilter) return false;
    if (severityFilter !== "ALL" && f.severity !== severityFilter) return false;
    if (statusFilter !== "ALL" && f.status !== statusFilter) return false;
    if (findingSearch.trim()) {
      const q = findingSearch.toLowerCase();
      return (
        f.title.toLowerCase().includes(q) ||
        f.file_path.toLowerCase().includes(q) ||
        f.package_name.toLowerCase().includes(q) ||
        f.vulnerability_id.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const hasAnyItsmTicket = filteredFindings.some((f) => Boolean(f.itsm_ticket_id));
  const canReview = currentUser?.role !== "CITIZEN_DEVELOPER";

  function handleCopySha() {
    if (!selectedAssessment?.sha256_hash) return;
    navigator.clipboard?.writeText(selectedAssessment.sha256_hash);
    setCopiedHash(true);
    window.setTimeout(() => setCopiedHash(false), 1800);
  }

  function resetFindingFilters() {
    setScannerFilter("ALL");
    setSeverityFilter("ALL");
    setStatusFilter("ALL");
    setFindingSearch("");
  }

  return (
    <div className="space-y-6">
      {/* Assessment Header & 4-Tab Bar */}
      <div className="os-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="active-assessment-select" className="sr-only">
              Switch assessment
            </label>
            <select
              id="active-assessment-select"
              value={selectedAssessment.assessment_code}
              onChange={(e) => onSelectAssessment(e.target.value)}
              className="os-input w-auto max-w-xs px-3 py-2 text-xs font-mono font-semibold text-[var(--accent-primary)]"
            >
              {assessmentsList.map((a) => (
                <option key={a.assessment_code} value={a.assessment_code}>
                  {a.assessment_code}: {a.application_name} (v{a.version}) [
                  {formatStatusLabel(a.technical_status)}]
                </option>
              ))}
            </select>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  {selectedAssessment.application?.name}
                </h1>
                <span className="rounded-[var(--radius-code-btn)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 text-xs font-mono text-[var(--text-secondary)]">
                  v{selectedAssessment.version}
                </span>
                {renderStatusBadge(selectedAssessment.technical_status)}
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)] mt-1 font-mono">
                <span>
                  {selectedAssessment.file_count} files ·{" "}
                  {selectedAssessment.zip_filename} · SHA-256:{" "}
                  {selectedAssessment.sha256_hash.slice(0, 12)}...
                </span>
                <button
                  type="button"
                  onClick={handleCopySha}
                  className="inline-flex items-center gap-1 rounded-[var(--radius-code-btn)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition"
                  aria-label="Copy full SHA-256 hash"
                >
                  {copiedHash ? (
                    <>
                      <Check
                        className="h-3 w-3 text-[var(--status-ok)]"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onEvidenceDownload(
                  `/api/v1/evidence/${selectedAssessment.assessment_code}/download?${new URLSearchParams({ path: "Reports/scan-summary.html" })}`,
                  `${selectedAssessment.assessment_code}-scan-summary.html`
                )
              }
              className="os-btn os-btn-secondary os-btn-sm"
            >
              <ExternalLink
                className="h-3.5 w-3.5 text-[var(--status-ok)]"
                aria-hidden="true"
              />
              HTML Report
            </button>
            <button
              type="button"
              onClick={() =>
                onEvidenceDownload(
                  `/api/v1/evidence/${selectedAssessment.assessment_code}/bundle.zip`,
                  `${selectedAssessment.assessment_code}-Evidence-Vault.zip`
                )
              }
              className="os-btn os-btn-secondary os-btn-sm"
            >
              <Download
                className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              Vault (.zip)
            </button>
            <button
              type="button"
              onClick={onReevaluate}
              className="os-btn os-btn-secondary os-btn-sm"
              title="Recompute risk status from stored findings"
            >
              <RefreshCw
                className="h-3.5 w-3.5 text-[var(--status-warn)]"
                aria-hidden="true"
              />
              Re-evaluate
            </button>

            {currentUser?.role === "ADMIN" && (
              <button
                type="button"
                onClick={() =>
                  onDeleteAssessment(selectedAssessment.assessment_code)
                }
                disabled={deletingCode === selectedAssessment.assessment_code}
                className="os-btn os-btn-danger os-btn-sm"
                title="Delete this assessment and its Evidence Vault folder"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                {deletingCode === selectedAssessment.assessment_code
                  ? "Deleting..."
                  : "Delete"}
              </button>
            )}
          </div>
        </div>

        {/* 4 Sub-Tabs */}
        <div
          role="tablist"
          aria-label="Assessment sections"
          className="flex items-center gap-2 pt-4 overflow-x-auto"
        >
          {[
            { id: "summary", label: "Summary", icon: Terminal },
            {
              id: "findings",
              label: `Findings (${selectedAssessment.findings.length})`,
              icon: ShieldAlert,
            },
            {
              id: "dependencies",
              label: `Dependencies (${selectedAssessment.dependencies.length})`,
              icon: Package,
            },
            {
              id: "compliance",
              label: "Evidence & Checks",
              icon: FolderTree,
            },
          ].map((st) => {
            const Icon = st.icon;
            const active = studioSubTab === st.id;
            return (
              <button
                type="button"
                role="tab"
                aria-selected={active}
                key={st.id}
                onClick={() => setStudioSubTab(st.id as StudioSubTab)}
                className={`os-btn os-btn-sm whitespace-nowrap ${
                  active
                    ? "bg-[var(--cta-bg)] text-[var(--cta-text)]"
                    : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {st.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: SUMMARY */}
      {studioSubTab === "summary" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-5">
            {!selectedAssessment.zip_valid && (
              <div
                role="alert"
                className="rounded-[var(--radius-card)] bg-[var(--status-error-tint)] border border-rose-500/35 p-5"
              >
                <h3 className="font-semibold text-sm text-rose-200 flex items-center gap-2">
                  <XCircle
                    className="h-4 w-4 text-[var(--status-error)]"
                    aria-hidden="true"
                  />
                  Archive Blocked by ZIP Security Gate
                </h3>
                <ul className="mt-2 list-disc list-inside text-xs text-rose-200 space-y-1 font-mono">
                  {selectedAssessment.zip_validation_errors.map((err, i) => (
                    <li key={i}>{err}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Decision Summary & Next Steps */}
            <div className="os-card p-6 space-y-4">
              <div className="flex items-center gap-2">
                <HelpCircle
                  className="h-4 w-4 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  Decision Summary &amp; Next Steps
                </h3>
              </div>

              {selectedAssessment.technical_status === "REJECT" && (
                <div className="rounded-[var(--radius-media)] border border-rose-500/35 bg-[var(--status-error-tint)] p-4 space-y-1.5 text-xs">
                  <div className="font-semibold text-sm text-rose-200">
                    Blocked: Critical security risks found
                  </div>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    Rotate exposed secrets, upgrade or remove vulnerable or malicious packages, fix unsafe execution calls, and scan again.
                  </p>
                </div>
              )}
              {selectedAssessment.technical_status === "REVIEW" && (
                <div className="rounded-[var(--radius-media)] border border-amber-500/35 bg-[var(--status-warn-tint)] p-4 space-y-1.5 text-xs">
                  <div className="font-semibold text-sm text-amber-200">
                    Review Required before Release
                  </div>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    Inspect flagged findings or abandoned packages before approving deployment.
                  </p>
                </div>
              )}
              {selectedAssessment.technical_status ===
                "PASS-WITH-MANUAL-CHECKS" && (
                <div className="rounded-[var(--radius-media)] border border-emerald-500/35 bg-[var(--status-ok-tint)] p-4 space-y-1.5 text-xs">
                  <div className="font-semibold text-sm text-emerald-200">
                    Passed Automated Security Checks
                  </div>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    Zero critical CVEs, zero exposed secrets, and zero high-risk SAST findings detected. Ready for reviewer sign-off.
                  </p>
                </div>
              )}
              {selectedAssessment.technical_status === "SCAN-ERROR" && (
                <div className="os-elevated p-4 space-y-1.5 text-xs">
                  <div className="font-semibold text-sm text-[var(--text-primary)]">
                    Scan Interrupted
                  </div>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    The scan did not complete cleanly. Check the archive, repository URL, or scanner status and run the scan again.
                  </p>
                </div>
              )}

              {selectedAssessment.status_reasons.length > 0 && (
                <ul className="space-y-1 text-xs font-mono text-[var(--text-secondary)] list-disc list-inside">
                  {selectedAssessment.status_reasons.map((r, idx) => (
                    <li key={idx}>{r}</li>
                  ))}
                </ul>
              )}
            </div>

            {/* Scanner Breakdown (All 6 Scanners) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(() => {
                const isExternal =
                  selectedAssessment.scanner_versions?.mode === "external";
                const sv = selectedAssessment.scanner_versions || {};
                const osvCounts = summarizeScannerFindings(
                  selectedAssessment.findings,
                  "OSV-Scanner"
                );
                const guarddogCounts = summarizeScannerFindings(
                  selectedAssessment.findings,
                  "GuardDog"
                );
                const registryCounts = summarizeScannerFindings(
                  selectedAssessment.findings,
                  "RegistryMetadata"
                );

                const renderSeverityGridCard = (opts: {
                  key: string;
                  title: string;
                  titleClass: string;
                  badge: string;
                  counts: {
                    critical?: number;
                    high?: number;
                    medium?: number;
                    low?: number;
                  };
                }) => (
                  <div key={opts.key} className="os-card p-5">
                    <div className="flex items-center justify-between mb-3">
                      <span className={`eyebrow ${opts.titleClass}`}>
                        {opts.title}
                      </span>
                      <span className="text-[11px] font-mono text-[var(--text-muted)]">
                        {opts.badge}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs font-mono tabular-nums">
                      <div className="text-[var(--text-secondary)]">
                        Crit:{" "}
                        <strong className="text-rose-300">
                          {opts.counts.critical || 0}
                        </strong>
                      </div>
                      <div className="text-[var(--text-secondary)]">
                        High:{" "}
                        <strong className="text-orange-300">
                          {opts.counts.high || 0}
                        </strong>
                      </div>
                      <div className="text-[var(--text-secondary)]">
                        Med:{" "}
                        <strong className="text-amber-200">
                          {opts.counts.medium || 0}
                        </strong>
                      </div>
                      <div className="text-[var(--text-secondary)]">
                        Low:{" "}
                        <strong className="text-[var(--accent-primary)]">
                          {opts.counts.low || 0}
                        </strong>
                      </div>
                    </div>
                  </div>
                );

                return (
                  <>
                    {renderSeverityGridCard({
                      key: "trivy",
                      title: isExternal
                        ? `Trivy (v${sv.trivy || sv.trivy_version || "0.76.2"})`
                        : "Dependency SCA",
                      titleClass: "text-[var(--accent-primary)]",
                      badge: "SCA",
                      counts: selectedAssessment.trivy_summary,
                    })}

                    <div className="os-card p-5">
                      <div className="flex items-center justify-between mb-3">
                        <span className="eyebrow text-rose-300">
                          {isExternal
                            ? `Gitleaks (v${sv.gitleaks || sv.gitleaks_version || "8.30.1"})`
                            : "Secrets"}
                        </span>
                        <span className="text-[11px] font-mono text-[var(--status-ok)]">
                          Masked
                        </span>
                      </div>
                      <div className="text-xs font-mono tabular-nums text-[var(--text-secondary)]">
                        Detected:{" "}
                        <strong
                          className={
                            (selectedAssessment.gitleaks_summary
                              .secrets_detected || 0) > 0
                              ? "text-rose-300"
                              : "text-emerald-300"
                          }
                        >
                          {selectedAssessment.gitleaks_summary
                            .secrets_detected || 0}
                        </strong>
                      </div>
                      <p className="text-xs text-[var(--text-muted)] mt-2">
                        Secret values are masked before storage.
                      </p>
                    </div>

                    {renderSeverityGridCard({
                      key: "semgrep",
                      title: isExternal
                        ? `Semgrep (v${sv.semgrep || sv.semgrep_version || "1.95.0"})`
                        : "SAST",
                      titleClass: "text-amber-300",
                      badge: "Code",
                      counts: selectedAssessment.semgrep_summary,
                    })}

                    {renderSeverityGridCard({
                      key: "osv-scanner",
                      title: isExternal
                        ? `OSV-Scanner (v${sv.osv || sv.osv_version || "2.7.1"})`
                        : "OSV Malware",
                      titleClass: "text-purple-300",
                      badge: "MAL-*",
                      counts: osvCounts,
                    })}

                    {renderSeverityGridCard({
                      key: "guarddog",
                      title: isExternal
                        ? `GuardDog (v${sv.guarddog || sv.guarddog_version || "3.2.0"})`
                        : "Supply-Chain",
                      titleClass: "text-orange-300",
                      badge: "Packages",
                      counts: guarddogCounts,
                    })}

                    {renderSeverityGridCard({
                      key: "registry-intel",
                      title: "Registry Intel",
                      titleClass: "text-[var(--status-ok)]",
                      badge: "Metadata",
                      counts: registryCounts,
                    })}
                  </>
                );
              })()}
            </div>

            {/* Application Metadata */}
            <div className="os-card p-6">
              <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4">
                Application Details
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="eyebrow block">App ID</span>
                  <span className="font-mono font-semibold text-[var(--text-primary)] mt-1 block">
                    {selectedAssessment.application?.sgates_app_id}
                  </span>
                </div>
                <div>
                  <span className="eyebrow block">Business Owner</span>
                  <span className="font-medium text-[var(--text-primary)] mt-1 block">
                    {selectedAssessment.application?.business_owner || "-"}
                  </span>
                </div>
                <div>
                  <span className="eyebrow block">Technical Owner</span>
                  <span className="font-medium text-[var(--text-primary)] mt-1 block">
                    {selectedAssessment.application?.technical_owner || "-"}
                  </span>
                </div>
                <div>
                  <span className="eyebrow block">AI Tool</span>
                  <span className="font-medium text-[var(--accent-primary)] mt-1 block">
                    {selectedAssessment.application?.ai_tool}
                  </span>
                </div>
                <div>
                  <span className="eyebrow block">Data Class</span>
                  <span className="font-medium text-[var(--text-primary)] mt-1 block">
                    {selectedAssessment.application?.data_classification}
                  </span>
                </div>
                <div>
                  <span className="eyebrow block">Admin Privileges</span>
                  <span className="font-medium text-[var(--text-primary)] mt-1 block">
                    {selectedAssessment.application?.requires_admin_privileges
                      ? "Yes"
                      : "No"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Reviewer Sign-Off */}
          <div className="os-card p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <div className="border-b border-[var(--border-subtle)] pb-3.5">
                <h3 className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2">
                  <UserCheck
                    className="h-4 w-4 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  Reviewer Sign-Off
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mt-1">
                  Current Status:{" "}
                  <strong className="text-[var(--status-ok)] font-mono">
                    {formatDecisionLabel(selectedAssessment.final_decision)}
                  </strong>
                </p>
              </div>

              {canReview ? (
                <>
                  <div>
                    <label
                      htmlFor="reviewer-decision-notes"
                      className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                    >
                      Decision Notes
                    </label>
                    <textarea
                      id="reviewer-decision-notes"
                      rows={3}
                      value={decisionNotes}
                      onChange={(e) => setDecisionNotes(e.target.value)}
                      placeholder="Add review notes, conditions, or fix instructions..."
                      className="os-input px-3 py-2 text-xs"
                    />
                  </div>

                  <div className="space-y-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onRecordDecision("PILOT_APPROVED")}
                      className="os-btn os-btn-primary os-btn-sm w-full"
                    >
                      Approve Pilot
                    </button>
                    <button
                      type="button"
                      onClick={() => onRecordDecision("REMEDIATION_REQUESTED")}
                      className="os-btn os-btn-sm w-full bg-[var(--status-warn-tint)] hover:bg-amber-500/20 border-amber-500/35 text-amber-200"
                    >
                      Request Remediation
                    </button>
                    <button
                      type="button"
                      onClick={() => onRecordDecision("RISK_ACCEPTED")}
                      className="os-btn os-btn-sm w-full bg-[var(--accent-tint)] hover:bg-emerald-500/20 border-[var(--border-accent)] text-[var(--accent-primary)]"
                    >
                      Accept Risk (Security Reviewer)
                    </button>
                    <button
                      type="button"
                      onClick={() => onRecordDecision("REJECTED")}
                      className="os-btn os-btn-danger os-btn-sm w-full"
                    >
                      Reject Application
                    </button>
                  </div>
                </>
              ) : (
                <div className="os-elevated p-4 text-xs text-[var(--text-secondary)] leading-relaxed">
                  Awaiting Security or IT Reviewer sign-off. You can view findings, inspect packages, and download Evidence Vault reports.
                </div>
              )}
            </div>

            {selectedAssessment.decision_by && (
              <div className="border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-muted)]">
                Last decision by{" "}
                <strong className="text-[var(--text-primary)]">
                  {selectedAssessment.decision_by}
                </strong>{" "}
                ({selectedAssessment.decision_role})
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: FINDINGS */}
      {studioSubTab === "findings" && (
        <div className="os-card p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
            <div>
              <h3 className="text-base font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                Findings
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Filter findings by scanner, severity, or status. Secret values are masked as{" "}
                <code className="font-mono text-[var(--text-code)]">
                  ********************
                </code>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search
                  className="h-3.5 w-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="findings-search"
                  type="text"
                  aria-label="Search findings"
                  placeholder="Search file, package, CVE..."
                  value={findingSearch}
                  onChange={(e) => setFindingSearch(e.target.value)}
                  className="os-input w-48 pl-8 pr-3 py-1.5 text-xs"
                />
              </div>
              <select
                aria-label="Filter by scanner"
                value={scannerFilter}
                onChange={(e) => setScannerFilter(e.target.value)}
                className="os-input w-auto px-2.5 py-1.5 text-xs"
              >
                <option value="ALL">All Scanners</option>
                <option value="Trivy">Trivy (SCA &amp; Config)</option>
                <option value="OSV-Scanner">OSV-Scanner (MAL-*)</option>
                <option value="GuardDog">GuardDog</option>
                <option value="RegistryMetadata">Registry Metadata</option>
                <option value="Gitleaks">Gitleaks</option>
                <option value="Semgrep">Semgrep</option>
                <option value="Legacy heuristic">Legacy rules</option>
              </select>
              <select
                aria-label="Filter by severity"
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value)}
                className="os-input w-auto px-2.5 py-1.5 text-xs"
              >
                <option value="ALL">All Severities</option>
                <option value="CRITICAL">CRITICAL</option>
                <option value="HIGH">HIGH</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="LOW">LOW</option>
              </select>
              <select
                aria-label="Filter by finding status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="os-input w-auto px-2.5 py-1.5 text-xs"
              >
                <option value="ALL">All Statuses</option>
                <option value="Open">Open</option>
                <option value="Accepted">Accepted</option>
                <option value="False Positive">False Positive</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
          </div>

          {filteredFindings.length === 0 ? (
            <div className="py-10 text-center space-y-3">
              <p className="text-sm text-[var(--text-secondary)]">
                {selectedAssessment.findings.length === 0
                  ? "Zero security findings reported in this scan."
                  : "No findings match the current filters."}
              </p>
              {selectedAssessment.findings.length > 0 && (
                <button
                  type="button"
                  onClick={resetFindingFilters}
                  className="os-btn os-btn-secondary os-btn-sm"
                >
                  Reset filters
                </button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] eyebrow">
                    <th className="py-3 px-3">ID / Scanner</th>
                    <th className="py-3 px-3">Severity</th>
                    <th className="py-3 px-3">Location</th>
                    <th className="py-3 px-3">Issue &amp; Fix</th>
                    <th className="py-3 px-3">Status</th>
                    {hasAnyItsmTicket && (
                      <th className="py-3 px-3 text-right">Ticket</th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {filteredFindings.map((f) => (
                    <tr
                      key={f.id}
                      className="hover:bg-[var(--bg-surface-hover)] align-top transition"
                    >
                      <td className="py-3.5 px-3 whitespace-nowrap font-mono">
                        <div className="font-semibold text-[var(--text-primary)]">
                          {f.finding_code}
                        </div>
                        <span className="text-[11px] text-[var(--accent-primary)]">
                          {f.scanner} ({f.finding_type})
                        </span>
                      </td>
                      <td className="py-3.5 px-3 whitespace-nowrap">
                        {renderSeverityBadge(f.severity)}
                      </td>
                      <td className="py-3.5 px-3 text-xs font-mono">
                        <div className="text-[var(--accent-primary)]">
                          {f.file_path}:{f.line_number}
                        </div>
                        {f.package_name && f.package_name !== "-" && (
                          <div className="text-[var(--text-secondary)] mt-0.5">
                            {f.package_name} ({f.installed_version} →{" "}
                            {f.fixed_version})
                          </div>
                        )}
                        {f.finding_type === "secret" && (
                          <div className="mt-1 inline-flex rounded-[var(--radius-code-btn)] bg-[var(--status-error-tint)] border border-rose-500/30 px-2 py-0.5 text-[11px] text-rose-200">
                            {f.redacted_value}
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 px-3 max-w-md">
                        <div className="font-semibold text-[var(--text-primary)]">
                          {f.title}
                        </div>
                        <p className="text-[var(--text-secondary)] text-xs mt-0.5 leading-relaxed">
                          {f.description}
                        </p>
                        <p className="text-[var(--status-ok)] text-xs mt-1">
                          Fix: {f.recommendation}
                        </p>
                      </td>
                      <td className="py-3.5 px-3 whitespace-nowrap">
                        <select
                          aria-label={`Status for finding ${f.finding_code}`}
                          value={f.status}
                          onChange={(e) =>
                            onUpdateFindingStatus(f.id, e.target.value)
                          }
                          disabled={!canReview}
                          className="os-input w-auto px-2.5 py-1.5 text-xs font-medium disabled:opacity-60"
                        >
                          <option value="Open">Open</option>
                          <option value="Accepted">Accepted</option>
                          <option value="False Positive">False Positive</option>
                          <option value="Resolved">Resolved</option>
                        </select>
                      </td>
                      {hasAnyItsmTicket && (
                        <td className="py-3.5 px-3 text-right whitespace-nowrap">
                          {f.itsm_ticket_id ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-tint)] border border-[var(--border-accent)] px-2.5 py-1 text-[11px] font-mono text-[var(--accent-primary)]">
                              <Ticket className="h-3 w-3" aria-hidden="true" />
                              {f.itsm_ticket_id}
                            </span>
                          ) : (
                            <span className="text-[var(--text-muted)]">-</span>
                          )}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: DEPENDENCIES */}
      {studioSubTab === "dependencies" && (
        <div className="os-card p-6 space-y-5">
          <div className="border-b border-[var(--border-subtle)] pb-4">
            <h3 className="text-base font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              Dependencies &amp; Supply Chain
            </h3>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Shows known CVEs, registry maintenance status, and malicious or typosquatted package alerts.
            </p>
          </div>

          {selectedAssessment.dependencies.length === 0 ? (
            <div className="py-10 text-center text-sm text-[var(--text-muted)]">
              No dependency manifests detected in this scan.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] eyebrow">
                    <th className="py-3 px-3">Package</th>
                    <th className="py-3 px-3">Ecosystem</th>
                    <th className="py-3 px-3">CVE</th>
                    <th className="py-3 px-3">Supply-Chain Risk</th>
                    <th className="py-3 px-3">Maintainer &amp; Release</th>
                    <th className="py-3 px-3">Review Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {selectedAssessment.dependencies.map((d) => (
                    <tr
                      key={d.id}
                      className="hover:bg-[var(--bg-surface-hover)] transition"
                    >
                      <td className="py-3.5 px-3 font-mono">
                        <div className="font-semibold text-[var(--text-primary)]">
                          {d.package_name}@{d.version}
                        </div>
                        {d.alternative_package !== "-" && (
                          <div className="text-[11px] text-[var(--status-ok)] mt-0.5">
                            Alt: {d.alternative_package}
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 px-3 uppercase font-mono text-xs text-[var(--text-secondary)]">
                        {d.ecosystem}
                      </td>
                      <td className="py-3.5 px-3 font-mono">
                        <div className="flex items-center gap-2">
                          {renderSeverityBadge(d.severity)}
                          <span className="text-xs text-[var(--text-primary)]">
                            {d.vulnerability_id}
                          </span>
                        </div>
                        {d.fixed_version !== "-" && (
                          <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                            Fixed in: {d.fixed_version}
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 px-3">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 font-mono font-semibold text-[11px] uppercase border ${
                            d.malicious_risk.includes("Malicious") ||
                            d.malicious_risk.includes("Typosquatting")
                              ? "bg-[var(--status-error-tint)] text-rose-300 border-rose-500/35"
                              : d.malicious_risk.includes("Vulnerable")
                                ? "bg-[var(--status-warn-tint)] text-amber-300 border-amber-500/35"
                                : "bg-[var(--status-ok-tint)] text-emerald-300 border-emerald-500/35"
                          }`}
                        >
                          {d.malicious_risk}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-xs">
                        <div className="text-[var(--text-primary)] font-medium">
                          {d.maintainer_status}
                        </div>
                        <div className="text-[var(--text-muted)] font-mono text-[11px] mt-0.5">
                          {d.last_release_date} · {d.publisher_identity}
                        </div>
                      </td>
                      <td className="py-3.5 px-3">
                        <select
                          aria-label={`Review status for ${d.package_name}`}
                          value={d.reviewer_status}
                          onChange={(e) =>
                            onUpdateDependencyStatus(d.id, e.target.value)
                          }
                          disabled={!canReview}
                          className="os-input w-auto px-2.5 py-1.5 text-xs font-medium disabled:opacity-60"
                        >
                          <option value="SUPPORTED">SUPPORTED</option>
                          <option value="MAINTENANCE REVIEW">
                            MAINTENANCE REVIEW
                          </option>
                          <option value="ABANDONED">ABANDONED</option>
                          <option value="UNKNOWN">UNKNOWN</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: EVIDENCE & CHECKS */}
      {studioSubTab === "compliance" && (
        <div className="space-y-6">
          {/* Evidence Vault Files */}
          {(() => {
            const primaryPaths = new Set([
              "Reports/scan-summary.html",
              "Inventory/file-inventory.csv",
            ]);
            const primaryLabels: Record<
              string,
              { title: string; subtitle: string }
            > = {
              "Reports/scan-summary.html": {
                title: "Executive Summary (HTML)",
                subtitle: "Human-readable scan report",
              },
              "Inventory/file-inventory.csv": {
                title: "File Inventory (CSV)",
                subtitle: "Scanned files & SHA-256 hashes",
              },
            };
            const primaryArtifacts = selectedAssessment.vault_artifacts.filter(
              (a) => primaryPaths.has(a.relative_path)
            );
            const rawArtifacts = selectedAssessment.vault_artifacts.filter(
              (a) => !primaryPaths.has(a.relative_path)
            );

            const renderArtifactCard = (
              art: (typeof selectedAssessment.vault_artifacts)[number],
              isPrimary: boolean
            ) => {
              const meta = primaryLabels[art.relative_path];
              return (
                <div
                  key={art.relative_path}
                  className={`rounded-[var(--radius-media)] border p-3.5 flex items-center justify-between gap-3 ${
                    isPrimary
                      ? "bg-[var(--bg-elevated)] border-[var(--border-accent)]"
                      : "bg-[var(--bg-elevated)] border-[var(--border-subtle)]"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="eyebrow text-[var(--accent-primary)]">
                      {meta ? meta.title : `${art.folder}/`}
                    </div>
                    <div className="text-xs font-mono font-semibold text-[var(--text-primary)] truncate mt-1">
                      {art.filename}
                    </div>
                    <div className="text-[11px] font-mono text-[var(--text-muted)] mt-0.5 tabular-nums">
                      {meta ? `${meta.subtitle} • ` : ""}
                      {(art.size_bytes / 1024).toFixed(2)} KB
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onEvidenceDownload(
                        `/api/v1/evidence/${selectedAssessment.assessment_code}/download?${new URLSearchParams({ path: art.relative_path })}`,
                        `${selectedAssessment.assessment_code}-${art.filename}`
                      )
                    }
                    className="os-btn os-btn-secondary os-btn-sm shrink-0"
                  >
                    <Download
                      className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    Download
                  </button>
                </div>
              );
            };

            return (
              <div className="os-card p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-3.5 border-b border-[var(--border-subtle)]">
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2">
                      <FolderTree
                        className="h-4 w-4 text-[var(--accent-primary)]"
                        aria-hidden="true"
                      />
                      Reports &amp; Evidence Vault
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5">
                      Download the executive summary report or the full archive (
                      {selectedAssessment.vault_artifacts.length} audit files inside).
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onEvidenceDownload(
                        `/api/v1/evidence/${selectedAssessment.assessment_code}/bundle.zip`,
                        `${selectedAssessment.assessment_code}-Evidence-Vault.zip`
                      )
                    }
                    className="os-btn os-btn-primary os-btn-sm"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download Full Vault (.zip)
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {primaryArtifacts.map((art) =>
                    renderArtifactCard(art, true)
                  )}
                </div>

                {rawArtifacts.length > 0 && (
                  <div className="pt-1">
                    <button
                      type="button"
                      aria-expanded={showAllVaultFiles}
                      onClick={() => setShowAllVaultFiles((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] py-1.5 transition"
                    >
                      {showAllVaultFiles ? (
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      )}
                      {showAllVaultFiles
                        ? `Hide Raw Scanner & Audit Files (${rawArtifacts.length})`
                        : `Show Raw Scanner & Audit Files (${rawArtifacts.length})`}
                    </button>

                    {showAllVaultFiles && (
                      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {rawArtifacts.map((art) =>
                          renderArtifactCard(art, false)
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })()}

          {/* Assessment Audit History */}
          <div className="os-card p-6 space-y-4">
            <h3 className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2">
              <FileText
                className="h-4 w-4 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              Assessment Audit History (
              {selectedAssessment.audit_history.length})
            </h3>
            <div className="space-y-2.5">
              {selectedAssessment.audit_history.map((ev) => (
                <div
                  key={ev.id}
                  className="os-elevated p-3.5 text-xs font-mono"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-[var(--status-ok)]">
                      {ev.event_type}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">
                      {ev.actor_email} ({ev.actor_role})
                    </span>
                  </div>
                  <p className="font-sans text-[var(--text-primary)] mt-1">
                    {ev.summary}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between text-[11px] text-[var(--text-muted)]">
                    <span>
                      {ev.previous_state || "-"} → {ev.new_state || "-"}
                    </span>
                    <span>
                      SHA-256: {ev.immutable_signature.slice(0, 20)}...
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
