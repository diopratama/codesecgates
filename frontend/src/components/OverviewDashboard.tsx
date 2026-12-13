"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Eye,
  Layers,
  Search,
  ShieldCheck,
  ShieldX,
  SlidersHorizontal,
  X,
} from "lucide-react";
import type { AssessmentSummary, DashboardSummary } from "@/lib/api";
import {
  formatDecisionLabel,
  renderSeverityBadge,
  renderStatusBadge,
} from "@/components/badges";

type SummaryFilter = "ALL" | "PASSED" | "REVIEW" | "BLOCKED";
type SortOrder = "newest" | "risk" | "name";

interface OverviewDashboardProps {
  dashboardData: DashboardSummary;
  onStartNewScan: () => void;
  onOpenAssessment: (assessmentCode: string) => void;
}

const RISK_RANK: Record<string, number> = {
  CRITICAL: 4,
  HIGH: 3,
  MEDIUM: 2,
  LOW: 1,
  NONE: 0,
};

export default function OverviewDashboard({
  dashboardData,
  onStartNewScan,
  onOpenAssessment,
}: OverviewDashboardProps) {
  const [statusFilter, setStatusFilter] = useState<SummaryFilter>("ALL");
  const [riskFilter, setRiskFilter] = useState<string>("ALL");
  const [deptFilter, setDeptFilter] = useState<string>("ALL");
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");
  const [query, setQuery] = useState("");
  const [previewItem, setPreviewItem] = useState<AssessmentSummary | null>(null);

  useEffect(() => {
    if (!previewItem) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setPreviewItem(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewItem]);

  const passedCount =
    dashboardData.status_breakdown["PASS-WITH-MANUAL-CHECKS"] || 0;
  const reviewCount = dashboardData.status_breakdown["REVIEW"] || 0;
  const blockedCount =
    (dashboardData.status_breakdown["REJECT"] || 0) +
    (dashboardData.status_breakdown["SCAN-ERROR"] || 0);

  const totalBreakdown = passedCount + reviewCount + blockedCount;
  const passedPct =
    totalBreakdown > 0 ? Math.round((passedCount / totalBreakdown) * 100) : 0;
  const reviewPct =
    totalBreakdown > 0 ? Math.round((reviewCount / totalBreakdown) * 100) : 0;
  const blockedPct =
    totalBreakdown > 0 ? Math.max(0, 100 - passedPct - reviewPct) : 0;

  const departments = useMemo(() => {
    const set = new Set<string>();
    for (const a of dashboardData.recent_assessments) {
      if (a.department && a.department.trim()) {
        set.add(a.department.trim());
      }
    }
    return Array.from(set).sort();
  }, [dashboardData.recent_assessments]);

  const scannerTotals = useMemo(() => {
    let trivy = 0;
    let gitleaks = 0;
    let semgrep = 0;
    let critical = 0;
    let high = 0;
    let medium = 0;
    let low = 0;

    for (const a of dashboardData.recent_assessments) {
      const tc = a.trivy_summary?.critical || 0;
      const th = a.trivy_summary?.high || 0;
      const tm = a.trivy_summary?.medium || 0;
      const tl = a.trivy_summary?.low || 0;
      const sc = a.semgrep_summary?.critical || 0;
      const sh = a.semgrep_summary?.high || 0;
      const sm = a.semgrep_summary?.medium || 0;
      const sl = a.semgrep_summary?.low || 0;
      const gl = a.gitleaks_summary?.secrets_detected || 0;

      trivy += tc + th + tm + tl;
      semgrep += sc + sh + sm + sl;
      gitleaks += gl;

      critical += tc + sc + gl;
      high += th + sh;
      medium += tm + sm;
      low += tl + sl;
    }

    const maxSev = Math.max(critical, high, medium, low, 1);
    return {
      trivy,
      gitleaks,
      semgrep,
      critical,
      high,
      medium,
      low,
      maxSev,
    };
  }, [dashboardData.recent_assessments]);

  const filteredAssessments = useMemo(() => {
    const items = dashboardData.recent_assessments.filter((a) => {
      if (
        statusFilter === "PASSED" &&
        a.technical_status !== "PASS-WITH-MANUAL-CHECKS"
      ) {
        return false;
      }
      if (statusFilter === "REVIEW" && a.technical_status !== "REVIEW") {
        return false;
      }
      if (
        statusFilter === "BLOCKED" &&
        a.technical_status !== "REJECT" &&
        a.technical_status !== "SCAN-ERROR"
      ) {
        return false;
      }
      if (
        riskFilter !== "ALL" &&
        a.risk_level.toUpperCase() !== riskFilter
      ) {
        return false;
      }
      if (deptFilter !== "ALL" && a.department !== deptFilter) {
        return false;
      }
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          a.application_name.toLowerCase().includes(q) ||
          a.assessment_code.toLowerCase().includes(q) ||
          a.department.toLowerCase().includes(q) ||
          a.ai_tool.toLowerCase().includes(q)
        );
      }
      return true;
    });

    if (sortOrder === "risk") {
      return [...items].sort(
        (a, b) =>
          (RISK_RANK[b.risk_level.toUpperCase()] ?? 0) -
          (RISK_RANK[a.risk_level.toUpperCase()] ?? 0)
      );
    }
    if (sortOrder === "name") {
      return [...items].sort((a, b) =>
        a.application_name.localeCompare(b.application_name)
      );
    }
    return items;
  }, [
    dashboardData.recent_assessments,
    statusFilter,
    riskFilter,
    deptFilter,
    query,
    sortOrder,
  ]);

  function toggleFilter(next: SummaryFilter) {
    setStatusFilter((prev) => (prev === next ? "ALL" : next));
  }

  function resetAllFilters() {
    setStatusFilter("ALL");
    setRiskFilter("ALL");
    setDeptFilter("ALL");
    setSortOrder("newest");
    setQuery("");
  }

  // SVG Donut Geometry (r=42, circumference=263.89)
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const passArc = (passedPct / 100) * circumference;
  const reviewArc = (reviewPct / 100) * circumference;
  const blockArc = (blockedPct / 100) * circumference;

  const hasActiveFilters =
    statusFilter !== "ALL" ||
    riskFilter !== "ALL" ||
    deptFilter !== "ALL" ||
    query.trim() !== "";

  return (
    <div className="space-y-6">
      {/* Interactive 4-Card Filter & Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => setStatusFilter("ALL")}
          aria-pressed={statusFilter === "ALL"}
          className={`text-left rounded-[var(--radius-card)] border p-5 transition ${
            statusFilter === "ALL"
              ? "bg-[var(--bg-surface-2)] border-[var(--accent-primary)]/50"
              : "bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:bg-[var(--bg-surface-hover)] hover:border-[var(--border-strong)]"
          }`}
        >
          <div className="flex items-center justify-between eyebrow">
            <span>All Scans</span>
            <Layers
              className="h-4 w-4 text-[var(--accent-primary)]"
              aria-hidden="true"
            />
          </div>
          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] font-mono tabular-nums">
              {dashboardData.kpis.total_assessments_count}
            </span>
            <span className="text-xs text-[var(--text-muted)]">
              across {dashboardData.kpis.registered_apps_count} apps
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => toggleFilter("PASSED")}
          aria-pressed={statusFilter === "PASSED"}
          className={`text-left rounded-[var(--radius-card)] border p-5 transition ${
            statusFilter === "PASSED"
              ? "bg-[var(--status-ok-tint)] border-emerald-500/45"
              : "bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:bg-[var(--bg-surface-hover)] hover:border-emerald-500/30"
          }`}
        >
          <div className="flex items-center justify-between eyebrow text-emerald-300/90">
            <span>Passed</span>
            <CheckCircle2
              className="h-4 w-4 text-[var(--status-ok)]"
              aria-hidden="true"
            />
          </div>
          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] font-mono tabular-nums">
              {passedCount}
            </span>
            <span className="text-xs text-[var(--text-secondary)]">
              automated checks clear
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => toggleFilter("REVIEW")}
          aria-pressed={statusFilter === "REVIEW"}
          className={`text-left rounded-[var(--radius-card)] border p-5 transition ${
            statusFilter === "REVIEW"
              ? "bg-[var(--status-warn-tint)] border-amber-500/45"
              : "bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:bg-[var(--bg-surface-hover)] hover:border-amber-500/30"
          }`}
        >
          <div className="flex items-center justify-between eyebrow text-amber-300/90">
            <span>Needs Review</span>
            <AlertTriangle
              className="h-4 w-4 text-[var(--status-warn)]"
              aria-hidden="true"
            />
          </div>
          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] font-mono tabular-nums">
              {reviewCount}
            </span>
            <span className="text-xs text-[var(--text-secondary)]">
              awaiting review
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => toggleFilter("BLOCKED")}
          aria-pressed={statusFilter === "BLOCKED"}
          className={`text-left rounded-[var(--radius-card)] border p-5 transition ${
            statusFilter === "BLOCKED"
              ? "bg-[var(--status-error-tint)] border-rose-500/45"
              : "bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:bg-[var(--bg-surface-hover)] hover:border-rose-500/30"
          }`}
        >
          <div className="flex items-center justify-between eyebrow text-rose-300/90">
            <span>Blocked / Error</span>
            <ShieldX
              className="h-4 w-4 text-[var(--status-error)]"
              aria-hidden="true"
            />
          </div>
          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] font-mono tabular-nums">
              {blockedCount}
            </span>
            <span className="text-xs text-[var(--text-secondary)]">
              {dashboardData.kpis.total_secrets_discovered} secrets masked
            </span>
          </div>
        </button>
      </div>

      {/* Interactive Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Gate Readiness Donut & Compliance */}
        <div className="os-card p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                Release Gate Distribution
              </h2>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Click any status segment to filter assessments below
              </p>
            </div>
            <span className="font-mono text-xs text-[var(--accent-primary)] tabular-nums">
              {totalBreakdown} total
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Responsive SVG Donut */}
            <div className="relative w-32 h-32 shrink-0">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full -rotate-90"
                role="img"
                aria-label={`Release gate breakdown: ${passedPct}% passed, ${reviewPct}% needs review, ${blockedPct}% blocked`}
              >
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke="rgba(148, 163, 184, 0.14)"
                  strokeWidth="11"
                />
                {totalBreakdown > 0 && (
                  <>
                    <circle
                      cx="50"
                      cy="50"
                      r={radius}
                      fill="none"
                      stroke="var(--status-ok)"
                      strokeWidth="11"
                      strokeDasharray={`${passArc} ${circumference}`}
                      strokeDashoffset={0}
                      className="cursor-pointer transition-opacity hover:opacity-80"
                      onClick={() => toggleFilter("PASSED")}
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r={radius}
                      fill="none"
                      stroke="var(--status-warn)"
                      strokeWidth="11"
                      strokeDasharray={`${reviewArc} ${circumference}`}
                      strokeDashoffset={-passArc}
                      className="cursor-pointer transition-opacity hover:opacity-80"
                      onClick={() => toggleFilter("REVIEW")}
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r={radius}
                      fill="none"
                      stroke="var(--status-error)"
                      strokeWidth="11"
                      strokeDasharray={`${blockArc} ${circumference}`}
                      strokeDashoffset={-(passArc + reviewArc)}
                      className="cursor-pointer transition-opacity hover:opacity-80"
                      onClick={() => toggleFilter("BLOCKED")}
                    />
                  </>
                )}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-xl font-mono font-semibold tabular-nums text-[var(--text-primary)]">
                  {passedPct}%
                </span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                  Clear
                </span>
              </div>
            </div>

            {/* Interactive Legend & KPI Progress */}
            <div className="flex-1 w-full space-y-2.5 text-xs">
              <button
                type="button"
                onClick={() => toggleFilter("PASSED")}
                className="w-full flex items-center justify-between rounded-[var(--radius-btn-sm)] px-3 py-2 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-emerald-500/40 transition"
              >
                <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--status-ok)]" />
                  Passed Automated Gate
                </span>
                <span className="font-mono font-semibold tabular-nums text-[var(--text-primary)]">
                  {passedCount} ({passedPct}%)
                </span>
              </button>

              <button
                type="button"
                onClick={() => toggleFilter("REVIEW")}
                className="w-full flex items-center justify-between rounded-[var(--radius-btn-sm)] px-3 py-2 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-amber-500/40 transition"
              >
                <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--status-warn)]" />
                  Needs Manual Review
                </span>
                <span className="font-mono font-semibold tabular-nums text-[var(--text-primary)]">
                  {reviewCount} ({reviewPct}%)
                </span>
              </button>

              <button
                type="button"
                onClick={() => toggleFilter("BLOCKED")}
                className="w-full flex items-center justify-between rounded-[var(--radius-btn-sm)] px-3 py-2 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-rose-500/40 transition"
              >
                <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--status-error)]" />
                  Blocked / Scan Error
                </span>
                <span className="font-mono font-semibold tabular-nums text-[var(--text-primary)]">
                  {blockedCount} ({blockedPct}%)
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Severity & Scanner Activity */}
        <div className="os-card p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                Findings &amp; Severity Breakdown
              </h2>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Click a severity level to filter matching risk assessments
              </p>
            </div>
            <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
              {dashboardData.kpis.total_vulnerabilities_detected} total CVEs
            </span>
          </div>

          <div className="space-y-2.5">
            {[
              {
                key: "CRITICAL",
                label: "Critical + Secrets",
                count: scannerTotals.critical,
                barColor: "bg-[var(--status-error)]",
                textColor: "text-rose-300",
              },
              {
                key: "HIGH",
                label: "High",
                count: scannerTotals.high,
                barColor: "bg-orange-400",
                textColor: "text-orange-300",
              },
              {
                key: "MEDIUM",
                label: "Medium",
                count: scannerTotals.medium,
                barColor: "bg-[var(--status-warn)]",
                textColor: "text-amber-300",
              },
              {
                key: "LOW",
                label: "Low",
                count: scannerTotals.low,
                barColor: "bg-[var(--accent-primary)]",
                textColor: "text-[var(--accent-primary)]",
              },
            ].map((row) => {
              const widthPct = Math.round(
                (row.count / scannerTotals.maxSev) * 100
              );
              const isSelected = riskFilter === row.key;
              return (
                <button
                  type="button"
                  key={row.key}
                  onClick={() =>
                    setRiskFilter((prev) => (prev === row.key ? "ALL" : row.key))
                  }
                  className={`w-full text-left rounded-[var(--radius-btn-sm)] px-3 py-2 border transition ${
                    isSelected
                      ? "bg-[var(--bg-surface-2)] border-[var(--border-hover)]"
                      : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className={`font-medium ${row.textColor}`}>
                      {row.label}
                    </span>
                    <span className="font-mono font-semibold tabular-nums text-[var(--text-primary)]">
                      {row.count}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${row.barColor} transition-all`}
                      style={{ width: `${row.count > 0 ? Math.max(widthPct, 4) : 0}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1 text-center text-[11px] font-mono">
            <div className="os-elevated py-2 px-2">
              <span className="text-[var(--text-muted)] block">Trivy SCA</span>
              <span className="font-semibold text-[var(--text-primary)] tabular-nums">
                {scannerTotals.trivy}
              </span>
            </div>
            <div className="os-elevated py-2 px-2">
              <span className="text-[var(--text-muted)] block">Gitleaks</span>
              <span className="font-semibold text-rose-300 tabular-nums">
                {scannerTotals.gitleaks}
              </span>
            </div>
            <div className="os-elevated py-2 px-2">
              <span className="text-[var(--text-muted)] block">Semgrep</span>
              <span className="font-semibold text-amber-300 tabular-nums">
                {scannerTotals.semgrep}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Assessments Toolbar & List */}
      <div className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              Recent Assessments
            </h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              {dashboardData.scanner_mode === "heuristic-demo"
                ? "Demo mode active: external scanner binaries are not installed here."
                : "Click any assessment to quick-preview findings or open the full Studio report."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:flex-initial sm:w-56">
              <Search
                className="h-4 w-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                aria-label="Filter recent assessments"
                placeholder="Search app, ID, tool..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="os-input pl-9 pr-3 py-2 text-xs"
              />
            </div>

            <select
              aria-label="Filter by risk level"
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="os-input w-auto px-3 py-2 text-xs"
            >
              <option value="ALL">All Risks</option>
              <option value="CRITICAL">CRITICAL</option>
              <option value="HIGH">HIGH</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="LOW">LOW</option>
            </select>

            {departments.length > 0 && (
              <select
                aria-label="Filter by department"
                value={deptFilter}
                onChange={(e) => setDeptFilter(e.target.value)}
                className="os-input w-auto px-3 py-2 text-xs"
              >
                <option value="ALL">All Depts</option>
                {departments.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            )}

            <div className="inline-flex items-center gap-1.5">
              <SlidersHorizontal
                className="h-3.5 w-3.5 text-[var(--text-muted)] hidden sm:block"
                aria-hidden="true"
              />
              <select
                aria-label="Sort assessments"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                className="os-input w-auto px-3 py-2 text-xs"
              >
                <option value="newest">Newest</option>
                <option value="risk">Highest Risk</option>
                <option value="name">Name (A–Z)</option>
              </select>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="os-btn os-btn-secondary os-btn-sm text-xs"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {dashboardData.recent_assessments.length === 0 ? (
          <div className="os-card border-dashed p-12 text-center">
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              No assessments yet
            </p>
            <p className="mt-1.5 text-xs text-[var(--text-muted)]">
              Scan a GitHub repository or upload a source ZIP to see results here.
            </p>
            <button
              type="button"
              onClick={onStartNewScan}
              className="os-btn os-btn-primary os-btn-sm mt-5"
            >
              Start a scan
            </button>
          </div>
        ) : filteredAssessments.length === 0 ? (
          <div className="os-card p-8 text-center space-y-3">
            <p className="text-sm text-[var(--text-secondary)]">
              No assessments match the active filters.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="os-btn os-btn-secondary os-btn-sm"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredAssessments.map((a) => {
              const trivyTotal =
                (a.trivy_summary?.critical || 0) +
                (a.trivy_summary?.high || 0) +
                (a.trivy_summary?.medium || 0) +
                (a.trivy_summary?.low || 0);
              const secretsTotal = a.gitleaks_summary?.secrets_detected || 0;
              const semgrepTotal =
                (a.semgrep_summary?.critical || 0) +
                (a.semgrep_summary?.high || 0) +
                (a.semgrep_summary?.medium || 0) +
                (a.semgrep_summary?.low || 0);

              return (
                <div
                  key={a.assessment_code}
                  className="os-card-interactive p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                          {a.assessment_code}
                        </span>
                        <span className="font-semibold text-sm text-[var(--text-primary)] truncate">
                          {a.application_name}
                        </span>
                        <span className="rounded-[var(--radius-code-btn)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1.5 py-0.5 text-[11px] font-mono text-[var(--text-secondary)]">
                          v{a.version}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--text-muted)] mt-1">
                        {a.department} · {a.ai_tool} · Risk:{" "}
                        <strong className="font-medium text-[var(--text-secondary)]">
                          {a.risk_level}
                        </strong>
                      </p>
                    </div>
                    {renderStatusBadge(a.technical_status)}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono tabular-nums">
                    <span className="rounded-[var(--radius-btn-sm)] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-2.5 py-1 text-[var(--text-secondary)]">
                      SCA/CVEs:{" "}
                      <strong
                        className={
                          trivyTotal > 0
                            ? "text-[var(--status-warn)]"
                            : "text-[var(--status-ok)]"
                        }
                      >
                        {trivyTotal}
                      </strong>
                      {(a.trivy_summary?.critical || 0) > 0 && (
                        <span className="text-[var(--status-error)] ml-1">
                          ({a.trivy_summary.critical} crit)
                        </span>
                      )}
                    </span>
                    <span className="rounded-[var(--radius-btn-sm)] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-2.5 py-1 text-[var(--text-secondary)]">
                      Secrets:{" "}
                      <strong
                        className={
                          secretsTotal > 0
                            ? "text-[var(--status-error)]"
                            : "text-[var(--status-ok)]"
                        }
                      >
                        {secretsTotal}
                      </strong>
                    </span>
                    <span className="rounded-[var(--radius-btn-sm)] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-2.5 py-1 text-[var(--text-secondary)]">
                      SAST:{" "}
                      <strong
                        className={
                          semgrepTotal > 0
                            ? "text-[var(--status-warn)]"
                            : "text-[var(--status-ok)]"
                        }
                      >
                        {semgrepTotal}
                      </strong>
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)] text-xs">
                    <span className="font-mono text-[var(--text-muted)]">
                      Decision:{" "}
                      <strong className="text-[var(--text-secondary)]">
                        {formatDecisionLabel(a.final_decision)}
                      </strong>
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPreviewItem(a)}
                        className="inline-flex items-center gap-1 rounded-[var(--radius-btn-sm)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        Preview
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenAssessment(a.assessment_code)}
                        className="inline-flex items-center gap-1 rounded-[var(--radius-btn-sm)] border border-[var(--border-accent)] bg-[var(--accent-tint)] hover:bg-emerald-500/20 px-2.5 py-1.5 text-xs font-medium text-[var(--accent-primary)] transition"
                      >
                        Open Report
                        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick Preview Slide-Over Drawer */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick preview for ${previewItem.application_name}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewItem(null);
          }}
        >
          <div className="w-full max-w-md bg-[var(--bg-elevated)] border-l border-[var(--border-strong)] h-full overflow-y-auto p-6 flex flex-col justify-between gap-6 shadow-2xl">
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
                <div>
                  <span className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                    {previewItem.assessment_code}
                  </span>
                  <h3 className="text-lg font-semibold text-[var(--text-primary)] mt-0.5">
                    {previewItem.application_name}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">
                    v{previewItem.version} · {previewItem.department}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  aria-label="Close quick preview"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-btn-sm)] border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {renderStatusBadge(previewItem.technical_status)}
                {renderSeverityBadge(previewItem.risk_level)}
              </div>

              <div className="os-card p-4 space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-[var(--text-muted)]">Final Decision</span>
                  <span className="font-mono font-semibold text-[var(--text-primary)]">
                    {formatDecisionLabel(previewItem.final_decision)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-muted)]">AI Tool</span>
                  <span className="font-medium text-[var(--accent-primary)]">
                    {previewItem.ai_tool}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-muted)]">Department</span>
                  <span className="font-mono text-[var(--text-primary)]">
                    {previewItem.department}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="eyebrow">Scanner Breakdown</div>
                <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono tabular-nums">
                  <div className="os-card p-3">
                    <span className="text-[var(--text-muted)] block text-[11px]">
                      Trivy
                    </span>
                    <span className="text-base font-semibold text-[var(--text-primary)] mt-1 block">
                      {(previewItem.trivy_summary?.critical || 0) +
                        (previewItem.trivy_summary?.high || 0) +
                        (previewItem.trivy_summary?.medium || 0) +
                        (previewItem.trivy_summary?.low || 0)}
                    </span>
                  </div>
                  <div className="os-card p-3">
                    <span className="text-[var(--text-muted)] block text-[11px]">
                      Secrets
                    </span>
                    <span className="text-base font-semibold text-rose-300 mt-1 block">
                      {previewItem.gitleaks_summary?.secrets_detected || 0}
                    </span>
                  </div>
                  <div className="os-card p-3">
                    <span className="text-[var(--text-muted)] block text-[11px]">
                      Semgrep
                    </span>
                    <span className="text-base font-semibold text-amber-300 mt-1 block">
                      {(previewItem.semgrep_summary?.critical || 0) +
                        (previewItem.semgrep_summary?.high || 0) +
                        (previewItem.semgrep_summary?.medium || 0) +
                        (previewItem.semgrep_summary?.low || 0)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  const code = previewItem.assessment_code;
                  setPreviewItem(null);
                  onOpenAssessment(code);
                }}
                className="os-btn os-btn-primary w-full"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Open Full Studio Report</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="os-btn os-btn-secondary w-full"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
