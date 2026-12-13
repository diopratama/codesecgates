"use client";

import React from "react";
import { ShieldCheck, Trash2 } from "lucide-react";
import type { AuditEvent, SystemSettings, UserPersona } from "@/lib/api";

interface AdminGovernanceViewProps {
  systemSettings: SystemSettings;
  currentUser: UserPersona | null;
  auditLogsData: {
    chain_integrity_verified: boolean;
    total_records: number;
    records: AuditEvent[];
  } | null;
  onOpenPurgeModal: () => void;
}

export default function AdminGovernanceView({
  systemSettings,
  currentUser,
  auditLogsData,
  onOpenPurgeModal,
}: AdminGovernanceViewProps) {
  const scannerPills = [
    { name: "Trivy", version: systemSettings.trivy_version },
    { name: "Gitleaks", version: systemSettings.gitleaks_version },
    { name: "Semgrep", version: systemSettings.semgrep_version },
    { name: "OSV-Scanner", version: systemSettings.osv_version || "2.7.1" },
    { name: "GuardDog", version: systemSettings.guarddog_version || "3.2.0" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scanner Status */}
        <div className="os-card p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5">
            <div>
              <h3 className="text-base font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                Scanner Binary Status
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Installed CLI engines inside the backend container.
              </p>
            </div>
            <span
              className={`rounded-full border px-2.5 py-1 font-mono font-semibold text-[11px] uppercase ${
                systemSettings.security_intel_status === "HEALTHY"
                  ? "border-emerald-500/35 bg-[var(--status-ok-tint)] text-emerald-300"
                  : "border-rose-500/35 bg-[var(--status-error-tint)] text-rose-300"
              }`}
            >
              {systemSettings.security_intel_status}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
            {scannerPills.map((s) => (
              <div key={s.name} className="os-elevated p-3.5">
                <div className="eyebrow">{s.name}</div>
                <div className="font-mono font-semibold text-sm text-[var(--text-primary)] mt-1.5">
                  v{s.version}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ZIP Extraction Limits */}
        <div className="os-card p-6 space-y-4">
          <div className="border-b border-[var(--border-subtle)] pb-3.5">
            <h3 className="text-base font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              Archive Extraction Limits
            </h3>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Upload safety thresholds checked before scanning.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="os-elevated p-3.5">
              <span className="eyebrow block">Max ZIP Size</span>
              <span className="text-xl font-mono font-semibold tabular-nums text-[var(--text-primary)] mt-1.5 block">
                {systemSettings.max_zip_size_mb} MB
              </span>
            </div>
            <div className="os-elevated p-3.5">
              <span className="eyebrow block">Max Expanded Size</span>
              <span className="text-xl font-mono font-semibold tabular-nums text-[var(--text-primary)] mt-1.5 block">
                {systemSettings.max_expanded_size_mb} MB
              </span>
            </div>
            <div className="os-elevated p-3.5">
              <span className="eyebrow block">Max File Count</span>
              <span className="text-xl font-mono font-semibold tabular-nums text-[var(--text-primary)] mt-1.5 block">
                {systemSettings.max_file_count.toLocaleString()} files
              </span>
            </div>
            <div className="os-elevated p-3.5">
              <span className="eyebrow block">Scan Timeout</span>
              <span className="text-xl font-mono font-semibold tabular-nums text-[var(--text-primary)] mt-1.5 block">
                {systemSettings.max_scan_seconds}s
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Danger Zone */}
      {currentUser?.role === "ADMIN" && (
        <div className="rounded-[var(--radius-card)] border border-rose-500/35 bg-[var(--status-error-tint)] p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-semibold text-rose-200 flex items-center gap-2">
                <Trash2
                  className="h-4 w-4 text-[var(--status-error)]"
                  aria-hidden="true"
                />
                Purge All Scan History
              </h3>
              <p className="text-xs text-[var(--text-secondary)] max-w-xl mt-1 leading-relaxed">
                Deletes all assessment records, findings, dependencies, and Evidence Vault folders on disk, then writes an immutable purge record to the SHA-256 audit log.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenPurgeModal}
              className="os-btn os-btn-sm bg-rose-600 hover:bg-rose-500 border-rose-400/40 text-white"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              Purge Scan History
            </button>
          </div>
        </div>
      )}

      {/* Audit Log */}
      {auditLogsData && (
        <div className="os-card p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-[var(--border-subtle)]">
            <div>
              <h3 className="text-base font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                Audit Log (Database SHA-256 Chain)
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Each record hashes the previous entry in PostgreSQL.
              </p>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono font-semibold text-[11px] uppercase border ${
                auditLogsData.chain_integrity_verified
                  ? "bg-[var(--status-ok-tint)] text-emerald-300 border-emerald-500/35"
                  : "bg-[var(--status-error-tint)] text-rose-300 border-rose-500/35"
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Chain:{" "}
              {auditLogsData.chain_integrity_verified ? "VERIFIED" : "TAMPERED"}
            </span>
          </div>

          <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
            {auditLogsData.records.map((r) => (
              <div
                key={r.id}
                className="os-elevated p-3.5 text-xs font-mono flex flex-col gap-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[var(--status-ok)]">
                      #{r.id} {r.event_type}
                    </span>
                    {r.assessment_code && (
                      <span className="rounded-[var(--radius-code-btn)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] text-[var(--accent-primary)]">
                        {r.assessment_code}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-[var(--text-muted)]">
                    {r.actor_email} [{r.actor_role}]
                  </span>
                </div>
                <p className="font-sans text-[var(--text-primary)] text-xs leading-relaxed">
                  {r.summary}
                </p>
                <div className="flex flex-wrap items-center justify-between text-[11px] text-[var(--text-muted)] pt-1">
                  <span>
                    {r.previous_state || "N/A"} → {r.new_state || "N/A"}
                  </span>
                  <span className="truncate max-w-full">
                    {r.immutable_signature}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
