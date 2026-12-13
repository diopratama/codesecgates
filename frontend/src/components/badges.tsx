"use client";

import React from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  XCircle,
} from "lucide-react";

export function formatStatusLabel(status: string): string {
  switch (status) {
    case "PASS-WITH-MANUAL-CHECKS":
      return "Passed";
    case "REVIEW":
      return "Needs Review";
    case "REJECT":
      return "Blocked";
    case "SCAN-ERROR":
      return "Scan Error";
    default:
      return status;
  }
}

export function formatDecisionLabel(decision: string): string {
  switch (decision) {
    case "PENDING_REVIEW":
      return "Pending Review";
    case "PILOT_APPROVED":
      return "Pilot Approved";
    case "REMEDIATION_REQUESTED":
      return "Fixes Requested";
    case "RISK_ACCEPTED":
      return "Risk Accepted";
    case "REJECTED":
      return "Rejected";
    case "SCAN_ERROR_BLOCKED":
      return "Blocked (Scan Error)";
    default:
      return decision;
  }
}

export function renderStatusBadge(status: string) {
  switch (status) {
    case "PASS-WITH-MANUAL-CHECKS":
      return (
        <span
          title="Automated checks passed (PASS-WITH-MANUAL-CHECKS). Manual antivirus/sandbox sign-off may still apply."
          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-[var(--status-ok-tint)] text-emerald-300 px-2.5 py-0.5 font-mono font-semibold text-[11px] uppercase tracking-wider"
        >
          <CheckCircle2 className="h-3.5 w-3.5 text-[var(--status-ok)]" aria-hidden="true" />
          Passed
        </span>
      );
    case "REVIEW":
      return (
        <span
          title="Manual review required before release (REVIEW)."
          className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-[var(--status-warn-tint)] text-amber-300 px-2.5 py-0.5 font-mono font-semibold text-[11px] uppercase tracking-wider"
        >
          <AlertTriangle className="h-3.5 w-3.5 text-[var(--status-warn)]" aria-hidden="true" />
          Needs Review
        </span>
      );
    case "REJECT":
      return (
        <span
          title="Blocked due to critical risk (REJECT)."
          className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/35 bg-[var(--status-error-tint)] text-rose-300 px-2.5 py-0.5 font-mono font-semibold text-[11px] uppercase tracking-wider"
        >
          <XCircle className="h-3.5 w-3.5 text-[var(--status-error)]" aria-hidden="true" />
          Blocked
        </span>
      );
    case "SCAN-ERROR":
      return (
        <span
          title="Scan could not finish cleanly (SCAN-ERROR)."
          className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/35 bg-purple-500/15 text-purple-300 px-2.5 py-0.5 font-mono font-semibold text-[11px] uppercase tracking-wider"
        >
          <ShieldAlert className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
          Scan Error
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-2)] text-[var(--text-secondary)] px-2.5 py-0.5 font-mono font-semibold text-[11px] uppercase tracking-wider">
          {status}
        </span>
      );
  }
}

export function renderSeverityBadge(sev: string) {
  const map: Record<string, string> = {
    CRITICAL: "bg-rose-500/15 text-rose-300 border-rose-500/35",
    HIGH: "bg-orange-500/15 text-orange-300 border-orange-500/35",
    MEDIUM: "bg-amber-500/15 text-amber-300 border-amber-500/35",
    LOW: "bg-[var(--accent-tint)] text-[var(--accent-primary)] border-[var(--border-accent)]",
    NONE: "bg-[var(--status-ok-tint)] text-emerald-300 border-emerald-500/30",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 font-mono font-semibold text-[11px] uppercase tracking-wider ${
        map[sev] ||
        "bg-[var(--bg-surface-2)] text-[var(--text-secondary)] border-[var(--border-strong)]"
      }`}
    >
      {sev}
    </span>
  );
}
