# Contributing to CodeSecGates

Thank you for your interest in contributing to **CodeSecGates**! Whether it's a bug fix, a new scanner adapter, documentation, or UI improvement, we welcome pull requests from the community.

## Getting Started

1. **Fork** the repository on GitHub and clone your fork locally:
   ```bash
   git clone https://github.com/<your-username>/codesecgates.git
   cd codesecgates
   ```
2. **Create a feature branch** from `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
3. **Set up your environment**:
   - **Docker Compose** (includes all 5 CLI scanners + PostgreSQL):
     ```bash
     cp .env.example .env
     docker compose up --build -d
     ```
   - **Local Dev (SQLite + Node)**:
     ```bash
     make setup
     make run-local
     ```

## Running Tests & Checks

Before opening a pull request, please make sure both backend tests and frontend lint/build pass:

```bash
# Backend pytest suite
cd backend && pytest tests/ -v
# Or inside the running backend container:
make test

# Frontend ESLint & Next.js production build
cd frontend && npm run lint && npm run build
```

## Pull Request Process

1. Keep your changes focused and well-scoped.
2. Add or update unit/integration tests for any new backend behavior.
3. Ensure `npm run lint`, `npm run build`, and `pytest` pass (CI checks `backend` and `frontend` must be green before merging).
4. Fill out the Pull Request template with a clear summary and verification steps.

## Code of Conduct

Please note that this project is released with a [Contributor Code of Conduct](CODE_OF_CONDUCT.md). By participating in this project, you agree to abide by its terms.
