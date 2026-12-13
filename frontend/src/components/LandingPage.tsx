"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  FileArchive,
  KeyRound,
  Lock,
  Package,
  Play,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  X,
} from "lucide-react";

interface LandingPageProps {
  authDisabled?: boolean;
  onEnterWorkspace?: () => void;
  loginEmail: string;
  setLoginEmail: (val: string) => void;
  loginPassword: string;
  setLoginPassword: (val: string) => void;
  loginError: string;
  loginSubmitting: boolean;
  onLogin: (e: React.FormEvent<HTMLFormElement>) => void | Promise<void>;
}

type ScannerKey = "trivy" | "gitleaks" | "semgrep" | "osv" | "guarddog";

const SCANNER_DEMOS: Record<
  ScannerKey,
  {
    name: string;
    role: string;
    badge: string;
    badgeTone: string;
    command: string;
    lines: Array<{ level: string; text: string; tone: string }>;
    verdict: string;
  }
> = {
  trivy: {
    name: "Aqua Trivy",
    role: "SCA & IaC Config",
    badge: "CVE & Misconfig",
    badgeTone:
      "text-[var(--accent-primary)] bg-[var(--accent-tint)] border-[var(--border-accent)]",
    command:
      "trivy fs --scanners vuln,misconfig --format json /tmp/scan-workspace",
    lines: [
      {
        level: "INFO",
        text: "Scanning package-lock.json & Dockerfile...",
        tone: "text-[var(--text-secondary)]",
      },
      {
        level: "WARN",
        text: "CVE-2024-45296 (HIGH) path-to-regexp 0.1.7 -> fix 0.1.10",
        tone: "text-amber-300",
      },
      {
        level: "OK",
        text: "Dockerfile: non-root USER appuser verified",
        tone: "text-emerald-300",
      },
    ],
    verdict: "REVIEW · 1 High CVE flagged for upgrade",
  },
  gitleaks: {
    name: "Gitleaks",
    role: "Secret Detection",
    badge: "Auto-Masked",
    badgeTone:
      "text-rose-300 bg-[var(--status-error-tint)] border-rose-500/35",
    command: "gitleaks detect --source /tmp/scan-workspace --no-git --redact",
    lines: [
      {
        level: "SCAN",
        text: "Checking 160+ credential & token patterns...",
        tone: "text-[var(--text-secondary)]",
      },
      {
        level: "ERR",
        text: "Rule: github-pat in src/config.ts:14 -> ********************",
        tone: "text-rose-300",
      },
      {
        level: "OK",
        text: "Raw secret masked before DB & Evidence Vault write",
        tone: "text-emerald-300",
      },
    ],
    verdict: "REJECT · Exposed credential blocked & redacted",
  },
  semgrep: {
    name: "Semgrep SAST",
    role: "OWASP Top 10",
    badge: "Static Analysis",
    badgeTone:
      "text-amber-300 bg-[var(--status-warn-tint)] border-amber-500/35",
    command: "semgrep scan --config p/owasp-top-ten --json /tmp/scan-workspace",
    lines: [
      {
        level: "INFO",
        text: "Running AST rules across Python, TS, Go & Java...",
        tone: "text-[var(--text-secondary)]",
      },
      {
        level: "WARN",
        text: "python.lang.security.audit.subprocess-shell-true (app/runner.py:42)",
        tone: "text-amber-300",
      },
      {
        level: "OK",
        text: "Fix guidance attached to Assessment Studio",
        tone: "text-emerald-300",
      },
    ],
    verdict: "REVIEW · Unsafe subprocess call detected",
  },
  osv: {
    name: "OSV-Scanner",
    role: "MAL-* Malware",
    badge: "OpenSSF Feed",
    badgeTone: "text-purple-300 bg-purple-500/15 border-purple-500/35",
    command: "osv-scanner scan --lockfile=requirements.txt --format json",
    lines: [
      {
        level: "INFO",
        text: "Querying OSV & OpenSSF Malicious Packages...",
        tone: "text-[var(--text-secondary)]",
      },
      {
        level: "OK",
        text: "0 MAL-* malicious package advisories matched",
        tone: "text-emerald-300",
      },
      {
        level: "OK",
        text: "All 42 transitive dependencies verified",
        tone: "text-emerald-300",
      },
    ],
    verdict: "PASS · No known malware advisories",
  },
  guarddog: {
    name: "GuardDog",
    role: "Supply-Chain",
    badge: "Install Scripts",
    badgeTone:
      "text-emerald-300 bg-[var(--status-ok-tint)] border-emerald-500/35",
    command: "guarddog pypi verify --manifest requirements.txt",
    lines: [
      {
        level: "SCAN",
        text: "Inspecting setup.py, postinstall & PyPI metadata...",
        tone: "text-[var(--text-secondary)]",
      },
      {
        level: "OK",
        text: "No base64 payload or env exfiltration hooks found",
        tone: "text-emerald-300",
      },
      {
        level: "OK",
        text: "Typosquatting distance check passed",
        tone: "text-emerald-300",
      },
    ],
    verdict: "PASS · Supply-chain heuristics clean",
  },
};

const SCANNER_ORDER: ScannerKey[] = [
  "trivy",
  "gitleaks",
  "semgrep",
  "osv",
  "guarddog",
];

export default function LandingPage({
  authDisabled = false,
  onEnterWorkspace,
  loginEmail,
  setLoginEmail,
  loginPassword,
  setLoginPassword,
  loginError,
  loginSubmitting,
  onLogin,
}: LandingPageProps) {
  const [selectedScanner, setSelectedScanner] = useState<ScannerKey>("trivy");
  const [simulating, setSimulating] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [dismissedError, setDismissedError] = useState("");
  const modalTitleId = useId();
  const emailInputRef = useRef<HTMLInputElement | null>(null);

  const isModalOpen =
    !authDisabled && (loginOpen || (Boolean(loginError) && dismissedError !== loginError));

  const openLoginModal = () => {
    setDismissedError("");
    setLoginOpen(true);
  };

  const closeLoginModal = () => {
    setLoginOpen(false);
    if (loginError) setDismissedError(loginError);
  };

  useEffect(() => {
    if (!isModalOpen) return;
    emailInputRef.current?.focus();
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && !loginSubmitting) {
        setLoginOpen(false);
        if (loginError) setDismissedError(loginError);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isModalOpen, loginSubmitting, loginError]);

  function handleRunSimulation() {
    if (simulating) return;
    setSimulating(true);
    let idx = 0;
    setSelectedScanner(SCANNER_ORDER[0]);
    const timer = window.setInterval(() => {
      idx += 1;
      if (idx >= SCANNER_ORDER.length) {
        window.clearInterval(timer);
        setSimulating(false);
      } else {
        setSelectedScanner(SCANNER_ORDER[idx]);
      }
    }, 650);
  }

  const activeDemo = SCANNER_DEMOS[selectedScanner];

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Sticky Glass Navigation Bar */}
      <header className="glass-nav sticky top-0 z-40">
        <div className="mx-auto max-w-[var(--container-wide)] px-4 sm:px-7 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-[var(--radius-btn)] bg-[var(--bg-surface-2)] border border-[var(--border-strong)] flex items-center justify-center text-[var(--accent-primary)]">
              <ShieldCheck
                className="h-5 w-5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </div>
            <div>
              <span className="text-sm font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                CodeSecGates
              </span>
              <span className="hidden sm:inline-block ml-2 text-[11px] font-mono text-[var(--text-muted)]">
                v2.0
              </span>
            </div>
          </div>

          <nav
            aria-label="Landing sections"
            className="hidden md:flex items-center gap-6 text-sm text-[var(--text-secondary)]"
          >
            <a
              href="#pipeline"
              className="hover:text-[var(--text-primary)] transition py-2"
            >
              5-Engine Matrix
            </a>
            <a
              href="#capabilities"
              className="hover:text-[var(--text-primary)] transition py-2"
            >
              Capabilities
            </a>
            <a
              href="#governance"
              className="hover:text-[var(--text-primary)] transition py-2"
            >
              Evidence Vault
            </a>
          </nav>

          <button
            type="button"
            onClick={() => (authDisabled ? onEnterWorkspace?.() : openLoginModal())}
            className="os-btn os-btn-primary os-btn-sm"
          >
            <span>{authDisabled ? "Enter Workspace" : "Sign In"}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Asymmetric 2-Column Hero with Interactive Pipeline on Right */}
      <section id="pipeline" className="relative overflow-hidden border-b border-[var(--border-subtle)]">
        <div className="arch-grid-bg absolute inset-0 pointer-events-none" />
        <div className="relative mx-auto max-w-[var(--container-wide)] px-4 sm:px-7 pt-12 pb-14 lg:pt-16 lg:pb-20 grid grid-cols-1 lg:grid-cols-[0.84fr_1.16fr] gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-surface)] border border-[var(--border-strong)] px-3.5 py-1.5 text-xs text-[var(--text-secondary)]">
              <span className="status-dot shrink-0" aria-hidden="true" />
              <span>Automated Pre-Release Security Gate</span>
            </div>

            <h1
              className="font-semibold tracking-[-0.035em] leading-[1.08] text-[var(--text-primary)]"
              style={{ fontSize: "clamp(2rem, 3.2vw, 2.95rem)" }}
            >
              Verify every repository{" "}
              <span className="text-[var(--accent-primary)]">
                before it reaches release.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-xl">
              CodeSecGates runs five concurrent security scanners across GitHub repositories and source ZIPs, redacts leaked credentials, and seals release approvals in a SHA-256 Evidence Vault.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => (authDisabled ? onEnterWorkspace?.() : openLoginModal())}
                className="os-btn os-btn-primary"
              >
                {authDisabled ? (
                  <>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    <span>Enter Workspace</span>
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4" aria-hidden="true" />
                    <span>Sign In to Portal</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleRunSimulation}
                disabled={simulating}
                className="os-btn os-btn-secondary"
              >
                <Play
                  className="h-4 w-4 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <span>
                  {simulating
                    ? "Simulating Pipeline..."
                    : "Simulate 5-Scanner Run"}
                </span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive 5-Scanner Terminal */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-full opacity-45 blur-3xl pointer-events-none"
              style={{
                background:
                  "radial-gradient(closest-side, var(--accent-glow), transparent)",
              }}
            />
            <div className="relative rounded-[var(--radius-card)] border border-[var(--border-strong)] bg-[var(--bg-elevated)] overflow-hidden shadow-2xl">
              {/* Frame Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
                <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)]">
                  <Terminal
                    className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span>{activeDemo.name} · Live Pipeline Output</span>
                </div>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-mono font-semibold ${activeDemo.badgeTone}`}
                >
                  {activeDemo.badge}
                </span>
              </div>

              {/* Compact 5-Scanner Tabs */}
              <div
                role="tablist"
                aria-label="Security scanners"
                className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 p-2.5 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]"
              >
                {SCANNER_ORDER.map((key) => {
                  const item = SCANNER_DEMOS[key];
                  const isActive = selectedScanner === key;
                  return (
                    <button
                      type="button"
                      key={key}
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedScanner(key)}
                      className={`min-h-[44px] rounded-[var(--radius-btn-sm)] px-2.5 py-1.5 text-left border transition ${
                        isActive
                          ? "bg-[var(--bg-surface-2)] border-[var(--border-accent)] text-[var(--text-primary)]"
                          : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <div className="text-xs font-semibold truncate">
                        {item.name}
                      </div>
                      <div className="text-[10px] font-mono truncate opacity-80">
                        {item.role}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Terminal Body */}
              <div className="p-4 sm:p-5 bg-[var(--bg-canvas)] font-mono text-xs space-y-3 min-h-[210px] flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className="text-[var(--accent-primary)] break-all">
                    $ {activeDemo.command}
                  </div>
                  <div className="space-y-1.5 pt-1">
                    {activeDemo.lines.map((line, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="text-[var(--text-muted)] shrink-0">
                          [{line.level}]
                        </span>
                        <span className={line.tone}>{line.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] text-[var(--text-muted)] uppercase tracking-wider">
                    Gate Verdict
                  </span>
                  <span className="text-xs font-semibold text-[var(--text-primary)]">
                    {activeDemo.verdict}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Metric Strip */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
        <div className="mx-auto max-w-[var(--container-wide)] px-4 sm:px-7 grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)]">
          <div className="py-6 px-4">
            <div className="text-2xl font-mono font-semibold tabular-nums text-[var(--text-primary)]">
              5 Engines
            </div>
            <div className="text-xs text-[var(--text-muted)] mt-1">
              Trivy, Gitleaks, Semgrep, OSV &amp; GuardDog
            </div>
          </div>
          <div className="py-6 px-4">
            <div className="text-2xl font-mono font-semibold tabular-nums text-[var(--accent-primary)]">
              160+ Rules
            </div>
            <div className="text-xs text-[var(--text-muted)] mt-1">
              Secrets masked before DB &amp; log storage
            </div>
          </div>
          <div className="py-6 px-4">
            <div className="text-2xl font-mono font-semibold tabular-nums text-[var(--status-ok)]">
              Fail-Closed
            </div>
            <div className="text-xs text-[var(--text-muted)] mt-1">
              ZIP bomb, symlink &amp; traversal gate
            </div>
          </div>
          <div className="py-6 px-4">
            <div className="text-2xl font-mono font-semibold tabular-nums text-[var(--text-primary)]">
              SHA-256
            </div>
            <div className="text-xs text-[var(--text-muted)] mt-1">
              Tamper-evident PostgreSQL audit chain
            </div>
          </div>
        </div>
      </section>

      {/* 3-Column Bento Feature Grid */}
      <section
        id="capabilities"
        className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 py-16 space-y-10"
      >
        <div className="max-w-2xl mx-auto text-center space-y-2.5">
          <span className="eyebrow text-[var(--accent-primary)]">
            Security Architecture
          </span>
          <h2
            className="font-semibold tracking-[-0.03em] text-[var(--text-primary)]"
            style={{ fontSize: "clamp(1.55rem, 2.4vw, 2.05rem)" }}
          >
            Built for engineering and security review teams
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Catch leaked keys, vulnerable dependencies, and risky code patterns in one unified release gate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="os-card p-6 space-y-3">
            <div className="w-11 h-11 rounded-[var(--radius-media)] bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] flex items-center justify-center text-rose-300">
              <KeyRound className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              Zero-Leak Secret Masking
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Gitleaks detects API keys, tokens, and private keys, redacting every secret to{" "}
              <code className="font-mono text-xs text-[var(--text-code)]">
                ********************
              </code>{" "}
              before persistence.
            </p>
          </div>

          <div className="os-card p-6 space-y-3">
            <div className="w-11 h-11 rounded-[var(--radius-media)] bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-primary)]">
              <Package className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              Supply-Chain &amp; Typosquatting
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Combines Trivy, OSV-Scanner (<code className="font-mono text-xs">MAL-*</code>), GuardDog, and live PyPI/npm metadata to flag abandoned or lookalike packages.
            </p>
          </div>

          <div className="os-card p-6 space-y-3">
            <div className="w-11 h-11 rounded-[var(--radius-media)] bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--status-ok)]">
              <Cpu className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              Real-Time NDJSON Streaming
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Watch every scanner stage execute live in the browser terminal—from GitHub clone or ZIP intake to final Risk Decision.
            </p>
          </div>
        </div>
      </section>

      {/* Governance & Evidence Vault Section */}
      <section
        id="governance"
        className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 pb-20"
      >
        <div className="os-card p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="eyebrow text-[var(--status-ok)]">
              Audit &amp; Compliance Ready
            </span>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
              Evidence Vault &amp; Reviewer Sign-Off
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Every scan generates standalone HTML/JSON reports, a file inventory CSV with SHA-256 hashes, and role-based reviewer sign-off.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setLoginOpen(true)}
                className="os-btn os-btn-primary"
              >
                <span>Open Security Portal</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="os-elevated p-4 space-y-1.5">
              <FileArchive
                className="h-4 w-4 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <div className="font-semibold text-sm text-[var(--text-primary)]">
                Evidence Bundle (.zip)
              </div>
              <p className="text-[var(--text-muted)]">
                One-click export of all raw scanner outputs and executive HTML report.
              </p>
            </div>
            <div className="os-elevated p-4 space-y-1.5">
              <ShieldAlert
                className="h-4 w-4 text-[var(--status-warn)]"
                aria-hidden="true"
              />
              <div className="font-semibold text-sm text-[var(--text-primary)]">
                Role-Based Approvals
              </div>
              <p className="text-[var(--text-muted)]">
                Separate views for Citizen Developers, IT Reviewers, Security Reviewers &amp; Admins.
              </p>
            </div>
            <div className="os-elevated p-4 space-y-1.5 sm:col-span-2">
              <CheckCircle2
                className="h-4 w-4 text-[var(--status-ok)]"
                aria-hidden="true"
              />
              <div className="font-semibold text-sm text-[var(--text-primary)]">
                Cryptographic Audit Chain
              </div>
              <p className="text-[var(--text-muted)]">
                Every state transition, finding update, and approval is chained with SHA-256 signatures in PostgreSQL.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sign-In Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby={modalTitleId}
          onClick={(e) => {
            if (e.target === e.currentTarget && !loginSubmitting) {
              closeLoginModal();
            }
          }}
        >
          <form
            onSubmit={onLogin}
            className="os-card w-full max-w-md space-y-5 p-6 sm:p-8 shadow-2xl relative"
          >
            <button
              type="button"
              onClick={closeLoginModal}
              disabled={loginSubmitting}
              aria-label="Close sign in dialog"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-btn-sm)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-2)] transition"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div>
              <span className="eyebrow text-[var(--accent-primary)]">
                CodeSecGates Portal
              </span>
              <h2
                id={modalTitleId}
                className="mt-1.5 text-xl font-semibold tracking-[-0.025em] text-[var(--text-primary)]"
              >
                Sign in to your workspace
              </h2>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Enter your CodeSecGates email and password to continue.
              </p>
            </div>

            {loginError && (
              <div
                role="alert"
                className="rounded-[var(--radius-btn-sm)] border border-rose-500/35 bg-[var(--status-error-tint)] p-3 text-xs font-mono text-rose-200"
              >
                {loginError}
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="landing-login-email"
                className="block text-xs font-medium text-[var(--text-secondary)]"
              >
                Email
              </label>
              <input
                ref={emailInputRef}
                id="landing-login-email"
                type="email"
                autoComplete="username"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="os-input px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="landing-login-password"
                className="block text-xs font-medium text-[var(--text-secondary)]"
              >
                Password
              </label>
              <input
                id="landing-login-password"
                type="password"
                autoComplete="current-password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="os-input px-3.5 py-2.5 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loginSubmitting}
              className="os-btn os-btn-primary w-full"
            >
              {loginSubmitting ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
