"use client";

import React from "react";
import {
  PixelAlertIcon,
  PixelBlockIcon,
  PixelCheckIcon,
  PixelErrorIcon,
} from "@/components/PixelIcons";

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
          className="inline-flex items-center gap-1.5 rounded-none border-2 border-emerald-600 bg-emerald-50 text-emerald-900 dark:border-emerald-500/70 dark:bg-emerald-950/70 dark:text-emerald-200 px-2.5 py-0.5 font-mono font-semibold text-xs uppercase tracking-wider shadow-pixel-sm"
        >
          <PixelCheckIcon className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-300" />
          Passed
        </span>
      );
    case "REVIEW":
      return (
        <span
          title="Manual review required before release (REVIEW)."
          className="inline-flex items-center gap-1.5 rounded-none border-2 border-amber-600 bg-amber-50 text-amber-900 dark:border-amber-500/70 dark:bg-amber-950/70 dark:text-amber-200 px-2.5 py-0.5 font-mono font-semibold text-xs uppercase tracking-wider shadow-pixel-sm"
        >
          <PixelAlertIcon className="h-3.5 w-3.5 text-amber-600 dark:text-amber-300" />
          Needs Review
        </span>
      );
    case "REJECT":
      return (
        <span
          title="Blocked due to critical risk (REJECT)."
          className="inline-flex items-center gap-1.5 rounded-none border-2 border-rose-600 bg-rose-50 text-rose-900 dark:border-rose-500/70 dark:bg-rose-950/70 dark:text-rose-200 px-2.5 py-0.5 font-mono font-semibold text-xs uppercase tracking-wider shadow-pixel-sm"
        >
          <PixelBlockIcon className="h-3.5 w-3.5 text-rose-600 dark:text-rose-300" />
          Blocked
        </span>
      );
    case "SCAN-ERROR":
      return (
        <span
          title="Scan could not finish cleanly (SCAN-ERROR)."
          className="inline-flex items-center gap-1.5 rounded-none border-2 border-purple-600 bg-purple-50 text-purple-900 dark:border-purple-500/70 dark:bg-purple-950/70 dark:text-purple-200 px-2.5 py-0.5 font-mono font-semibold text-xs uppercase tracking-wider shadow-pixel-sm"
        >
          <PixelErrorIcon className="h-3.5 w-3.5 text-purple-600 dark:text-purple-300" />
          Scan Error
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center rounded-none border-2 border-slate-400 bg-slate-100 text-slate-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 px-2.5 py-0.5 font-mono font-semibold text-xs uppercase tracking-wider shadow-pixel-sm">
          {status}
        </span>
      );
  }
}

export function renderSeverityBadge(sev: string) {
  const map: Record<string, string> = {
    CRITICAL:
      "bg-rose-50 text-rose-900 border-rose-600 dark:bg-rose-950/80 dark:text-rose-200 dark:border-rose-500/70",
    HIGH: "bg-orange-50 text-orange-900 border-orange-600 dark:bg-orange-950/80 dark:text-orange-200 dark:border-orange-500/70",
    MEDIUM:
      "bg-amber-50 text-amber-900 border-amber-600 dark:bg-amber-950/80 dark:text-amber-200 dark:border-amber-500/70",
    LOW: "bg-sky-50 text-sky-900 border-sky-600 dark:bg-sky-950/80 dark:text-sky-200 dark:border-sky-500/70",
    NONE: "bg-emerald-50 text-emerald-900 border-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-500/60",
  };
  return (
    <span
      className={`inline-flex items-center rounded-none border-2 px-2 py-0.5 font-mono font-semibold text-xs uppercase tracking-wider shadow-pixel-sm ${
        map[sev] ||
        "bg-slate-100 text-slate-800 border-slate-400 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-600"
      }`}
    >
      {sev}
    </span>
  );
}
