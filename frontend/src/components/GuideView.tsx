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
  XCircle,
} from "lucide-react";
import { PixelShieldLogo } from "@/components/PixelIcons";
import type { SystemSettings } from "@/lib/api";

interface GuideViewProps {
  systemSettings: SystemSettings | null;
}

export default function GuideView({ systemSettings }: GuideViewProps) {
  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      {/* Hero Banner */}
      <div className="rounded-none border-2 border-emerald-500/60 bg-white dark:bg-[#0b1120] p-8 shadow-pixel-emerald">
        <div className="flex flex-wrap items-center gap-4">
          <div className="w-12 h-12 rounded-none bg-emerald-50 dark:bg-emerald-950/70 border-2 border-emerald-400 flex items-center justify-center shrink-0 shadow-[2px_2px_0_0_#cbd5e1] dark:shadow-pixel-sm">
            <PixelShieldLogo className="h-7 w-7" />
          </div>
          <div>
            <h1 className="font-pixel text-xl uppercase tracking-wider text-slate-900 dark:text-white">
              How CodeSecGates Works
            </h1>
            <p className="text-xs font-mono text-slate-700 dark:text-slate-300 mt-1.5 max-w-2xl leading-relaxed">
              Scan GitHub repositories or source ZIPs for dependency CVEs, leaked credentials, unsafe code, malicious packages, and registry typosquatting before deployment.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-6 pt-6 border-t-2 border-slate-200 dark:border-slate-800 text-center">
          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-3">
            <div className="font-mono font-semibold text-xs text-emerald-700 dark:text-emerald-300">Aqua Trivy</div>
            <div className="text-xs font-mono text-slate-600 dark:text-slate-400 mt-1">SCA &amp; Config</div>
          </div>
          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-3">
            <div className="font-mono font-semibold text-xs text-rose-700 dark:text-rose-300">Gitleaks</div>
            <div className="text-xs font-mono text-slate-600 dark:text-slate-400 mt-1">Secrets</div>
          </div>
          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-3">
            <div className="font-mono font-semibold text-xs text-amber-700 dark:text-amber-300">Semgrep</div>
            <div className="text-xs font-mono text-slate-600 dark:text-slate-400 mt-1">OWASP Top 10</div>
          </div>
          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-3">
            <div className="font-mono font-semibold text-xs text-purple-700 dark:text-purple-300">OSV-Scanner</div>
            <div className="text-xs font-mono text-slate-600 dark:text-slate-400 mt-1">MAL-* Malware</div>
          </div>
          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-3">
            <div className="font-mono font-semibold text-xs text-orange-300">GuardDog</div>
            <div className="text-xs font-mono text-slate-600 dark:text-slate-400 mt-1">Supply-Chain</div>
          </div>
          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-3">
            <div className="font-mono font-semibold text-xs text-sky-700 dark:text-sky-300">Registry Intel</div>
            <div className="text-xs font-mono text-slate-600 dark:text-slate-400 mt-1">Typosquatting</div>
          </div>
        </div>
      </div>

      {/* Section 1: What CodeSecGates Checks */}
      <div className="pixel-card p-6 space-y-4">
        <h2 className="font-mono font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
          <Info className="h-5 w-5 text-emerald-400" aria-hidden="true" />
          1. What CodeSecGates Checks
        </h2>
        <p className="text-xs font-mono text-slate-700 dark:text-slate-300 leading-relaxed">
          Internal tools built quickly or with AI coding assistants often ship with credentials left in source files, vulnerable or typosquatted dependencies, or unsafe execution calls.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-rose-800/70 p-4 space-y-1.5">
            <div className="font-mono font-semibold text-xs text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
              <ShieldAlert className="h-4 w-4 text-rose-400" aria-hidden="true" />
              Credential Leakage
            </div>
            <p className="text-slate-700 dark:text-slate-300 font-mono text-xs leading-relaxed">
              API keys, GitHub tokens, database connection strings, and private keys committed into source files.
            </p>
          </div>
          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-amber-800/70 p-4 space-y-1.5">
            <div className="font-mono font-semibold text-xs text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
              <Package className="h-4 w-4 text-amber-400" aria-hidden="true" />
              Vulnerable Dependencies (CVEs)
            </div>
            <p className="text-slate-700 dark:text-slate-300 font-mono text-xs leading-relaxed">
              Outdated libraries, malicious install scripts, or typosquatted packages carrying known CVEs.
            </p>
          </div>
          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-sky-800/70 p-4 space-y-1.5">
            <div className="font-mono font-semibold text-xs text-sky-700 dark:text-sky-300 flex items-center gap-1.5">
              <AlertTriangle className="h-4 w-4 text-sky-400" aria-hidden="true" />
              Unsafe Code Patterns (SAST)
            </div>
            <p className="text-slate-700 dark:text-slate-300 font-mono text-xs leading-relaxed">
              Unsafe calls such as <code className="text-sky-700 dark:text-sky-300">eval()</code>, <code className="text-sky-700 dark:text-sky-300">os.system()</code>, SQL injection, or path traversal bugs.
            </p>
          </div>
        </div>
        <p className="text-xs font-mono text-slate-700 dark:text-slate-300 leading-relaxed">
          CodeSecGates scans each repository or archive before release, streams command output live to the terminal, and saves reports alongside a SHA-256 audit log.
        </p>
      </div>

      {/* Section 2: Scanners */}
      <div className="pixel-card p-6 space-y-4">
        <h2 className="font-mono font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
          <Cpu className="h-5 w-5 text-emerald-400" aria-hidden="true" />
          2. Scanners and Registry Checks
        </h2>
        <p className="text-xs font-mono text-slate-700 dark:text-slate-300 leading-relaxed">
          CodeSecGates runs five CLI security tools and live package registry lookups concurrently inside an isolated server workspace:
        </p>

        <div className="space-y-4">
          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-none bg-sky-400" aria-hidden="true" />
                <h3 className="font-mono font-semibold text-xs text-slate-900 dark:text-white">
                  Aqua Trivy (v{systemSettings?.trivy_version && systemSettings.trivy_version !== "not-installed" ? systemSettings.trivy_version : "0.76.2"})
                </h3>
                <span className="rounded-none bg-sky-950 border border-sky-700 px-2 py-0.5 text-xs font-mono text-sky-900 dark:text-sky-200">
                  SCA &amp; Config Audit
                </span>
              </div>
              <span className="text-xs font-mono text-slate-600 dark:text-slate-400">By Aqua Security</span>
            </div>
            <p className="text-xs font-mono text-slate-700 dark:text-slate-300 leading-relaxed">
              Inspects dependency manifests (<code className="text-slate-800 dark:text-slate-200">requirements.txt</code>, <code className="text-slate-800 dark:text-slate-200">package.json</code>, <code className="text-slate-800 dark:text-slate-200">pom.xml</code>, <code className="text-slate-800 dark:text-slate-200">go.mod</code>) against CVE advisories, and checks Dockerfiles and IaC templates for issues like containers running as <code className="text-slate-800 dark:text-slate-200">root</code>.
            </p>
          </div>

          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-none bg-rose-400" aria-hidden="true" />
                <h3 className="font-mono font-semibold text-xs text-slate-900 dark:text-white">
                  Gitleaks (v{systemSettings?.gitleaks_version && systemSettings.gitleaks_version !== "not-installed" ? systemSettings.gitleaks_version : "8.30.1"})
                </h3>
                <span className="rounded-none bg-rose-50 dark:bg-rose-950 border border-rose-700 px-2 py-0.5 text-xs font-mono text-rose-900 dark:text-rose-200">
                  Secret Detection &amp; Masking
                </span>
              </div>
              <span className="text-xs font-mono text-slate-600 dark:text-slate-400">By Zachary Rice</span>
            </div>
            <p className="text-xs font-mono text-slate-700 dark:text-slate-300 leading-relaxed">
              Scans source trees against 160+ secret rules including AWS access keys, GitHub tokens, SSH/RSA private keys, OpenAI API keys, and database credentials.
            </p>
            <div className="rounded-none bg-rose-950/40 border-2 border-rose-800/70 p-3 text-xs font-mono text-rose-900 dark:text-rose-200">
              Matched credential values are replaced with <code className="text-slate-900 dark:text-white">********************</code> before saving to the database, Evidence Vault, or live terminal logs.
            </div>
          </div>

          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-none bg-amber-400" aria-hidden="true" />
                <h3 className="font-mono font-semibold text-xs text-slate-900 dark:text-white">
                  Semgrep SAST (v{systemSettings?.semgrep_version && systemSettings.semgrep_version !== "not-installed" ? systemSettings.semgrep_version : "1.95.0"})
                </h3>
                <span className="rounded-none bg-amber-950 border border-amber-700 px-2 py-0.5 text-xs font-mono text-amber-900 dark:text-amber-200">
                  Static Code Analysis
                </span>
              </div>
              <span className="text-xs font-mono text-slate-600 dark:text-slate-400">By Semgrep / r2c</span>
            </div>
            <p className="text-xs font-mono text-slate-700 dark:text-slate-300 leading-relaxed">
              Runs static code analysis across Python, JavaScript/TypeScript, Go, and Java using OWASP Top 10 rules to catch SQL injection, XSS, command injection, and weak cryptography.
            </p>
          </div>

          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-none bg-purple-400" aria-hidden="true" />
                <h3 className="font-mono font-semibold text-xs text-slate-900 dark:text-white">
                  Google OSV-Scanner (v{systemSettings?.osv_version && systemSettings.osv_version !== "not-installed" ? systemSettings.osv_version : "2.7.1"})
                </h3>
                <span className="rounded-none bg-purple-950 border border-purple-700 px-2 py-0.5 text-xs font-mono text-purple-900 dark:text-purple-200">
                  OSV &amp; OpenSSF MAL-* Malware
                </span>
              </div>
              <span className="text-xs font-mono text-slate-600 dark:text-slate-400">By Google &amp; OpenSSF (Apache-2.0)</span>
            </div>
            <p className="text-xs font-mono text-slate-700 dark:text-slate-300 leading-relaxed">
              Matches lockfiles and manifests against the OSV database, including OpenSSF Malicious Packages (<code>MAL-*</code>). Any <code>MAL-*</code> hit marks the package as <code>Potentially Malicious Package</code> and blocks release.
            </p>
          </div>

          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-none bg-orange-400" aria-hidden="true" />
                <h3 className="font-mono font-semibold text-xs text-slate-900 dark:text-white">
                  Datadog GuardDog (v{systemSettings?.guarddog_version && systemSettings.guarddog_version !== "not-installed" ? systemSettings.guarddog_version : "3.2.0"})
                </h3>
                <span className="rounded-none bg-orange-950 border border-orange-700 px-2 py-0.5 text-xs font-mono text-orange-200">
                  PyPI &amp; npm Install-Script Inspection
                </span>
              </div>
              <span className="text-xs font-mono text-slate-600 dark:text-slate-400">By Datadog (Apache-2.0)</span>
            </div>
            <p className="text-xs font-mono text-slate-700 dark:text-slate-300 leading-relaxed">
              Checks direct PyPI and npm manifest packages (up to 20 per scan with a 6-hour cache) for suspicious <code>setup.py</code> or <code>postinstall</code> scripts, hidden base64 payloads, and environment variable exfiltration.
            </p>
          </div>

          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-none bg-emerald-400" aria-hidden="true" />
                <h3 className="font-mono font-semibold text-xs text-slate-900 dark:text-white">PyPI &amp; npm Registry Metadata Checker</h3>
                <span className="rounded-none bg-emerald-950 border border-emerald-700 px-2 py-0.5 text-xs font-mono text-emerald-900 dark:text-emerald-200">
                  Abandonment &amp; Typosquatting
                </span>
              </div>
              <span className="text-xs font-mono text-slate-600 dark:text-slate-400">Public Registry JSON API (6h Cache)</span>
            </div>
            <p className="text-xs font-mono text-slate-700 dark:text-slate-300 leading-relaxed">
              Queries <code>pypi.org</code> and <code>registry.npmjs.org</code> to populate Last Release Date, Publisher Identity, and Maintainer Status. Packages inactive over 2 years are marked <code>ABANDONED</code> (triggers review), deprecated packages are marked <code>MAINTENANCE REVIEW</code>, and lookalike names (such as <code>reqeusts</code> vs <code>requests</code>) are marked <code>Typosquatting Suspect</code> (blocks release).
            </p>
          </div>
        </div>
      </div>

      {/* Section 3: Pipeline */}
      <div className="pixel-card p-6 space-y-4">
        <h2 className="font-mono font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
          <Layers className="h-5 w-5 text-emerald-400" aria-hidden="true" />
          3. Scanning Pipeline
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-4 space-y-2">
            <div className="w-8 h-8 rounded-none bg-emerald-50 dark:bg-emerald-950/70 border-2 border-emerald-500/70 flex items-center justify-center font-mono font-semibold text-xs text-emerald-700 dark:text-emerald-300">
              1
            </div>
            <h3 className="font-mono font-semibold text-xs text-slate-900 dark:text-white">Source Intake</h3>
            <p className="text-slate-700 dark:text-slate-300 font-mono text-xs leading-relaxed">
              Submit a public or private GitHub repository URL or upload a <code className="text-slate-800 dark:text-slate-200">.zip</code> archive.
            </p>
          </div>

          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-4 space-y-2">
            <div className="w-8 h-8 rounded-none bg-sky-50 dark:bg-sky-950/70 border-2 border-sky-500/70 flex items-center justify-center font-mono font-semibold text-xs text-sky-700 dark:text-sky-300">
              2
            </div>
            <h3 className="font-mono font-semibold text-xs text-slate-900 dark:text-white">Gate &amp; Live Terminal</h3>
            <p className="text-slate-700 dark:text-slate-300 font-mono text-xs leading-relaxed">
              CodeSecGates checks ZIP safety, runs all five scanners plus registry checks concurrently, and streams log lines to the terminal.
            </p>
          </div>

          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-4 space-y-2">
            <div className="w-8 h-8 rounded-none bg-amber-50 dark:bg-amber-950/70 border-2 border-amber-500/70 flex items-center justify-center font-mono font-semibold text-xs text-amber-700 dark:text-amber-300">
              3
            </div>
            <h3 className="font-mono font-semibold text-xs text-slate-900 dark:text-white">Risk Decision</h3>
            <p className="text-slate-700 dark:text-slate-300 font-mono text-xs leading-relaxed">
              Consolidates findings into Passed, Needs Review, Blocked, or Scan Error based on severity and supply-chain rules.
            </p>
          </div>

          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-4 space-y-2">
            <div className="w-8 h-8 rounded-none bg-purple-50 dark:bg-purple-950/70 border-2 border-purple-500/70 flex items-center justify-center font-mono font-semibold text-xs text-purple-700 dark:text-purple-300">
              4
            </div>
            <h3 className="font-mono font-semibold text-xs text-slate-900 dark:text-white">Evidence Vault</h3>
            <p className="text-slate-700 dark:text-slate-300 font-mono text-xs leading-relaxed">
              Writes standalone HTML and JSON reports, a file inventory CSV, and the SHA-256 audit log.
            </p>
          </div>
        </div>
      </div>

      {/* Section 4: Risk Decision Statuses */}
      <div className="pixel-card p-6 space-y-4">
        <h2 className="font-mono font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />
          4. Scan Result Statuses
        </h2>
        <div className="space-y-3 text-xs">
          <div className="rounded-none bg-emerald-50/70 dark:bg-emerald-950/40 border-2 border-emerald-500/60 p-4 flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-mono font-semibold text-xs text-emerald-900 dark:text-emerald-200">
                Passed (PASS-WITH-MANUAL-CHECKS)
              </h3>
              <p className="text-slate-700 dark:text-slate-300 font-mono mt-1 leading-relaxed">
                Zero critical vulnerabilities, zero leaked secrets, and no high-risk SAST findings. Ready for pilot or manual operational verification if required.
              </p>
            </div>
          </div>

          <div className="rounded-none bg-amber-950/40 border-2 border-amber-500/60 p-4 flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-mono font-semibold text-xs text-amber-900 dark:text-amber-200">
                Needs Review (REVIEW)
              </h3>
              <p className="text-slate-700 dark:text-slate-300 font-mono mt-1 leading-relaxed">
                Medium or High findings, abandoned packages, or pending manual antivirus/sandbox gates require sign-off before production release.
              </p>
            </div>
          </div>

          <div className="rounded-none bg-rose-950/40 border-2 border-rose-500/60 p-4 flex items-start gap-3">
            <XCircle className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-mono font-semibold text-xs text-rose-900 dark:text-rose-200">
                Blocked (REJECT)
              </h3>
              <p className="text-slate-700 dark:text-slate-300 font-mono mt-1 leading-relaxed">
                Triggered by exposed secrets, Critical CVEs, malicious or typosquatted packages, unsafe shell/eval calls, or ZIP path traversal. Fix the findings and re-scan.
              </p>
            </div>
          </div>

          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-300 dark:border-slate-700 p-4 flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-slate-600 dark:text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-mono font-semibold text-xs text-slate-800 dark:text-slate-200">
                Scan Error (SCAN-ERROR)
              </h3>
              <p className="text-slate-700 dark:text-slate-300 font-mono mt-1 leading-relaxed">
                The scan could not finish because the archive was invalid, the GitHub URL was unreachable, the private token failed, or a required scanner binary was missing.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 5: Usage Guide */}
      <div className="pixel-card p-6 space-y-4">
        <h2 className="font-mono font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
          <FileText className="h-5 w-5 text-emerald-400" aria-hidden="true" />
          5. Usage Guide
        </h2>

        <div className="space-y-4 text-xs font-mono">
          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-4 space-y-2">
            <h3 className="font-mono font-semibold text-xs text-slate-900 dark:text-white">Running a Scan</h3>
            <ol className="list-decimal list-inside space-y-1.5 text-slate-700 dark:text-slate-300 leading-relaxed">
              <li>Click <strong>New Scan</strong> and paste a GitHub URL or choose a <code className="text-sky-700 dark:text-sky-300">.zip</code> file (Project Name auto-fills).</li>
              <li>Optionally expand Application Details to tag Department, Owners, AI Tool, and Data Classification.</li>
              <li>Click <strong>Run Security Scan</strong>, watch output in the Live Backend Terminal, and open the finished report.</li>
            </ol>
          </div>

          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-4 space-y-2">
            <h3 className="font-mono font-semibold text-xs text-slate-900 dark:text-white">Downloading Reports and Deleting Data</h3>
            <ol className="list-decimal list-inside space-y-1.5 text-slate-700 dark:text-slate-300 leading-relaxed">
              <li>Open <strong>Results</strong> to download the offline HTML report or full Evidence Vault (.zip).</li>
              <li>Administrators can delete single assessments from Results, delete entire applications from <strong>Inventory</strong>, or purge scan history from <strong>Admin &amp; Audit</strong>.</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Section 6: Stack */}
      <div className="pixel-card p-6 space-y-4">
        <h2 className="font-mono font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
          <Database className="h-5 w-5 text-emerald-400" aria-hidden="true" />
          6. Technical Stack
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-4 space-y-2">
            <h3 className="font-mono font-semibold text-xs text-emerald-700 dark:text-emerald-300">Backend</h3>
            <ul className="list-disc list-inside space-y-1.5 text-slate-700 dark:text-slate-300 text-xs">
              <li>Framework: FastAPI (Python 3.12)</li>
              <li>Database: PostgreSQL 16 with SQLAlchemy 2.0 and Pydantic v2</li>
              <li>Auth: JWT bearer tokens with Admin, Security Reviewer, IT Reviewer, and Citizen Developer roles</li>
              <li>Audit log: database SHA-256 hash chain</li>
            </ul>
          </div>

          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-4 space-y-2">
            <h3 className="font-mono font-semibold text-xs text-sky-700 dark:text-sky-300">Frontend &amp; Streaming</h3>
            <ul className="list-disc list-inside space-y-1.5 text-slate-700 dark:text-slate-300 text-xs">
              <li>Framework: Next.js 16 (App Router) and React 19</li>
              <li>Styling: Tailwind CSS, Silkscreen Pixel Font &amp; Pixel SVGs</li>
              <li>Streaming: NDJSON directly to port 8003 over CORS to avoid proxy timeouts</li>
              <li>Bindings: ports 3003 (UI) and 8003 (API) on <code className="text-sky-700 dark:text-sky-300">0.0.0.0</code> for LAN access</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Section 7: FAQ */}
      <div className="pixel-card p-6 space-y-4">
        <h2 className="font-mono font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-emerald-400" aria-hidden="true" />
          7. Frequently Asked Questions
        </h2>
        <div className="space-y-3 text-xs font-mono">
          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-4 space-y-1">
            <h3 className="font-mono font-semibold text-xs text-slate-900 dark:text-white">Are extracted source files kept on disk?</h3>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              No. CodeSecGates unpacks source files into a temporary directory during the scan and deletes them once scanning finishes. Only metadata, HTML/JSON reports, and the Evidence Vault zip stay on disk.
            </p>
          </div>

          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-4 space-y-1">
            <h3 className="font-mono font-semibold text-xs text-slate-900 dark:text-white">How are leaked keys handled if a scan finds them?</h3>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              The Gitleaks adapter masks matched secret values as <code className="text-emerald-700 dark:text-emerald-300">********************</code> before inserting database rows, writing Evidence Vault files, or sending API responses.
            </p>
          </div>

          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-4 space-y-1">
            <h3 className="font-mono font-semibold text-xs text-slate-900 dark:text-white">Can teammates open CodeSecGates over the local network (LAN)?</h3>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              Yes. Both services bind to <code className="text-emerald-700 dark:text-emerald-300">0.0.0.0</code> with LAN CORS enabled, so teammates can reach the portal via your host IP on port <code className="text-emerald-700 dark:text-emerald-300">3003</code>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
