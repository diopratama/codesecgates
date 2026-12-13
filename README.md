<div align="center">

# CodeSecGates

**Verify every repository and `.zip` archive before it reaches release.**

An automated application security gateway and release-gate platform that orchestrates **5 security scanners + live registry intelligence** concurrently in an isolated workspace, streams live progress to your browser, and seals approvals in a **SHA-256 Evidence Vault**.

[![FastAPI](https://img.shields.io/badge/Backend-FastAPI_Python_3.12-009688?style=flat-square&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Next.js](https://img.shields.io/badge/Frontend-Next.js_16_React_19-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL_16-4169E1?style=flat-square&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-10b981?style=flat-square)](LICENSE)

[Quick Start](#-quick-start-docker-compose) · [Security Engines](#-51-security--supply-chain-engines) · [Screenshots](#-screenshots) · [Auth & Production](#-authentication--production-considerations)

<br />

![CodeSecGates Landing Hero](docs/screenshots/01-landing-hero.jpg)

</div>

---

## Why CodeSecGates?

Modern teams ship fast with AI coding assistants and open-source packages—which also increases the risk of **leaked API keys**, **vulnerable dependencies**, **malicious install scripts**, and **typosquatting packages** slipping into production.

**CodeSecGates** acts as a single, self-hosted pre-release gate:

- **GitHub & ZIP Intake** — Scan public/private GitHub repositories (with transient read-only tokens that are never saved) or local `.zip` archives.
- **Fail-Closed ZIP Security Gate** — Blocks zip bombs (`MAX_ZIP_SIZE_MB=50`, `MAX_EXPANDED_SIZE_MB=128`, `MAX_FILE_COUNT=5000`), path traversal (`../../`), and symlinks before extraction.
- **Zero-Leak Secret Masking** — Gitleaks redacts matched credentials to `********************` *before* writing to PostgreSQL, disk, or browser logs.
- **Live NDJSON Terminal** — Watch every stage (`INTAKE -> ZIP_GATE -> SCANNERS -> RISK_ENGINE -> VAULT`) stream in real time.
- **Automated Release Decisions** — Evaluates scans into `PASS-WITH-MANUAL-CHECKS`, `REVIEW`, `REJECT`, or `SCAN-ERROR`.
- **SHA-256 Evidence Vault & Audit Chain** — Exports a complete `.zip` evidence bundle (`scan-summary.html`, `scan-summary.json`, raw scanner reports, `file-inventory.csv`) and chains every action with SHA-256 signatures.

---

## Architecture & Scan Pipeline

```mermaid
flowchart LR
    A[GitHub Repo / .zip Upload] --> B[ZIP Security Gate]
    B --> C{5+1 Concurrent Scanners}
    C --> C1[Aqua Trivy]
    C --> C2[Gitleaks]
    C --> C3[Semgrep SAST]
    C --> C4[OSV-Scanner]
    C --> C5[GuardDog]
    C --> C6[PyPI/npm Registry Intel]
    C1 & C2 & C3 & C4 & C5 & C6 --> D[Risk Decision Engine]
    D --> E[Evidence Vault .zip + SHA-256 Audit Chain]
```

---

## 5+1 Security & Supply-Chain Engines

All scanners run concurrently in an isolated temporary workspace with graceful offline fallback:

| Engine | Version | Focus Area | Key Gate Behavior |
|---|---|---|---|
| **Aqua Trivy** (`trivy fs`) | `v0.76.2` | SCA & IaC Config | Detects CVEs across Python, Node.js, Go, Java manifests and Dockerfile/IaC misconfigurations (e.g. `root` user). |
| **Gitleaks** (`gitleaks dir`) | `v8.30.1` | Secret Detection | Checks 160+ token/key patterns and redacts matched secrets as `********************` prior to storage. |
| **Semgrep SAST** (`semgrep scan`) | `v1.95.0` | Static Code Analysis | Evaluates OWASP Top 10 & CWE rules (SQLi, command injection, unsafe deserialization, XSS, weak crypto). |
| **Google OSV-Scanner** (`osv-scanner`) | `v2.7.1` | OSV & Malware (`MAL-*`) | Cross-checks lockfiles against OSV advisories & OpenSSF Malicious Packages (`MAL-*` triggers `REJECT`). |
| **Datadog GuardDog** (`guarddog`) | `v3.2.0` | Package Behavior | Inspects direct PyPI/npm packages (up to `GUARDDOG_MAX_PACKAGES=20`, 6h cache) for malicious `setup.py` / `postinstall` hooks. |
| **Registry Metadata Checker** | Live API | Abandonment & Typosquatting | Queries `pypi.org` & `registry.npmjs.org` (6h cache) to flag stale (`>2y` = `ABANDONED`), deprecated, or `Typosquatting Suspect` packages. |

---

## Screenshots

### Overview Dashboard & Live Scan Terminal

| Overview Dashboard | New Scan & Live Backend Terminal |
|---|---|
| ![Overview Dashboard](docs/screenshots/03-overview-dashboard.jpg) | ![New Scan Terminal](docs/screenshots/04-new-scan-terminal.png) |

<details>
<summary><strong>Explore more views (Assessment Results, Application Inventory, Architecture, Scanner Guide)</strong></summary>

<br />

| Assessment Results & Reviewer Sign-Off | Application Inventory |
|---|---|
| ![Assessment Results](docs/screenshots/05-assessment-results.jpg) | ![Application Inventory](docs/screenshots/06-application-inventory.png) |

| Security Architecture & Evidence Vault | Scanner & Registry Checks Guide |
|---|---|
| ![Landing Architecture](docs/screenshots/02-landing-architecture.jpg) | ![Scanner Guide](docs/screenshots/07-scanner-guide.jpg) |

</details>

---

## Quick Start (Docker Compose)

> **Prerequisites:** Docker & Docker Compose v2 (`docker compose`).

```bash
# 1. Clone the repository
git clone https://github.com/diopratama/codesecgates.git
cd codesecgates

# 2. Copy the environment template
cp .env.example .env

# 3. Build and start PostgreSQL, Backend (all 5 scanners pre-installed), and Frontend
docker compose up --build -d
```

Open your browser:

- **Web Portal:** [http://localhost:3003](http://localhost:3003)
- **API & Swagger Docs:** [http://localhost:8003/docs](http://localhost:8003/docs)
- **Health Check:** [http://localhost:8003/health](http://localhost:8003/health)

### Local Development (without Docker)

```bash
# Install backend and frontend dependencies (and create .env if missing)
make setup

# Run backend (port 8003, SQLite) and frontend (port 3003) locally
make run-local
```

---

## Authentication & Production Considerations

> [!IMPORTANT]
> **Development Default (`AUTH_DISABLED=true`):**
> In `.env.example`, `AUTH_DISABLED=true` is enabled by default so you can evaluate CodeSecGates locally in development without configuring JWT secrets or seed accounts first (clicking **Enter Workspace** grants `ADMIN` access).
>
> **Before deploying to production**, you must address authentication:
> 1. **Enable built-in JWT + RBAC auth**: Set `AUTH_DISABLED=false`, `APP_ENV=production`, a unique `SECRET_KEY` (>= 32 chars), `ADMIN_EMAIL`, and a strong `ADMIN_PASSWORD` (>= 16 chars) in `.env`.
> 2. **Or deploy behind a Zero-Trust proxy (e.g. Cloudflare Access / Tunnel)**: Keep ports `3003` and `8003` unexposed to the public internet and route traffic exclusively through Cloudflare Access. CodeSecGates automatically reads the `Cf-Access-Authenticated-User-Email` header to record the authenticated user in the SHA-256 `AuditRecord` chain.

---

## Tech Stack & Ports

| Service | Tech Stack | Host Port | Container Port |
|---|---|---|---|
| **Frontend** (`codesecgates_frontend`) | Next.js 16 (App Router), React 19, Tailwind CSS, Lucide | `3003` | `3000` |
| **Backend** (`codesecgates_backend`) | FastAPI (Python 3.12), SQLAlchemy 2.0, Pydantic v2, Uvicorn | `8003` | `8000` |
| **Database** (`codesecgates_db`) | PostgreSQL 16 (Docker) / SQLite (local dev & tests) | `5436` | `5432` |

### Running Tests

```bash
# Backend pytest suite (unit tests, adapter parsing, RBAC, audit chain, AUTH_DISABLED)
make test
# Or locally:
cd backend && pytest tests/ -v

# Frontend lint & production build
cd frontend && npm run lint && npm run build
```

---

## Support & License

If you find **CodeSecGates** useful for securing your repositories and AI-generated apps, consider giving this repository a **Star** — it helps others discover the project!

Licensed under the [MIT License](LICENSE).
