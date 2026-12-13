"use client";

import React, { useState } from "react";
import { Trash2 } from "lucide-react";
import type { ApplicationSummary, UserPersona } from "@/lib/api";
import { renderSeverityBadge, renderStatusBadge } from "@/components/badges";

interface InventoryViewProps {
  inventoryList: ApplicationSummary[];
  currentUser: UserPersona | null;
  deletingAppId: string | null;
  onDeleteApplication: (sgatesAppId: string, appName: string) => void;
  onOpenAssessment: (assessmentCode: string) => void;
}

export default function InventoryView({
  inventoryList,
  currentUser,
  deletingAppId,
  onDeleteApplication,
  onOpenAssessment,
}: InventoryViewProps) {
  const [invSearch, setInvSearch] = useState("");
  const [invStatusFilter, setInvStatusFilter] = useState("");

  const filteredInventory = inventoryList.filter((app) => {
    if (invStatusFilter && app.security_status !== invStatusFilter) return false;
    if (invSearch.trim()) {
      const q = invSearch.toLowerCase();
      return (
        app.name.toLowerCase().includes(q) ||
        app.sgates_app_id.toLowerCase().includes(q) ||
        app.department.toLowerCase().includes(q) ||
        app.ai_tool.toLowerCase().includes(q)
      );
    }
    return true;
  });

  function resetFilters() {
    setInvSearch("");
    setInvStatusFilter("");
  }

  return (
    <div className="os-card p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
        <div>
          <h2 className="text-base font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            Application Inventory
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            Registered applications, owners, risk levels, security status, and scanned versions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <input
            type="text"
            aria-label="Search applications"
            placeholder="Search app, ID, tool, dept..."
            value={invSearch}
            onChange={(e) => setInvSearch(e.target.value)}
            className="os-input w-56 px-3 py-2 text-xs"
          />
          <select
            aria-label="Filter applications by security status"
            value={invStatusFilter}
            onChange={(e) => setInvStatusFilter(e.target.value)}
            className="os-input w-44 px-3 py-2 text-xs"
          >
            <option value="">All Statuses</option>
            <option value="PASS-WITH-MANUAL-CHECKS">Passed</option>
            <option value="REVIEW">Needs Review</option>
            <option value="REJECT">Blocked</option>
            <option value="SCAN-ERROR">Scan Error</option>
          </select>
        </div>
      </div>

      {filteredInventory.length === 0 ? (
        <div className="py-12 text-center space-y-3">
          <p className="text-sm text-[var(--text-secondary)]">
            {inventoryList.length === 0
              ? "No applications registered yet."
              : "No applications match the current filters."}
          </p>
          {inventoryList.length > 0 && (
            <button
              type="button"
              onClick={resetFilters}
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
              <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)] eyebrow">
                <th className="py-3 px-3">App ID</th>
                <th className="py-3 px-3">Application</th>
                <th className="py-3 px-3">Department &amp; Owners</th>
                <th className="py-3 px-3">AI Tool</th>
                <th className="py-3 px-3">Risk</th>
                <th className="py-3 px-3">Security Status</th>
                <th className="py-3 px-3">Release State</th>
                <th className="py-3 px-3">Versions</th>
                {currentUser?.role === "ADMIN" && (
                  <th className="py-3 px-3 text-right">Actions</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {filteredInventory.map((app) => (
                <tr
                  key={app.id}
                  className="hover:bg-[var(--bg-surface-hover)] transition"
                >
                  <td className="py-3.5 px-3 font-mono font-semibold text-[var(--accent-primary)] whitespace-nowrap">
                    {app.sgates_app_id}
                  </td>
                  <td className="py-3.5 px-3">
                    <div className="font-semibold text-[var(--text-primary)]">
                      {app.name}
                    </div>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      v{app.latest_version}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-xs">
                    <div className="text-[var(--text-primary)] font-medium">
                      {app.department || "-"}
                    </div>
                    <div className="text-[var(--text-muted)]">
                      Biz: {app.business_owner || "-"}
                    </div>
                    <div className="text-[var(--text-muted)]">
                      Tech: {app.technical_owner || "-"}
                    </div>
                  </td>
                  <td className="py-3.5 px-3 text-xs">
                    <div className="text-[var(--accent-primary)] font-medium">
                      {app.ai_tool}
                    </div>
                    <div className="text-[var(--text-muted)]">
                      {app.data_classification}
                    </div>
                  </td>
                  <td className="py-3.5 px-3">
                    {renderSeverityBadge(app.risk_level)}
                  </td>
                  <td className="py-3.5 px-3">
                    {renderStatusBadge(app.security_status)}
                  </td>
                  <td className="py-3.5 px-3">
                    <span className="inline-flex rounded-full border border-[var(--border-accent)] bg-[var(--accent-tint)] px-2.5 py-0.5 font-mono font-semibold text-[11px] text-[var(--accent-primary)]">
                      {app.production_status}
                    </span>
                    <div className="text-[11px] font-mono text-[var(--text-muted)] mt-1">
                      Next Review: {app.next_review_date}
                    </div>
                  </td>
                  <td className="py-3.5 px-3">
                    <div className="flex flex-wrap gap-1.5">
                      {app.assessments.map((asmt) => (
                        <button
                          type="button"
                          key={asmt.assessment_code}
                          onClick={() => onOpenAssessment(asmt.assessment_code)}
                          className="rounded-[var(--radius-code-btn)] bg-[var(--bg-elevated)] hover:bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] px-2 py-1 text-[11px] font-mono text-[var(--accent-primary)] transition"
                        >
                          v{asmt.version} · {asmt.assessment_code}
                        </button>
                      ))}
                    </div>
                  </td>
                  {currentUser?.role === "ADMIN" && (
                    <td className="py-3.5 px-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() =>
                          onDeleteApplication(app.sgates_app_id, app.name)
                        }
                        disabled={deletingAppId === app.sgates_app_id}
                        className="os-btn os-btn-danger os-btn-sm"
                        title={`Delete ${app.sgates_app_id} and all linked assessments`}
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {deletingAppId === app.sgates_app_id
                          ? "Deleting..."
                          : "Delete"}
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
