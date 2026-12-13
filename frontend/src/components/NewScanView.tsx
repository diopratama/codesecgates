"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  FileArchive,
  GitBranch,
  Loader2,
  ShieldCheck,
  Upload,
  X,
} from "lucide-react";
import LiveScanTerminal, {
  TerminalScanStatus,
} from "@/components/LiveScanTerminal";
import type {
  AssessmentDetail,
  ScanStreamLogEvent,
  SystemSettings,
} from "@/lib/api";

function inferRepoNameFromUrl(url: string): string {
  const cleaned = url.trim().replace(/\/+$/, "").replace(/\.git$/, "");
  const parts = cleaned.split("/").filter(Boolean);
  if (parts.length >= 2) {
    return parts[parts.length - 1];
  }
  return "";
}

interface NewScanViewProps {
  subName: string;
  setSubName: (val: string) => void;
  subVersion: string;
  setSubVersion: (val: string) => void;
  subZipFile: File | null;
  setSubZipFile: (file: File | null) => void;
  githubRepositoryUrl: string;
  setGithubRepositoryUrl: (val: string) => void;
  githubBranch: string;
  setGithubBranch: (val: string) => void;
  githubToken: string;
  setGithubToken: (val: string) => void;
  githubStatus: string;
  githubError: string;
  clearGithubError: () => void;
  submitting: boolean;
  systemSettings: SystemSettings | null;
  onSubmitZip: (e: React.FormEvent) => void;
  onSubmitGithub: () => void;
  terminalLogs: ScanStreamLogEvent[];
  terminalStatus: TerminalScanStatus;
  terminalElapsed: number;
  terminalResult: AssessmentDetail | null;
  terminalError: string;
  onClearTerminal: () => void;
  onViewReport: (assessment: AssessmentDetail) => void;
}

export default function NewScanView({
  subName,
  setSubName,
  subVersion,
  setSubVersion,
  subZipFile,
  setSubZipFile,
  githubRepositoryUrl,
  setGithubRepositoryUrl,
  githubBranch,
  setGithubBranch,
  githubToken,
  setGithubToken,
  githubStatus,
  githubError,
  clearGithubError,
  submitting,
  systemSettings,
  onSubmitZip,
  onSubmitGithub,
  terminalLogs,
  terminalStatus,
  terminalElapsed,
  terminalResult,
  terminalError,
  onClearTerminal,
  onViewReport,
}: NewScanViewProps) {
  const [sourceMode, setSourceMode] = useState<"github" | "zip">("github");
  const [nameAutoDerived, setNameAutoDerived] = useState(true);

  function handleFormSubmit(e: React.FormEvent) {
    if (sourceMode === "github") {
      e.preventDefault();
      onSubmitGithub();
    } else {
      onSubmitZip(e);
    }
  }

  function handleGitHubUrlChange(val: string) {
    setGithubRepositoryUrl(val);
    if (githubError) clearGithubError();
    if (nameAutoDerived || !subName.trim()) {
      const inferred = inferRepoNameFromUrl(val);
      if (inferred) {
        setSubName(inferred);
        setNameAutoDerived(true);
      }
    }
  }

  function handleZipChange(file: File | null) {
    setSubZipFile(file);
    if (file && (nameAutoDerived || !subName.trim())) {
      setSubName(file.name.replace(/\.zip$/i, ""));
      setNameAutoDerived(true);
    }
  }

  const canSubmit =
    !submitting &&
    subName.trim().length > 0 &&
    (sourceMode === "github"
      ? githubRepositoryUrl.trim().length > 0
      : subZipFile !== null);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
      {/* Left 2 Columns: Unified Scan Intake Form */}
      <form
        onSubmit={handleFormSubmit}
        className="lg:col-span-2 os-card p-6 space-y-5"
      >
        <div className="border-b border-[var(--border-subtle)] pb-4">
          <h2 className="text-base font-semibold tracking-[-0.02em] text-[var(--text-primary)] flex items-center gap-2">
            <FileArchive
              className="h-5 w-5 text-[var(--accent-primary)]"
              aria-hidden="true"
            />
            New Code Scan
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            Scan a GitHub repository or a local .zip archive inside an isolated workspace.
          </p>
        </div>

        {/* Project Name & Version */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label
              htmlFor="scan-project-name"
              className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
            >
              Project Name <span className="text-[var(--status-error)]">*</span>
            </label>
            <input
              id="scan-project-name"
              type="text"
              required
              value={subName}
              onChange={(e) => {
                setSubName(e.target.value);
                setNameAutoDerived(e.target.value.trim() === "");
              }}
              placeholder="Auto-fills from repository URL or .zip filename"
              className="os-input px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="scan-project-version"
              className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
            >
              Version <span className="text-[var(--status-error)]">*</span>
            </label>
            <input
              id="scan-project-version"
              type="text"
              required
              value={subVersion}
              onChange={(e) => setSubVersion(e.target.value)}
              className="os-input px-3 py-2 text-sm font-mono"
            />
          </div>
        </div>

        {/* Segmented Source Switcher */}
        <div className="space-y-3">
          <div
            role="tablist"
            aria-label="Scan source type"
            className="inline-grid grid-cols-2 rounded-[var(--radius-btn)] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-1 w-full sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={sourceMode === "github"}
              onClick={() => setSourceMode("github")}
              className={`inline-flex items-center justify-center gap-2 rounded-[var(--radius-btn-sm)] px-4 py-2 text-xs font-semibold transition ${
                sourceMode === "github"
                  ? "bg-[var(--cta-bg)] text-[var(--cta-text)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub Repository
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={sourceMode === "zip"}
              onClick={() => setSourceMode("zip")}
              className={`inline-flex items-center justify-center gap-2 rounded-[var(--radius-btn-sm)] px-4 py-2 text-xs font-semibold transition ${
                sourceMode === "zip"
                  ? "bg-[var(--cta-bg)] text-[var(--cta-text)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              Upload .ZIP Archive
            </button>
          </div>

          {sourceMode === "github" ? (
            <div className="os-elevated p-4 space-y-3">
              <p className="text-xs text-[var(--text-muted)]">
                Supports public and private GitHub repositories (e.g.{" "}
                <code className="font-mono text-[var(--accent-primary)]">
                  https://github.com/owner/repo
                </code>
                ). Tokens are never saved or logged.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="github-repository-url"
                    className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Repository URL{" "}
                    <span className="text-[var(--status-error)]">*</span>
                  </label>
                  <input
                    id="github-repository-url"
                    type="url"
                    value={githubRepositoryUrl}
                    onChange={(e) => handleGitHubUrlChange(e.target.value)}
                    placeholder="https://github.com/owner/repository"
                    className="os-input px-3 py-2 text-sm font-mono"
                  />
                </div>
                <div>
                  <label
                    htmlFor="github-branch"
                    className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Branch or Tag (optional)
                  </label>
                  <input
                    id="github-branch"
                    type="text"
                    value={githubBranch}
                    onChange={(e) => setGithubBranch(e.target.value)}
                    placeholder="Default branch (e.g. main)"
                    className="os-input px-3 py-2 text-sm font-mono"
                  />
                </div>
                <div>
                  <label
                    htmlFor="github-token"
                    className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Access Token (private repos only)
                  </label>
                  <input
                    id="github-token"
                    type="password"
                    autoComplete="off"
                    value={githubToken}
                    onChange={(e) => setGithubToken(e.target.value)}
                    placeholder="Fine-grained token (Contents: read)"
                    className="os-input px-3 py-2 text-sm font-mono"
                  />
                </div>
              </div>

              {githubError && (
                <div
                  role="alert"
                  className="rounded-[var(--radius-btn-sm)] border border-rose-500/35 bg-[var(--status-error-tint)] px-3 py-2 text-xs font-mono text-rose-200 flex items-center gap-2"
                >
                  <AlertTriangle
                    className="h-4 w-4 shrink-0 text-[var(--status-error)]"
                    aria-hidden="true"
                  />
                  <span>{githubError}</span>
                </div>
              )}

              {submitting && githubStatus && (
                <div
                  role="status"
                  className="rounded-[var(--radius-btn-sm)] border border-emerald-500/30 bg-[var(--status-ok-tint)] px-3 py-2 text-xs font-mono text-emerald-200 flex items-center gap-2"
                >
                  <Loader2
                    className="h-4 w-4 animate-spin shrink-0 text-[var(--status-ok)]"
                    aria-hidden="true"
                  />
                  <span>{githubStatus}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="os-elevated p-4 space-y-3">
              <div className="rounded-[var(--radius-media)] border border-dashed border-[var(--border-strong)] hover:border-[var(--accent-primary)]/60 bg-[var(--bg-surface)] p-6 text-center transition">
                <input
                  id="zip-upload-input"
                  type="file"
                  accept=".zip"
                  onChange={(e) => handleZipChange(e.target.files?.[0] || null)}
                  className="sr-only"
                />
                <label
                  htmlFor="zip-upload-input"
                  className="cursor-pointer flex flex-col items-center"
                >
                  <Upload
                    className="h-7 w-7 text-[var(--accent-primary)] mb-2"
                    aria-hidden="true"
                  />
                  <span className="font-medium text-sm text-[var(--text-primary)]">
                    {subZipFile
                      ? `Selected: ${subZipFile.name} (${(subZipFile.size / 1024).toFixed(1)} KB)`
                      : "Choose a .zip source archive from your computer"}
                  </span>
                  <span className="text-xs text-[var(--text-muted)] mt-1.5">
                    Max {systemSettings?.max_zip_size_mb || 500} MB · Checked for path traversal and symlink escapes
                  </span>
                </label>
              </div>
              {subZipFile && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleZipChange(null)}
                    className="os-btn os-btn-secondary os-btn-sm text-xs"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    Remove selected file
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Single Primary CTA */}
        <div className="flex justify-end pt-1">
          <button
            type="submit"
            disabled={!canSubmit}
            className="os-btn os-btn-primary px-6"
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            )}
            {submitting ? "Running Security Scan..." : "Run Security Scan"}
          </button>
        </div>
      </form>

      {/* Right Column: Live Backend Scan Terminal */}
      <div>
        <LiveScanTerminal
          logs={terminalLogs}
          status={terminalStatus}
          elapsedSeconds={terminalElapsed}
          completedAssessment={terminalResult}
          errorMessage={terminalError}
          onClear={onClearTerminal}
          onViewReport={onViewReport}
        />
      </div>
    </div>
  );
}
