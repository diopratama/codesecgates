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
          className="inline-flex items-center gap-1.5 rounded-none border-2 border-emerald-500/70 bg-emerald-950/70 px-2.5 py-0.5 font-pixel text-[10px] uppercase tracking-wider text-emerald-200 shadow-pixel-sm"
        >
          <PixelCheckIcon className="h-3.5 w-3.5 text-emerald-300" />
          Passed
        </span>
      );
    case "REVIEW":
      return (
        <span
          title="Manual review required before release (REVIEW)."
          className="inline-flex items-center gap-1.5 rounded-none border-2 border-amber-500/70 bg-amber-950/70 px-2.5 py-0.5 font-pixel text-[10px] uppercase tracking-wider text-amber-200 shadow-pixel-sm"
        >
          <PixelAlertIcon className="h-3.5 w-3.5 text-amber-300" />
          Needs Review
        </span>
      );
    case "REJECT":
      return (
        <span
          title="Blocked due to critical risk (REJECT)."
          className="inline-flex items-center gap-1.5 rounded-none border-2 border-rose-500/70 bg-rose-950/70 px-2.5 py-0.5 font-pixel text-[10px] uppercase tracking-wider text-rose-200 shadow-pixel-sm"
        >
          <PixelBlockIcon className="h-3.5 w-3.5 text-rose-300" />
          Blocked
        </span>
      );
    case "SCAN-ERROR":
      return (
        <span
          title="Scan could not finish cleanly (SCAN-ERROR)."
          className="inline-flex items-center gap-1.5 rounded-none border-2 border-purple-500/70 bg-purple-950/70 px-2.5 py-0.5 font-pixel text-[10px] uppercase tracking-wider text-purple-200 shadow-pixel-sm"
        >
          <PixelErrorIcon className="h-3.5 w-3.5 text-purple-300" />
          Scan Error
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center rounded-none border-2 border-slate-600 bg-slate-800 px-2.5 py-0.5 font-pixel text-[10px] uppercase tracking-wider text-slate-200 shadow-pixel-sm">
          {status}
        </span>
      );
  }
}

export function renderSeverityBadge(sev: string) {
  const map: Record<string, string> = {
    CRITICAL: "bg-rose-950/80 text-rose-200 border-rose-500/70",
    HIGH: "bg-orange-950/80 text-orange-200 border-orange-500/70",
    MEDIUM: "bg-amber-950/80 text-amber-200 border-amber-500/70",
    LOW: "bg-sky-950/80 text-sky-200 border-sky-500/70",
    NONE: "bg-emerald-950/70 text-emerald-200 border-emerald-500/60",
  };
  return (
    <span
      className={`inline-flex items-center rounded-none border-2 px-2 py-0.5 font-pixel text-[10px] uppercase tracking-wider shadow-pixel-sm ${
        map[sev] || "bg-slate-800 text-slate-200 border-slate-600"
      }`}
    >
      {sev}
    </span>
  );
}
