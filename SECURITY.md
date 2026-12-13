# Security Policy

## Supported Versions

Only the latest commit on the `main` branch and the latest published container images (`ghcr.io/diopratama/codesecgates/*:latest`) are actively supported with security updates.

## Reporting a Vulnerability

If you discover a security vulnerability in **CodeSecGates**, please **do not** open a public GitHub issue.

Instead, report it privately via [GitHub Security Advisories](https://github.com/diopratama/codesecgates/security/advisories/new) with:
- A description of the vulnerability and its potential impact.
- Steps to reproduce or a minimal proof of concept.
- Any suggested remediation, if available.

We will acknowledge receipt and work with you to validate and address the issue promptly.

## Deployment Security Notes

- **Development default (`AUTH_DISABLED=true`)**: Enabled in `.env.example` for local evaluation only. For production deployments, set `AUTH_DISABLED=false` with a strong `SECRET_KEY`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`, or place the service behind an authenticated Zero-Trust proxy (such as Cloudflare Access).
- **Private GitHub tokens**: Fine-grained tokens submitted for repository scanning are used transiently in memory and are never persisted to the database or logs.
