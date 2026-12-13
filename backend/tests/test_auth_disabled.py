from fastapi.testclient import TestClient
import pytest

from app.config import settings, validate_runtime_settings
from app.database import SessionLocal
from app.main import app
from app.models import AuditRecord


@pytest.fixture(scope="module")
def client():
    with TestClient(app) as c:
        yield c


def test_auth_config_and_health_reflect_auth_disabled(client: TestClient, monkeypatch):
    monkeypatch.setattr(settings, "AUTH_DISABLED", False)
    resp = client.get("/api/v1/auth/config")
    assert resp.status_code == 200
    assert resp.json() == {"auth_disabled": False}

    health = client.get("/health")
    assert health.status_code == 200
    assert health.json()["auth_disabled"] is False

    monkeypatch.setattr(settings, "AUTH_DISABLED", True)
    resp = client.get("/api/v1/auth/config")
    assert resp.status_code == 200
    assert resp.json() == {"auth_disabled": True}

    health = client.get("/health")
    assert health.status_code == 200
    assert health.json()["auth_disabled"] is True


def test_protected_endpoints_require_token_when_auth_enabled(client: TestClient, monkeypatch):
    monkeypatch.setattr(settings, "AUTH_DISABLED", False)
    assert client.get("/api/v1/auth/me").status_code == 401
    assert client.get("/api/v1/assessments").status_code == 401
    assert client.get("/api/v1/admin/settings").status_code == 401


def test_auth_disabled_grants_admin_without_token_and_uses_cloudflare_header(
    client: TestClient, monkeypatch
):
    monkeypatch.setattr(settings, "AUTH_DISABLED", True)

    # Without Cloudflare header -> falls back to ADMIN_EMAIL (or admin@sgates.local) with ADMIN role
    me_resp = client.get("/api/v1/auth/me")
    assert me_resp.status_code == 200
    me_data = me_resp.json()
    assert me_data["role"] == "ADMIN"
    assert me_data["email"] == (settings.ADMIN_EMAIL or "admin@sgates.local").lower()

    assert client.get("/api/v1/assessments").status_code == 200
    assert client.get("/api/v1/admin/settings").status_code == 200

    # With Cloudflare Access email header -> resolves identity and logs actor_email in AuditRecord
    cf_headers = {"Cf-Access-Authenticated-User-Email": "alice@company.com"}
    cf_me = client.get("/api/v1/auth/me", headers=cf_headers)
    assert cf_me.status_code == 200
    assert cf_me.json()["email"] == "alice@company.com"
    assert cf_me.json()["role"] == "ADMIN"

    # Trigger an audited admin action (update settings)
    settings_resp = client.patch(
        "/api/v1/admin/settings",
        headers=cf_headers,
        json={"max_zip_size_mb": 50},
    )
    assert settings_resp.status_code == 200

    db = SessionLocal()
    try:
        latest_audit = db.query(AuditRecord).order_by(AuditRecord.id.desc()).first()
        assert latest_audit is not None
        assert latest_audit.actor_email == "alice@company.com"
        assert latest_audit.actor_role == "ADMIN"
    finally:
        db.close()


def test_validate_runtime_settings_allows_minimal_env_when_auth_disabled(monkeypatch):
    monkeypatch.setattr(settings, "AUTH_DISABLED", True)
    monkeypatch.setattr(settings, "SECRET_KEY", "")
    monkeypatch.setattr(settings, "ADMIN_EMAIL", None)
    monkeypatch.setattr(settings, "ADMIN_PASSWORD", None)

    for env_name in ("development", "production"):
        monkeypatch.setattr(settings, "APP_ENV", env_name)
        validate_runtime_settings()


def test_scanner_status_is_cached_outside_test_env(monkeypatch):
    from app.engine.adapters.manager import ScannerManager

    manager = ScannerManager()
    calls = {"count": 0}

    def fake_available():
        return True

    def fake_version():
        calls["count"] += 1
        return "1.0.0"

    for adp in (manager.trivy, manager.gitleaks, manager.semgrep, manager.osv, manager.guarddog):
        monkeypatch.setattr(adp, "is_available", fake_available)
        monkeypatch.setattr(adp, "get_version", fake_version)

    monkeypatch.setattr(settings, "APP_ENV", "development")
    monkeypatch.setattr(settings, "SCANNER_EXECUTION_MODE", "auto")
    monkeypatch.setattr(settings, "SCANNER_STATUS_CACHE_TTL_SECONDS", 300)

    first = manager.get_scanner_status()
    second = manager.get_scanner_status()
    assert first == second
    assert calls["count"] == 5

    manager.get_scanner_status(force_refresh=True)
    assert calls["count"] == 10
