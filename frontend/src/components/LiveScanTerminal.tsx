"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  Terminal,
  Trash2,
  XCircle,
} from "lucide-react";
import type { AssessmentDetail, ScanStreamLogEvent } from "@/lib/api";

export type TerminalScanStatus = "idle" | "running" | "completed" | "failed";

interface LiveScanTerminalProps {
  logs: ScanStreamLogEvent[];
  status: TerminalScanStatus;
  elapsedSeconds: number;
  completedAssessment: AssessmentDetail | null;
  errorMessage?: string;
  onClear: () => void;
  onViewReport: (assessment: AssessmentDetail) => void;
}

const PIPELINE_STAGES = [
  { key: "INTAKE", label: "Intake" },
  { key: "ZIP_GATE", label: "ZIP Gate" },
  { key: "SCANNERS", label: "Scanners" },
  { key: "RISK_ENGINE", label: "Risk Engine" },
  { key: "VAULT", label: "Vault" },
] as const;

const LEVEL_STYLES: Record<ScanStreamLogEvent["level"], string> = {
  INFO: "text-[var(--accent-primary)]",
  CMD: "text-purple-400",
  SCAN: "text-amber-300",
  OK: "text-[var(--status-ok)]",
  WARN: "text-[var(--status-warn)]",
  ERR: "text-[var(--status-error)]",
};

export default function LiveScanTerminal({
  logs,
  status,
  elapsedSeconds,
  completedAssessment,
  errorMessage,
  onClear,
  onViewReport,
}: LiveScanTerminalProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [autoScroll, setAutoScroll] = useState(true);

  useEffect(() => {
    if (autoScroll && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop =
        scrollContainerRef.current.scrollHeight;
    }
  }, [logs, autoScroll]);

  const seenStages = new Set(logs.map((l) => l.stage));
  const lastStage = logs.length > 0 ? logs[logs.length - 1].stage : null;

  const statusPill = () => {
    switch (status) {
      case "running":
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--status-warn-tint)] border border-amber-500/35 px-2.5 py-0.5 font-mono font-semibold text-[11px] uppercase text-amber-300">
            <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
            RUNNING
          </span>
        );
      case "completed":
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--status-ok-tint)] border border-emerald-500/35 px-2.5 py-0.5 font-mono font-semibold text-[11px] uppercase text-emerald-300">
            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
            COMPLETED
          </span>
        );
      case "failed":
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--status-error-tint)] border border-rose-500/35 px-2.5 py-0.5 font-mono font-semibold text-[11px] uppercase text-rose-300">
            <XCircle className="h-3 w-3" aria-hidden="true" />
            FAILED
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] px-2.5 py-0.5 font-mono font-semibold text-[11px] uppercase text-[var(--text-muted)]">
            IDLE
          </span>
        );
    }
  };

  return (
    <div className="os-card overflow-hidden flex flex-col">
      {/* Terminal Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
          </div>
          <div className="flex items-center gap-1.5 font-mono font-semibold text-xs uppercase tracking-wider text-[var(--text-secondary)]">
            <Terminal className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            <span>Live Backend Terminal</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {status !== "idle" && (
            <span className="text-xs font-mono text-[var(--text-muted)] tabular-nums">
              {elapsedSeconds.toFixed(1)}s
            </span>
          )}
          {statusPill()}
        </div>
      </div>

      {/* Pipeline Stage Stepper */}
      <div className="grid grid-cols-5 gap-1.5 px-3 py-2 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] font-mono font-semibold text-[11px] uppercase">
        {PIPELINE_STAGES.map((stage) => {
          const isReached = seenStages.has(stage.key);
          const isCurrent = status === "running" && lastStage === stage.key;
          const isDone = (isReached && !isCurrent) || status === "completed";

          return (
            <div
              key={stage.key}
              className={`rounded-[var(--radius-code-btn)] px-1.5 py-1 text-center border transition truncate ${
                isCurrent
                  ? "bg-[var(--status-warn-tint)] border-amber-500/40 text-amber-200"
                  : isDone
                    ? "bg-[var(--status-ok-tint)] border-emerald-500/35 text-emerald-200"
                    : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)]"
              }`}
            >
              {stage.label}
            </div>
          );
        })}
      </div>

      {/* Scrollable Terminal Body */}
      <div
        ref={scrollContainerRef}
        className="h-[430px] overflow-y-auto bg-[var(--bg-canvas)] p-4 font-mono text-xs leading-relaxed space-y-1.5"
      >
        {logs.length === 0 ? (
          <div className="h-full flex flex-col justify-between text-[var(--text-muted)]">
            <div className="space-y-3">
              <div className="text-[var(--status-ok)]">
                codesecgates@scanner-engine:~$ ready --mode=external
              </div>
              <p className="text-[var(--text-secondary)] leading-relaxed text-xs">
                Backend logs stream here once you start a GitHub or{" "}
                <code className="text-[var(--accent-primary)]">.zip</code> scan.
              </p>
              <div className="rounded-[var(--radius-media)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 space-y-1.5 text-xs text-[var(--text-secondary)]">
                <div className="eyebrow text-[var(--text-primary)] mb-1.5">
                  Pipeline stages
                </div>
                <div>1. Repository fetch / ZIP upload intake</div>
                <div>2. ZIP Security Gate (traversal, bomb &amp; SHA-256)</div>
                <div>
                  3. Parallel Trivy, Gitleaks, Semgrep, OSV-Scanner &amp; GuardDog
                </div>
                <div>
                  4. PyPI &amp; npm Registry Metadata + Risk Decision Engine
                </div>
                <div>5. Evidence Vault &amp; SHA-256 audit chain write</div>
              </div>
            </div>
            <div className="text-xs text-[var(--text-muted)] flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block w-2 h-3.5 bg-[var(--status-ok)]/80 animate-pulse"
              />
              <span>Awaiting scan job...</span>
            </div>
          </div>
        ) : (
          <>
            {logs.map((entry, idx) => (
              <div key={idx} className="flex items-start gap-1.5 break-words">
                <span className="text-[var(--text-muted)] shrink-0">
                  [{entry.timestamp}]
                </span>
                <span
                  className={`font-semibold shrink-0 w-11 ${
                    LEVEL_STYLES[entry.level] || "text-[var(--text-secondary)]"
                  }`}
                >
                  [{entry.level}]
                </span>
                <span className="text-[var(--text-muted)] shrink-0">
                  [{entry.stage}]
                </span>
                <span
                  className={
                    entry.level === "ERR"
                      ? "text-rose-300"
                      : entry.level === "CMD"
                        ? "text-purple-200"
                        : entry.level === "OK"
                          ? "text-emerald-200"
                          : "text-[var(--text-code)]"
                  }
                >
                  {entry.message}
                </span>
              </div>
            ))}
            {status === "running" && (
              <div className="flex items-center gap-2 text-amber-300 pt-1">
                <Loader2 className="h-3 w-3 animate-spin" />
                <span>Executing backend security pipeline...</span>
              </div>
            )}
          </>
        )}
      </div>

      {/* Terminal Controls Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[var(--bg-elevated)] border-t border-[var(--border-subtle)] text-xs font-mono">
        <label className="flex items-center gap-2 text-[var(--text-secondary)] cursor-pointer select-none">
          <input
            type="checkbox"
            checked={autoScroll}
            onChange={(e) => setAutoScroll(e.target.checked)}
            className="rounded border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--accent-brand)]"
          />
          <span>Auto-scroll</span>
        </label>
        <button
          type="button"
          onClick={onClear}
          disabled={status === "running" || logs.length === 0}
          className="inline-flex items-center gap-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] disabled:opacity-40 transition"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Clear Console
        </button>
      </div>

      {/* Post-Scan Summary & CTA Footer */}
      {status === "completed" && completedAssessment && (
        <div className="p-4 bg-[var(--status-ok-tint)] border-t border-emerald-500/30 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs">
            <div>
              <div className="font-mono font-semibold text-emerald-300">
                {completedAssessment.assessment_code}
              </div>
              <div className="text-xs text-[var(--text-secondary)]">
                Status:{" "}
                <strong className="text-[var(--text-primary)]">
                  {completedAssessment.technical_status}
                </strong>{" "}
                • Findings: {completedAssessment.findings.length}
              </div>
            </div>
            <span className="rounded-full bg-[var(--bg-elevated)] border border-[var(--border-strong)] px-2.5 py-1 font-mono font-semibold text-[11px] text-[var(--text-primary)]">
              {completedAssessment.risk_level} RISK
            </span>
          </div>
          <button
            type="button"
            onClick={() => onViewReport(completedAssessment)}
            className="os-btn os-btn-primary w-full"
          >
            View Full Assessment Report
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {status === "failed" && errorMessage && (
        <div className="p-4 bg-[var(--status-error-tint)] border-t border-rose-500/35 text-xs font-mono text-rose-200">
          <strong className="uppercase text-rose-300 block mb-0.5">
            Scan Failed:
          </strong>
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  );
}
