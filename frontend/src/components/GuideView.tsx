"use client";

import React from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Database,
  FileText,
  HelpCircle,
  Info,
  Layers,
  Package,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import type { SystemSettings } from "@/lib/api";

interface GuideViewProps {
  systemSettings: SystemSettings | null;
}

export default function GuideView({ systemSettings }: GuideViewProps) {
  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Hero Banner */}
      <div className="os-card p-8">
        <div className="flex flex-wrap items-center gap-4">
          <div className="w-12 h-12 rounded-[var(--radius-media)] bg-[var(--bg-surface-2)] border border-[var(--border-strong)] flex items-center justify-center shrink-0 text-[var(--accent-primary)]">
            <ShieldCheck className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
              How CodeSecGates Works
            </h1>
            <p className="text-sm text-[var(--text-secondary)] mt-1 max-w-2xl leading-relaxed">
              Scan GitHub repositories or source ZIPs for dependency CVEs, leaked credentials, unsafe code, malicious packages, and registry typosquatting before deployment.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-6 pt-6 border-t border-[var(--border-subtle)] text-center">
          <div className="os-elevated p-3">
            <div className="font-mono font-semibold text-xs text-emerald-300">
              Aqua Trivy
            </div>
            <div className="text-[11px] text-[var(--text-muted)] mt-1">
              SCA &amp; Config
            </div>
          </div>
          <div className="os-elevated p-3">
            <div className="font-mono font-semibold text-xs text-rose-300">
              Gitleaks
            </div>
            <div className="text-[11px] text-[var(--text-muted)] mt-1">
              Secrets
            </div>
          </div>
          <div className="os-elevated p-3">
            <div className="font-mono font-semibold text-xs text-amber-300">
              Semgrep
            </div>
            <div className="text-[11px] text-[var(--text-muted)] mt-1">
              OWASP Top 10
            </div>
          </div>
          <div className="os-elevated p-3">
            <div className="font-mono font-semibold text-xs text-purple-300">
              OSV-Scanner
            </div>
            <div className="text-[11px] text-[var(--text-muted)] mt-1">
              MAL-* Malware
            </div>
          </div>
          <div className="os-elevated p-3">
            <div className="font-mono font-semibold text-xs text-orange-300">
              GuardDog
            </div>
            <div className="text-[11px] text-[var(--text-muted)] mt-1">
              Supply-Chain
            </div>
          </div>
          <div className="os-elevated p-3">
            <div className="font-mono font-semibold text-xs text-[var(--accent-primary)]">
              Registry Intel
            </div>
            <div className="text-[11px] text-[var(--text-muted)] mt-1">
              Typosquatting
            </div>
          </div>
        </div>
      </div>

      {/* Section 1: What CodeSecGates Checks */}
      <div className="os-card p-6 space-y-4">
        <h2 className="text-base font-semibold tracking-[-0.02em] text-[var(--text-primary)] flex items-center gap-2">
          <Info className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
          1. What CodeSecGates Checks
        </h2>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          Internal tools built quickly or with AI coding assistants often ship with credentials left in source files, vulnerable or typosquatted dependencies, or unsafe execution calls.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="os-elevated border-rose-500/25 p-4 space-y-2">
            <div className="font-semibold text-sm text-rose-300 flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-[var(--status-error)]" aria-hidden="true" />
              Credential Leakage
            </div>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              API keys, GitHub tokens, database connection strings, and private keys committed into source files.
            </p>
          </div>
          <div className="os-elevated border-amber-500/25 p-4 space-y-2">
            <div className="font-semibold text-sm text-amber-300 flex items-center gap-2">
              <Package className="h-4 w-4 text-[var(--status-warn)]" aria-hidden="true" />
              Vulnerable Dependencies (CVEs)
            </div>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              Outdated libraries, malicious install scripts, or typosquatted packages carrying known CVEs.
            </p>
          </div>
          <div className="os-elevated border-[var(--border-accent)] p-4 space-y-2">
            <div className="font-semibold text-sm text-[var(--accent-primary)] flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              Unsafe Code Patterns (SAST)
            </div>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              Unsafe calls such as{" "}
              <code className="font-mono text-[var(--accent-primary)]">eval()</code>,{" "}
              <code className="font-mono text-[var(--accent-primary)]">os.system()</code>, SQL injection, or path traversal bugs.
            </p>
          </div>
        </div>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          CodeSecGates scans each repository or archive before release, streams command output live to the terminal, and saves reports alongside a SHA-256 audit log.
        </p>
      </div>

      {/* Section 2: Scanners */}
      <div className="os-card p-6 space-y-4">
        <h2 className="text-base font-semibold tracking-[-0.02em] text-[var(--text-primary)] flex items-center gap-2">
          <Cpu className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
          2. Scanners and Registry Checks
        </h2>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          CodeSecGates runs five CLI security tools and live package registry lookups concurrently inside an isolated server workspace:
        </p>

        <div className="space-y-3">
          <div className="os-elevated p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
                <h3 className="font-semibold text-sm text-[var(--text-primary)]">
                  Aqua Trivy (v
                  {systemSettings?.trivy_version &&
                  systemSettings.trivy_version !== "not-installed"
                    ? systemSettings.trivy_version
                    : "0.76.2"}
                  )
                </h3>
                <span className="rounded-full bg-[var(--accent-tint)] border border-[var(--border-accent)] px-2.5 py-0.5 text-[11px] font-mono text-[var(--accent-primary)]">
                  SCA &amp; Config Audit
                </span>
              </div>
              <span className="text-xs font-mono text-[var(--text-muted)]">
                By Aqua Security
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Inspects dependency manifests (
              <code className="font-mono text-[var(--text-code)]">requirements.txt</code>,{" "}
              <code className="font-mono text-[var(--text-code)]">package.json</code>,{" "}
              <code className="font-mono text-[var(--text-code)]">pom.xml</code>,{" "}
              <code className="font-mono text-[var(--text-code)]">go.mod</code>) against CVE advisories, and checks Dockerfiles and IaC templates for issues like containers running as{" "}
              <code className="font-mono text-[var(--text-code)]">root</code>.
            </p>
          </div>

          <div className="os-elevated p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--status-error)]" aria-hidden="true" />
                <h3 className="font-semibold text-sm text-[var(--text-primary)]">
                  Gitleaks (v
                  {systemSettings?.gitleaks_version &&
                  systemSettings.gitleaks_version !== "not-installed"
                    ? systemSettings.gitleaks_version
                    : "8.30.1"}
                  )
                </h3>
                <span className="rounded-full bg-[var(--status-error-tint)] border border-rose-500/30 px-2.5 py-0.5 text-[11px] font-mono text-rose-300">
                  Secret Detection &amp; Masking
                </span>
              </div>
              <span className="text-xs font-mono text-[var(--text-muted)]">
                By Zachary Rice
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Scans source trees against 160+ secret rules including AWS access keys, GitHub tokens, SSH/RSA private keys, OpenAI API keys, and database credentials.
            </p>
            <div className="rounded-[var(--radius-btn-sm)] bg-[var(--status-error-tint)] border border-rose-500/25 p-3 text-xs font-mono text-rose-200">
              Matched credential values are replaced with{" "}
              <code className="text-white">********************</code> before saving to the database, Evidence Vault, or live terminal logs.
            </div>
          </div>

          <div className="os-elevated p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--status-warn)]" aria-hidden="true" />
                <h3 className="font-semibold text-sm text-[var(--text-primary)]">
                  Semgrep SAST (v
                  {systemSettings?.semgrep_version &&
                  systemSettings.semgrep_version !== "not-installed"
                    ? systemSettings.semgrep_version
                    : "1.95.0"}
                  )
                </h3>
                <span className="rounded-full bg-[var(--status-warn-tint)] border border-amber-500/30 px-2.5 py-0.5 text-[11px] font-mono text-amber-300">
                  Static Code Analysis
                </span>
              </div>
              <span className="text-xs font-mono text-[var(--text-muted)]">
                By Semgrep / r2c
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Runs static code analysis across Python, JavaScript/TypeScript, Go, and Java using OWASP Top 10 rules to catch SQL injection, XSS, command injection, and weak cryptography.
            </p>
          </div>

          <div className="os-elevated p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-400" aria-hidden="true" />
                <h3 className="font-semibold text-sm text-[var(--text-primary)]">
                  Google OSV-Scanner (v
                  {systemSettings?.osv_version &&
                  systemSettings.osv_version !== "not-installed"
                    ? systemSettings.osv_version
                    : "2.7.1"}
                  )
                </h3>
                <span className="rounded-full bg-purple-500/15 border border-purple-500/30 px-2.5 py-0.5 text-[11px] font-mono text-purple-300">
                  OSV &amp; OpenSSF MAL-* Malware
                </span>
              </div>
              <span className="text-xs font-mono text-[var(--text-muted)]">
                By Google &amp; OpenSSF (Apache-2.0)
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Matches lockfiles and manifests against the OSV database, including OpenSSF Malicious Packages (
              <code className="font-mono text-[var(--text-code)]">MAL-*</code>). Any{" "}
              <code className="font-mono text-[var(--text-code)]">MAL-*</code> hit marks the package as{" "}
              <code className="font-mono text-[var(--text-code)]">Potentially Malicious Package</code> and blocks release.
            </p>
          </div>

          <div className="os-elevated p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-orange-400" aria-hidden="true" />
                <h3 className="font-semibold text-sm text-[var(--text-primary)]">
                  Datadog GuardDog (v
                  {systemSettings?.guarddog_version &&
                  systemSettings.guarddog_version !== "not-installed"
                    ? systemSettings.guarddog_version
                    : "3.2.0"}
                  )
                </h3>
                <span className="rounded-full bg-orange-500/15 border border-orange-500/30 px-2.5 py-0.5 text-[11px] font-mono text-orange-300">
                  PyPI &amp; npm Install-Script Inspection
                </span>
              </div>
              <span className="text-xs font-mono text-[var(--text-muted)]">
                By Datadog (Apache-2.0)
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Checks direct PyPI and npm manifest packages (up to 20 per scan with a 6-hour cache) for suspicious{" "}
              <code className="font-mono text-[var(--text-code)]">setup.py</code> or{" "}
              <code className="font-mono text-[var(--text-code)]">postinstall</code> scripts, hidden base64 payloads, and environment variable exfiltration.
            </p>
          </div>

          <div className="os-elevated p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--status-ok)]" aria-hidden="true" />
                <h3 className="font-semibold text-sm text-[var(--text-primary)]">
                  PyPI &amp; npm Registry Metadata Checker
                </h3>
                <span className="rounded-full bg-[var(--status-ok-tint)] border border-emerald-500/30 px-2.5 py-0.5 text-[11px] font-mono text-emerald-300">
                  Abandonment &amp; Typosquatting
                </span>
              </div>
              <span className="text-xs font-mono text-[var(--text-muted)]">
                Public Registry JSON API (6h Cache)
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Queries{" "}
              <code className="font-mono text-[var(--text-code)]">pypi.org</code> and{" "}
              <code className="font-mono text-[var(--text-code)]">registry.npmjs.org</code> to populate Last Release Date, Publisher Identity, and Maintainer Status. Packages inactive over 2 years are marked{" "}
              <code className="font-mono text-[var(--text-code)]">ABANDONED</code> (triggers review), deprecated packages are marked{" "}
              <code className="font-mono text-[var(--text-code)]">MAINTENANCE REVIEW</code>, and lookalike names (such as{" "}
              <code className="font-mono text-[var(--text-code)]">reqeusts</code> vs{" "}
              <code className="font-mono text-[var(--text-code)]">requests</code>) are marked{" "}
              <code className="font-mono text-[var(--text-code)]">Typosquatting Suspect</code> (blocks release).
            </p>
          </div>
        </div>
      </div>

      {/* Section 3: Pipeline */}
      <div className="os-card p-6 space-y-4">
        <h2 className="text-base font-semibold tracking-[-0.02em] text-[var(--text-primary)] flex items-center gap-2">
          <Layers className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
          3. Scanning Pipeline
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="os-elevated p-4 space-y-2">
            <div className="w-7 h-7 rounded-[var(--radius-code-btn)] bg-[var(--status-ok-tint)] border border-emerald-500/30 flex items-center justify-center font-mono font-semibold text-xs text-emerald-300">
              1
            </div>
            <h3 className="font-semibold text-sm text-[var(--text-primary)]">
              Source Intake
            </h3>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              Submit a public or private GitHub repository URL or upload a{" "}
              <code className="font-mono text-[var(--text-code)]">.zip</code> archive.
            </p>
          </div>

          <div className="os-elevated p-4 space-y-2">
            <div className="w-7 h-7 rounded-[var(--radius-code-btn)] bg-[var(--accent-tint)] border border-[var(--border-accent)] flex items-center justify-center font-mono font-semibold text-xs text-[var(--accent-primary)]">
              2
            </div>
            <h3 className="font-semibold text-sm text-[var(--text-primary)]">
              Gate &amp; Live Terminal
            </h3>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              CodeSecGates checks ZIP safety, runs all five scanners plus registry checks concurrently, and streams log lines to the terminal.
            </p>
          </div>

          <div className="os-elevated p-4 space-y-2">
            <div className="w-7 h-7 rounded-[var(--radius-code-btn)] bg-[var(--status-warn-tint)] border border-amber-500/30 flex items-center justify-center font-mono font-semibold text-xs text-amber-300">
              3
            </div>
            <h3 className="font-semibold text-sm text-[var(--text-primary)]">
              Risk Decision
            </h3>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              Consolidates findings into Passed, Needs Review, Blocked, or Scan Error based on severity and supply-chain rules.
            </p>
          </div>

          <div className="os-elevated p-4 space-y-2">
            <div className="w-7 h-7 rounded-[var(--radius-code-btn)] bg-purple-500/15 border border-purple-500/30 flex items-center justify-center font-mono font-semibold text-xs text-purple-300">
              4
            </div>
            <h3 className="font-semibold text-sm text-[var(--text-primary)]">
              Evidence Vault
            </h3>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              Writes standalone HTML and JSON reports, a file inventory CSV, and the SHA-256 audit log.
            </p>
          </div>
        </div>
      </div>

      {/* Section 4: Risk Decision Statuses */}
      <div className="os-card p-6 space-y-4">
        <h2 className="text-base font-semibold tracking-[-0.02em] text-[var(--text-primary)] flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-[var(--status-ok)]" aria-hidden="true" />
          4. Scan Result Statuses
        </h2>
        <div className="space-y-3 text-xs">
          <div className="rounded-[var(--radius-media)] bg-[var(--status-ok-tint)] border border-emerald-500/30 p-4 flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-[var(--status-ok)] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-semibold text-sm text-emerald-200">
                Passed (PASS-WITH-MANUAL-CHECKS)
              </h3>
              <p className="text-[var(--text-secondary)] mt-1 leading-relaxed">
                Zero critical vulnerabilities, zero leaked secrets, and no high-risk SAST findings. Ready for pilot or reviewer sign-off.
              </p>
            </div>
          </div>

          <div className="rounded-[var(--radius-media)] bg-[var(--status-warn-tint)] border border-amber-500/30 p-4 flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-[var(--status-warn)] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-semibold text-sm text-amber-200">
                Needs Review (REVIEW)
              </h3>
              <p className="text-[var(--text-secondary)] mt-1 leading-relaxed">
                Medium or High findings or abandoned packages require reviewer sign-off before production release.
              </p>
            </div>
          </div>

          <div className="rounded-[var(--radius-media)] bg-[var(--status-error-tint)] border border-rose-500/30 p-4 flex items-start gap-3">
            <XCircle className="h-5 w-5 text-[var(--status-error)] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-semibold text-sm text-rose-200">
                Blocked (REJECT)
              </h3>
              <p className="text-[var(--text-secondary)] mt-1 leading-relaxed">
                Triggered by exposed secrets, Critical CVEs, malicious or typosquatted packages, unsafe shell/eval calls, or ZIP path traversal. Fix the findings and re-scan.
              </p>
            </div>
          </div>

          <div className="os-elevated p-4 flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-[var(--text-muted)] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-semibold text-sm text-[var(--text-primary)]">
                Scan Error (SCAN-ERROR)
              </h3>
              <p className="text-[var(--text-secondary)] mt-1 leading-relaxed">
                The scan could not finish because the archive was invalid, the GitHub URL was unreachable, the private token failed, or a required scanner binary was missing.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 5: Usage Guide */}
      <div className="os-card p-6 space-y-4">
        <h2 className="text-base font-semibold tracking-[-0.02em] text-[var(--text-primary)] flex items-center gap-2">
          <FileText className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
          5. Usage Guide
        </h2>

        <div className="space-y-3 text-xs">
          <div className="os-elevated p-4 space-y-2">
            <h3 className="font-semibold text-sm text-[var(--text-primary)]">
              Running a Scan
            </h3>
            <ol className="list-decimal list-inside space-y-1.5 text-[var(--text-secondary)] leading-relaxed">
              <li>
                Click <strong>New Scan</strong> and paste a GitHub URL or choose a{" "}
                <code className="font-mono text-[var(--accent-primary)]">.zip</code> file (Project Name auto-fills).
              </li>
              <li>
                Click <strong>Run Security Scan</strong>, watch output in the Live Backend Terminal, and open the finished report.
              </li>
            </ol>
          </div>

          <div className="os-elevated p-4 space-y-2">
            <h3 className="font-semibold text-sm text-[var(--text-primary)]">
              Downloading Reports and Deleting Data
            </h3>
            <ol className="list-decimal list-inside space-y-1.5 text-[var(--text-secondary)] leading-relaxed">
              <li>
                Open <strong>Results</strong> to download the offline HTML report or full Evidence Vault (.zip).
              </li>
              <li>
                Administrators can delete single assessments from Results, delete entire applications from <strong>Inventory</strong>, or purge scan history from <strong>Admin &amp; Audit</strong>.
              </li>
            </ol>
          </div>
        </div>
      </div>

      {/* Section 6: Stack */}
      <div className="os-card p-6 space-y-4">
        <h2 className="text-base font-semibold tracking-[-0.02em] text-[var(--text-primary)] flex items-center gap-2">
          <Database className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
          6. Technical Stack
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="os-elevated p-4 space-y-2">
            <h3 className="font-semibold text-sm text-[var(--status-ok)]">
              Backend
            </h3>
            <ul className="list-disc list-inside space-y-1.5 text-[var(--text-secondary)]">
              <li>Framework: FastAPI (Python 3.12)</li>
              <li>Database: PostgreSQL 16 with SQLAlchemy 2.0 and Pydantic v2</li>
              <li>Auth: JWT bearer tokens with Admin, Security Reviewer, IT Reviewer, and Citizen Developer roles</li>
              <li>Audit log: database SHA-256 hash chain</li>
            </ul>
          </div>

          <div className="os-elevated p-4 space-y-2">
            <h3 className="font-semibold text-sm text-[var(--accent-primary)]">
              Frontend &amp; Streaming
            </h3>
            <ul className="list-disc list-inside space-y-1.5 text-[var(--text-secondary)]">
              <li>Framework: Next.js 16 (App Router) and React 19</li>
              <li>Styling: Tailwind CSS &amp; Obsidian Slate Design System</li>
              <li>Streaming: NDJSON directly to port 8003 over CORS to avoid proxy timeouts</li>
              <li>
                Bindings: ports 3003 (UI) and 8003 (API) on{" "}
                <code className="font-mono text-[var(--accent-primary)]">0.0.0.0</code> for LAN access
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Section 7: FAQ */}
      <div className="os-card p-6 space-y-4">
        <h2 className="text-base font-semibold tracking-[-0.02em] text-[var(--text-primary)] flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
          7. Frequently Asked Questions
        </h2>
        <div className="space-y-3 text-xs">
          <div className="os-elevated p-4 space-y-1.5">
            <h3 className="font-semibold text-sm text-[var(--text-primary)]">
              Are extracted source files kept on disk?
            </h3>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              No. CodeSecGates unpacks source files into a temporary directory during the scan and deletes them once scanning finishes. Only metadata, HTML/JSON reports, and the Evidence Vault zip stay on disk.
            </p>
          </div>

          <div className="os-elevated p-4 space-y-1.5">
            <h3 className="font-semibold text-sm text-[var(--text-primary)]">
              How are leaked keys handled if a scan finds them?
            </h3>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              The Gitleaks adapter masks matched secret values as{" "}
              <code className="font-mono text-[var(--status-ok)]">********************</code> before inserting database rows, writing Evidence Vault files, or sending API responses.
            </p>
          </div>

          <div className="os-elevated p-4 space-y-1.5">
            <h3 className="font-semibold text-sm text-[var(--text-primary)]">
              Can teammates open CodeSecGates over the local network (LAN)?
            </h3>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              Yes. Both services bind to{" "}
              <code className="font-mono text-[var(--accent-primary)]">0.0.0.0</code> with LAN CORS enabled, so teammates can reach the portal via your host IP on port{" "}
              <code className="font-mono text-[var(--accent-primary)]">3003</code>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
