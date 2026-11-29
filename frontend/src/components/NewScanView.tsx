"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  ChevronDown,
  FileArchive,
  GitBranch,
  Loader2,
  Settings,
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

const AI_TOOLS = [
  "Cursor",
  "Claude",
  "ChatGPT",
  "Microsoft Copilot",
  "Gemini",
  "Lovable",
  "Bolt",
  "Replit",
  "Claude + Lovable",
  "Bolt + ChatGPT",
  "Traditional / No AI",
];

const EXTERNAL_CONNECTION_OPTIONS = [
  "SharePoint",
  "OneDrive",
  "SAP",
  "Database",
  "External API",
  "Internal REST API",
];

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
  subDept: string;
  setSubDept: (val: string) => void;
  subBizOwner: string;
  setSubBizOwner: (val: string) => void;
  subTechOwner: string;
  setSubTechOwner: (val: string) => void;
  subDesc: string;
  setSubDesc: (val: string) => void;
  subAiTool: string;
  setSubAiTool: (val: string) => void;
  subAppType: string;
  setSubAppType: (val: string) => void;
  subDataClass: string;
  setSubDataClass: (val: string) => void;
  subConns: string[];
  setSubConns: React.Dispatch<React.SetStateAction<string[]>>;
  subUsers: number;
  setSubUsers: (val: number) => void;
  subAdminPriv: boolean;
  setSubAdminPriv: (val: boolean) => void;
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
  subDept,
  setSubDept,
  subBizOwner,
  setSubBizOwner,
  subTechOwner,
  setSubTechOwner,
  subDesc,
  setSubDesc,
  subAiTool,
  setSubAiTool,
  subAppType,
  setSubAppType,
  subDataClass,
  setSubDataClass,
  subConns,
  setSubConns,
  subUsers,
  setSubUsers,
  subAdminPriv,
  setSubAdminPriv,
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
  const [showDetails, setShowDetails] = useState(false);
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
        className="lg:col-span-2 pixel-card p-6 space-y-5"
      >
        <div className="border-b-2 border-slate-200 dark:border-slate-800 pb-4">
          <h2 className="font-mono font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
            <FileArchive className="h-5 w-5 text-emerald-400" aria-hidden="true" />
            New Code Scan
          </h2>
          <p className="text-xs font-mono text-slate-600 dark:text-slate-400 mt-1">
            Scan a GitHub repository or a local .zip archive inside an isolated workspace.
          </p>
        </div>

        {/* Project Name & Version */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label
              htmlFor="scan-project-name"
              className="block font-mono font-semibold text-xs uppercase text-slate-800 dark:text-slate-200 mb-1.5"
            >
              Project Name <span className="text-rose-400">*</span>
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
              className="pixel-input w-full px-3 py-2 text-xs placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-emerald-400/70"
            />
          </div>
          <div>
            <label
              htmlFor="scan-project-version"
              className="block font-mono font-semibold text-xs uppercase text-slate-800 dark:text-slate-200 mb-1.5"
            >
              Version <span className="text-rose-400">*</span>
            </label>
            <input
              id="scan-project-version"
              type="text"
              required
              value={subVersion}
              onChange={(e) => setSubVersion(e.target.value)}
              className="pixel-input w-full px-3 py-2 text-xs focus-visible:ring-2 focus-visible:ring-emerald-400/70"
            />
          </div>
        </div>

        {/* Segmented Source Switcher */}
        <div className="space-y-3">
          <div
            role="tablist"
            aria-label="Scan source type"
            className="inline-grid grid-cols-2 rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-300 dark:border-slate-700 p-1 w-full sm:w-auto shadow-[2px_2px_0_0_#cbd5e1] dark:shadow-pixel-sm"
          >
            <button
              type="button"
              role="tab"
              aria-selected={sourceMode === "github"}
              onClick={() => setSourceMode("github")}
              className={`inline-flex items-center justify-center gap-2 rounded-none px-4 py-2 font-mono font-semibold text-xs uppercase transition focus-visible:ring-2 focus-visible:ring-emerald-400${
                sourceMode === "github"
                  ? "bg-emerald-500 text-slate-950 font-bold"
                  : "text-slate-300 hover:text-white"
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
              className={`inline-flex items-center justify-center gap-2 rounded-none px-4 py-2 font-mono font-semibold text-xs uppercase transition focus-visible:ring-2 focus-visible:ring-emerald-400${
                sourceMode === "zip"
                  ? "bg-emerald-500 text-slate-950 font-bold"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              Upload .ZIP Archive
            </button>
          </div>

          {sourceMode === "github" ? (
            <div className="rounded-none border-2 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/80 p-4 space-y-3">
              <p className="text-xs font-mono text-slate-600 dark:text-slate-400">
                Supports public and private GitHub repositories (e.g.{" "}
                <code className="text-emerald-700 dark:text-emerald-300">https://github.com/owner/repo</code>). Tokens are never saved or logged.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="github-repository-url"
                    className="mb-1.5 block font-mono font-semibold text-xs uppercase text-slate-800 dark:text-slate-200"
                  >
                    Repository URL <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="github-repository-url"
                    type="url"
                    value={githubRepositoryUrl}
                    onChange={(e) => handleGitHubUrlChange(e.target.value)}
                    placeholder="https://github.com/owner/repository"
                    className="pixel-input w-full px-3 py-2 text-xs placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-emerald-400/70"
                  />
                </div>
                <div>
                  <label
                    htmlFor="github-branch"
                    className="mb-1.5 block font-mono font-semibold text-xs uppercase text-slate-800 dark:text-slate-200"
                  >
                    Branch or Tag (optional)
                  </label>
                  <input
                    id="github-branch"
                    type="text"
                    value={githubBranch}
                    onChange={(e) => setGithubBranch(e.target.value)}
                    placeholder="Default branch (e.g. main)"
                    className="pixel-input w-full px-3 py-2 text-xs placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-emerald-400/70"
                  />
                </div>
                <div>
                  <label
                    htmlFor="github-token"
                    className="mb-1.5 block font-mono font-semibold text-xs uppercase text-slate-800 dark:text-slate-200"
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
                    className="pixel-input w-full px-3 py-2 text-xs placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-emerald-400/70"
                  />
                </div>
              </div>

              {githubError && (
                <div
                  role="alert"
                  className="rounded-none border-2 border-rose-500/70 bg-rose-950/50 px-3 py-2 text-xs font-mono text-rose-900 dark:text-rose-200 flex items-center gap-2"
                >
                  <AlertTriangle className="h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                  <span>{githubError}</span>
                </div>
              )}

              {submitting && githubStatus && (
                <div
                  role="status"
                  className="rounded-none border-2 border-emerald-500/70 bg-emerald-950/50 px-3 py-2 text-xs font-mono text-emerald-900 dark:text-emerald-200 flex items-center gap-2"
                >
                  <Loader2 className="h-4 w-4 animate-spin shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>{githubStatus}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-none border-2 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/80 p-4 space-y-3">
              <div className="rounded-none border-2 border-dashed border-slate-300 dark:border-slate-600 hover:border-emerald-400 bg-slate-100 dark:bg-slate-900/60 p-6 text-center transition">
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
                  <Upload className="h-7 w-7 text-emerald-400 mb-2" aria-hidden="true" />
                  <span className="font-mono font-semibold text-xs text-slate-900 dark:text-white">
                    {subZipFile
                      ? `Selected: ${subZipFile.name} (${(subZipFile.size / 1024).toFixed(1)} KB)`
                      : "Choose a .zip source archive from your computer"}
                  </span>
                  <span className="text-xs font-mono text-slate-600 dark:text-slate-400 mt-1.5">
                    Max {systemSettings?.max_zip_size_mb || 500} MB · Checked for path traversal and symlink escapes
                  </span>
                </label>
              </div>
              {subZipFile && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleZipChange(null)}
                    className="inline-flex items-center gap-1 font-mono font-semibold text-xs uppercase text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-none border border-slate-300 dark:border-slate-700 px-2 py-1"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    Remove selected file
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Shared Collapsible Application Metadata */}
        <div className="rounded-none border-2 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 overflow-hidden">
          <button
            type="button"
            aria-expanded={showDetails}
            onClick={() => setShowDetails(!showDetails)}
            className="w-full flex items-center justify-between p-3.5 font-mono font-semibold text-xs uppercase text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-900/60 transition focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <span className="flex items-center gap-2">
              <Settings className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>Application Details (Optional)</span>
            </span>
            <span className="flex items-center gap-1.5 font-mono text-xs normal-case text-slate-600 dark:text-slate-400">
              <span>{showDetails ? "Hide" : "Owner, department & data class"}</span>
              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 transition-transform${
                  showDetails ? "rotate-180" : ""
                }`}
              />
            </span>
          </button>

          {showDetails && (
            <div className="p-4 pt-3 border-t-2 border-slate-200 dark:border-slate-800 space-y-4 bg-slate-50 dark:bg-slate-900/50">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="app-department"
                    className="block font-mono font-semibold text-xs uppercase text-slate-800 dark:text-slate-200 mb-1"
                  >
                    Department
                  </label>
                  <input
                    id="app-department"
                    type="text"
                    value={subDept}
                    onChange={(e) => setSubDept(e.target.value)}
                    placeholder="e.g. Engineering"
                    className="pixel-input w-full px-3 py-2 text-xs placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-emerald-400/70"
                  />
                </div>
                <div>
                  <label
                    htmlFor="app-biz-owner"
                    className="block font-mono font-semibold text-xs uppercase text-slate-800 dark:text-slate-200 mb-1"
                  >
                    Business Owner
                  </label>
                  <input
                    id="app-biz-owner"
                    type="text"
                    value={subBizOwner}
                    onChange={(e) => setSubBizOwner(e.target.value)}
                    placeholder="Team or lead name"
                    className="pixel-input w-full px-3 py-2 text-xs placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-emerald-400/70"
                  />
                </div>
                <div>
                  <label
                    htmlFor="app-tech-owner"
                    className="block font-mono font-semibold text-xs uppercase text-slate-800 dark:text-slate-200 mb-1"
                  >
                    Technical Owner
                  </label>
                  <input
                    id="app-tech-owner"
                    type="text"
                    value={subTechOwner}
                    onChange={(e) => setSubTechOwner(e.target.value)}
                    placeholder="Developer or maintainer"
                    className="pixel-input w-full px-3 py-2 text-xs placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-emerald-400/70"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="app-description"
                  className="block font-mono font-semibold text-xs uppercase text-slate-800 dark:text-slate-200 mb-1"
                >
                  Description
                </label>
                <textarea
                  id="app-description"
                  rows={2}
                  value={subDesc}
                  onChange={(e) => setSubDesc(e.target.value)}
                  placeholder="Short summary of what this application does"
                  className="pixel-input w-full px-3 py-2 text-xs placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-emerald-400/70"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="app-ai-tool"
                    className="block font-mono font-semibold text-xs uppercase text-slate-800 dark:text-slate-200 mb-1"
                  >
                    AI Development Tool
                  </label>
                  <select
                    id="app-ai-tool"
                    value={subAiTool}
                    onChange={(e) => setSubAiTool(e.target.value)}
                    className="pixel-input w-full px-3 py-2 text-xs focus-visible:ring-2 focus-visible:ring-emerald-400/70"
                  >
                    {AI_TOOLS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="app-type"
                    className="block font-mono font-semibold text-xs uppercase text-slate-800 dark:text-slate-200 mb-1"
                  >
                    Application Type
                  </label>
                  <select
                    id="app-type"
                    value={subAppType}
                    onChange={(e) => setSubAppType(e.target.value)}
                    className="pixel-input w-full px-3 py-2 text-xs focus-visible:ring-2 focus-visible:ring-emerald-400/70"
                  >
                    <option>Internal Web Application</option>
                    <option>Automation Script / CLI</option>
                    <option>Background Service / Agent</option>
                    <option>Desktop Executable (.exe / .msi)</option>
                    <option>Data Pipeline / Connector</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="app-data-class"
                    className="block font-mono font-semibold text-xs uppercase text-slate-800 dark:text-slate-200 mb-1"
                  >
                    Data Classification
                  </label>
                  <select
                    id="app-data-class"
                    value={subDataClass}
                    onChange={(e) => setSubDataClass(e.target.value)}
                    className="pixel-input w-full px-3 py-2 text-xs focus-visible:ring-2 focus-visible:ring-emerald-400/70"
                  >
                    <option>Public</option>
                    <option>Internal</option>
                    <option>Confidential</option>
                    <option>Restricted / Personal Data</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                <div className="sm:col-span-2">
                  <span className="block font-mono font-semibold text-xs uppercase text-slate-800 dark:text-slate-200 mb-1.5">
                    External Connections
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {EXTERNAL_CONNECTION_OPTIONS.map((conn) => {
                      const checked = subConns.includes(conn);
                      return (
                        <button
                          type="button"
                          key={conn}
                          aria-pressed={checked}
                          onClick={() =>
                            setSubConns((prev) =>
                              prev.includes(conn)
                                ? prev.filter((c) => c !== conn)
                                : [...prev, conn]
                            )
                          }
                          className={`px-2.5 py-1.5 rounded-none text-xs font-mono border-2 transition focus-visible:ring-2 focus-visible:ring-emerald-400${
                            checked
                              ? "bg-emerald-950/70 border-emerald-400 text-emerald-200"
                              : "bg-slate-950 border-slate-700 text-slate-300 hover:text-white"
                          }`}
                        >
                          {checked ? "✓ " : "+ "}
                          {conn}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <div>
                    <label
                      htmlFor="app-expected-users"
                      className="block font-mono font-semibold text-xs uppercase text-slate-800 dark:text-slate-200 mb-1"
                    >
                      Expected Users
                    </label>
                    <input
                      id="app-expected-users"
                      type="number"
                      min={1}
                      value={subUsers}
                      onChange={(e) =>
                        setSubUsers(parseInt(e.target.value || "1", 10))
                      }
                      className="pixel-input w-full px-3 py-1.5 text-xs focus-visible:ring-2 focus-visible:ring-emerald-400/70"
                    />
                  </div>
                  <label
                    htmlFor="app-admin-priv"
                    className="flex items-center gap-2 text-xs font-mono text-slate-800 dark:text-slate-200 cursor-pointer pt-1"
                  >
                    <input
                      id="app-admin-priv"
                      type="checkbox"
                      checked={subAdminPriv}
                      onChange={(e) => setSubAdminPriv(e.target.checked)}
                      className="rounded-none border-2 border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-950 text-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-400"
                    />
                    <span>Requires Admin Privileges</span>
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Single Primary CTA */}
        <div className="flex justify-end pt-1">
          <button
            type="submit"
            disabled={!canSubmit}
            className="pixel-btn inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 border-emerald-300 disabled:opacity-50 px-6 py-2.5 text-xs text-slate-950 shadow-[2px_2px_0_0_#cbd5e1] dark:shadow-pixel-sm focus-visible:ring-2 focus-visible:ring-emerald-300"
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
