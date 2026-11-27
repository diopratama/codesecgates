# CodeSecGates

**CodeSecGates** (`codesecgates`) is an application security gateway and release-gate platform for scanning GitHub repositories and `.zip` source archives before deployment. It orchestrates Aqua Trivy, Gitleaks, Semgrep SAST, Google OSV-Scanner, Datadog GuardDog, and a PyPI/npm Registry Metadata Checker concurrently in an isolated workspace, streams live scan progress to the browser, computes automated risk decisions, and generates a SHA-256 chained audit log alongside a downloadable Evidence Vault archive.

## Features

### Security & Supply-Chain Scanners

All scanners run concurrently in an isolated temporary workspace with graceful offline fallback:

- **Aqua Trivy (`trivy fs`)**: Scans Python, Node.js, Go, and Java manifests for known CVEs, and inspects Dockerfiles and IaC files for misconfigurations (such as containers running as `root`).
- **Gitleaks (`gitleaks dir`)**: Detects embedded secrets across 160+ token and key patterns and redacts matched values as `********************` before persisting to PostgreSQL, disk, or browser logs.
- **Semgrep SAST (`semgrep scan`)**: Evaluates source code against OWASP Top 10 and CWE rules for SQL injection, command injection, unsafe deserialization, XSS, and weak cryptography.
- **Google OSV-Scanner (`osv-scanner scan`)**: Checks lockfiles and manifests against OSV advisories, including OpenSSF Malicious Packages (`MAL-*`), which flag `Potentially Malicious Package` and trigger `REJECT`.
- **Datadog GuardDog (`guarddog pypi/npm scan`)**: Inspects direct PyPI and npm manifest packages (capped at `GUARDDOG_MAX_PACKAGES=20` per scan with a 6-hour in-memory cache) for malicious `setup.py` or `postinstall` scripts, hidden payloads, and environment variable exfiltration.
- **PyPI & npm Registry Metadata Checker**: Queries `pypi.org` and `registry.npmjs.org` (6-hour in-memory cache) for `last_release_date`, `publisher_identity`, `maintainer_status` (`ABANDONED` when stale over 2 years, `MAINTENANCE REVIEW` when deprecated), and typosquatting similarity (`Typosquatting Suspect`).

### Intake, ZIP Security Gate & Live Streaming

- **Flexible Source Intake**: Accepts public or private GitHub repository URLs (with an optional branch/tag and transient read-only fine-grained token that is never saved or logged), `.zip` source archive uploads, and built-in sample `.zip` presets.
- **ZIP Security Gate**: Before extraction, validates file extension, archive integrity, file count (`MAX_FILE_COUNT=5000`), compressed size (`MAX_ZIP_SIZE_MB=50`), expanded size (`MAX_EXPANDED_SIZE_MB=128`), compression ratio (zip-bomb protection), path traversal (`../../`), and symlinks.
- **Live Backend Terminal**: Streams NDJSON stage updates (`INTAKE` -> `ZIP_GATE` -> `SCANNERS` -> `RISK_ENGINE` -> `VAULT`), sanitized commands, execution runtimes, and finding counts in real time to the browser.

### Risk Decision Engine, Evidence Vault & Governance

- **Automated Release Decisions**: Evaluates every scan as `PASS-WITH-MANUAL-CHECKS`, `REVIEW`, `REJECT`, or `SCAN-ERROR` alongside remediation guidance, version tracking (`SG-APP-XXXX` / `SG-YYYY-NNNNN`), and manual antivirus/sandbox gate fields.
- **Finding Triage & Re-Evaluation**: Supports updating finding statuses (`Open`, `False Positive`, `Resolved`, `Accepted`), reviewing dependencies, creating ITSM tickets (Freshservice integration), syncing evidence to SharePoint, sending Microsoft Teams webhook notifications, and re-evaluating assessments.
- **Evidence Vault**: Packages `Submission/Source.zip`, `Inventory/file-inventory.csv`, `Reports/scan-summary.html`, `scan-summary.json`, `trivy-report.json`, `trivy-report.txt`, `gitleaks-report.json`, `semgrep-report.json`, `supply-chain-report.json`, `Evidence/antivirus-result`, `Evidence/sandbox-result`, and `Approval/decision` into a downloadable `.zip` bundle.
- **Immutable Audit Chain**: Chains every submission, finding update, manual gate update, approval decision, and deletion in a SHA-256 `AuditRecord` log.

### Web Portal & Role-Based Access Control (RBAC)

- **Web Portal**: Built with Next.js 16 featuring **Overview** (interactive status filters and search), **New Scan** (ZIP/GitHub intake + Live Backend Terminal), **Results** (findings, dependencies, manual gates, Evidence Vault downloads), **Inventory** (application registry), **Admin & Audit** (system settings, SHA-256 audit log, event notifications), and **User Guide**.
- **JWT Authentication & Roles**: Supports `ADMIN`, `SECURITY_REVIEWER`, `IT_REVIEWER`, and `CITIZEN_DEVELOPER` roles. Administrators can configure system settings, delete individual assessments, delete applications from the Application Inventory (removing linked assessments and Evidence Vault directories), or purge scan history while preserving immutable audit events (`ASSESSMENT_DELETED`, `APPLICATION_DELETED`, `SCAN_HISTORY_PURGED`).

## Tech Stack

| Layer | Technology |
|---|---|
| Backend API | FastAPI (Python 3.12), SQLAlchemy 2.0, Pydantic v2, Uvicorn |
| Security Scanners | Aqua Trivy (`v0.76.2`), Gitleaks (`v8.30.1`), Semgrep (`v1.95.0`), OSV-Scanner (`v2.7.1`), GuardDog (`v3.2.0` in `/opt/guarddog-venv`) |
| Registry Lookup | Public PyPI (`pypi.org`) and npm (`registry.npmjs.org`) JSON APIs with 6-hour TTL caching |
| Database | PostgreSQL 16 (Docker) / SQLite (local dev & automated test suite) |
| Frontend | Next.js 16 (App Router), React 19, Tailwind CSS, Lucide Icons |
| Streaming | NDJSON `StreamingResponse` on port `8003` over CORS |

## Network and Outbound Access

`osv-scanner`, `guarddog`, and the Registry Metadata Checker make outbound HTTPS calls from `codesecgates_backend` to `api.osv.dev`, `pypi.org`, and `registry.npmjs.org`. When outbound HTTPS is unavailable, CodeSecGates logs a warning in the Live Backend Terminal and continues scanning offline with Trivy, Gitleaks, and Semgrep.

Both GuardDog and the Registry Metadata Checker cache results in memory for 6 hours (`SUPPLY_CHAIN_CACHE_TTL_SECONDS=21600`), and GuardDog inspects up to 20 direct manifest packages per scan (`GUARDDOG_MAX_PACKAGES=20`).

## Quick Start (Docker Compose)

```bash
# 1. Clone the repository
git clone https://github.com/diopratama/codesecgates.git
cd codesecgates

# 2. Copy environment template and configure secrets
cp .env.example .env
# Edit .env: set unique DB_PASSWORD, SECRET_KEY (>= 32 chars), ADMIN_EMAIL, and ADMIN_PASSWORD

# 3. Build and start PostgreSQL, Backend (with all 5 security scanners), and Frontend
make run-docker
```

Both frontend (`0.0.0.0:3003`) and backend (`0.0.0.0:8003`) bind to all interfaces with dynamic LAN CORS enabled:

- **Web portal**: [http://localhost:3003](http://localhost:3003) (or `http://<your-host-ip>:3003` over LAN)
- **API & Swagger docs**: [http://localhost:8003/docs](http://localhost:8003/docs)
- **Health check**: [http://localhost:8003/health](http://localhost:8003/health)
- **Readiness check**: [http://localhost:8003/ready](http://localhost:8003/ready)
- **PostgreSQL**: `127.0.0.1:5436`

### Local Development (without Docker)

```bash
# Install backend and frontend dependencies (and create .env if missing)
make setup

# Run backend (port 8003, SQLite) and frontend (port 3003) locally
make run-local
```

## Running Tests

Run the backend pytest suite (unit tests, adapter parsing, registry metadata checks, GitHub source validation, RBAC, audit chain, deletion/purge, and live NDJSON streaming):

```bash
make test
# Or locally with your Python environment:
cd backend && pytest tests/ -v
```

Verify frontend linting, TypeScript checks, and the Next.js production build:

```bash
cd frontend && npm run lint && npm run build
```

## Port Allocation

| Service | Host Port | Container Port |
|---|---|---|
| Frontend (`codesecgates_frontend`) | `3003` | `3000` |
| Backend (`codesecgates_backend`) | `8003` | `8000` |
| PostgreSQL (`codesecgates_db`) | `5436` | `5432` |

## License

This project is licensed under the [MIT License](LICENSE).
