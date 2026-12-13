"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Activity,
  Bell,
  BookOpen,
  Home,
  Layers,
  LogOut,
  Menu,
  Plus,
  Settings,
  ShieldCheck,
  Terminal,
  Upload,
  X,
} from "lucide-react";
import type { NotificationItem, UserPersona } from "@/lib/api";

export type ActiveTab =
  | "dashboard"
  | "submit"
  | "studio"
  | "inventory"
  | "governance"
  | "readme";

interface HeaderNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  selectedCode: string;
  currentUser: UserPersona | null;
  authDisabled?: boolean;
  intelStatus: string;
  scannerMode?: string;
  notifications: NotificationItem[];
  showNotifDrawer: boolean;
  onToggleNotifDrawer: () => void;
  onCloseNotifDrawer: () => void;
  onLogout: () => void;
  children?: React.ReactNode;
}

export default function HeaderNav({
  activeTab,
  onSelectTab,
  selectedCode,
  currentUser,
  authDisabled = false,
  intelStatus,
  scannerMode,
  notifications,
  showNotifDrawer,
  onToggleNotifDrawer,
  onCloseNotifDrawer,
  onLogout,
  children,
}: HeaderNavProps) {
  const notifContainerRef = useRef<HTMLDivElement | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!showNotifDrawer) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onCloseNotifDrawer();
    }
    function onMouseDown(e: MouseEvent) {
      if (
        notifContainerRef.current &&
        !notifContainerRef.current.contains(e.target as Node)
      ) {
        onCloseNotifDrawer();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onMouseDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, [showNotifDrawer, onCloseNotifDrawer]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileMenuOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const canViewAdminTab =
    currentUser?.role === "ADMIN" ||
    currentUser?.role === "SECURITY_REVIEWER" ||
    currentUser?.role === "IT_REVIEWER";

  const tabs: Array<{
    id: ActiveTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: "dashboard", label: "Overview", icon: Activity },
    { id: "submit", label: "New Scan", icon: Upload },
    {
      id: "studio",
      label: selectedCode ? `Results (${selectedCode})` : "Results",
      icon: Terminal,
    },
    { id: "inventory", label: "Inventory", icon: Layers },
    ...(canViewAdminTab
      ? [
          {
            id: "governance" as ActiveTab,
            label: "Admin & Audit",
            icon: Settings,
          },
        ]
      : []),
    { id: "readme", label: "User Guide", icon: BookOpen },
  ];

  const activeTabLabel =
    tabs.find((t) => t.id === activeTab)?.label || "Overview";

  function handleNavSelect(tab: ActiveTab) {
    onSelectTab(tab);
    setMobileMenuOpen(false);
  }

  const isHealthy = intelStatus === "HEALTHY";

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-6">
        {/* Brand */}
        <div className="flex items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-[var(--radius-btn)] bg-[var(--bg-surface-2)] border border-[var(--border-strong)] flex items-center justify-center text-[var(--accent-primary)] shrink-0">
              <ShieldCheck className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold tracking-[-0.02em] text-[var(--text-primary)] truncate">
                CodeSecGates
              </div>
              <div className="text-[11px] font-mono text-[var(--text-muted)] truncate">
                Security Gateway
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-btn-sm)] text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scanner Status Pill */}
        <div
          className={`flex items-center gap-2 rounded-[var(--radius-btn-sm)] px-3 py-2 text-xs font-mono border ${
            isHealthy
              ? "bg-[var(--status-ok-tint)] border-emerald-500/25 text-emerald-300"
              : "bg-[var(--status-error-tint)] border-rose-500/30 text-rose-300"
          }`}
        >
          <span
            aria-hidden="true"
            className={
              isHealthy
                ? "status-dot shrink-0"
                : "h-2 w-2 rounded-full bg-[var(--status-error)] animate-pulse shrink-0"
            }
          />
          <span className="truncate">
            {scannerMode === "heuristic-demo"
              ? "Demo Mode"
              : `Scanners: ${intelStatus}`}
          </span>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Primary sections" className="space-y-1">
          <div className="px-2 pb-1.5 eyebrow">Workspace</div>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                type="button"
                key={tab.id}
                onClick={() => handleNavSelect(tab.id)}
                aria-current={isActive ? "page" : undefined}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 min-h-[40px] rounded-[var(--radius-btn-sm)] text-sm font-medium transition border ${
                  isActive
                    ? "bg-[var(--bg-surface-2)] border-[var(--border-strong)] text-[var(--text-primary)]"
                    : "border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive
                      ? "text-[var(--accent-primary)]"
                      : "text-[var(--text-muted)]"
                  }`}
                />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom User & Sign Out */}
      <div className="pt-4 border-t border-[var(--border-subtle)] space-y-2.5">
        {currentUser && (
          <div className="rounded-[var(--radius-btn-sm)] bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-3 py-2.5">
            <div className="text-xs font-semibold text-[var(--text-primary)] truncate">
              {currentUser.full_name}
            </div>
            <div className="text-[11px] font-mono text-[var(--accent-primary)] mt-0.5 truncate">
              {currentUser.role}
            </div>
            {authDisabled && (
              <div className="text-[10px] font-mono text-[var(--text-muted)] mt-0.5 truncate">
                Auth: Disabled / Cloudflare
              </div>
            )}
          </div>
        )}
        <button
          type="button"
          onClick={onLogout}
          className="os-btn os-btn-secondary os-btn-sm w-full justify-start text-[var(--text-secondary)]"
        >
          {authDisabled ? (
            <>
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              Home
            </>
          ) : (
            <>
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Sign out
            </>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Desktop Sidebar (240px) */}
      <aside className="hidden lg:block w-[240px] shrink-0 bg-[var(--bg-elevated)] border-r border-[var(--border-subtle)] sticky top-0 h-screen overflow-y-auto">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-[260px] max-w-[85vw] bg-[var(--bg-elevated)] border-r border-[var(--border-strong)] h-full overflow-y-auto z-10">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Sticky Glass Top Bar */}
        <header className="glass-nav sticky top-0 z-30">
          <div className="mx-auto max-w-[var(--container-wide)] px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-btn-sm)] border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-hover)]"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
              <div className="min-w-0">
                <h1 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)] truncate">
                  {activeTabLabel}
                </h1>
              </div>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onSelectTab("submit")}
                className="os-btn os-btn-primary os-btn-sm"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>New Scan</span>
              </button>

              <div className="relative" ref={notifContainerRef}>
                <button
                  type="button"
                  onClick={onToggleNotifDrawer}
                  aria-label="Event notifications"
                  aria-expanded={showNotifDrawer}
                  title="Event notifications"
                  className="relative inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-btn-sm)] border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition"
                >
                  <Bell className="h-4 w-4" aria-hidden="true" />
                  {notifications.length > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 h-4 min-w-[16px] rounded-full bg-[var(--accent-primary)] px-1 font-mono text-[10px] font-bold text-[var(--cta-text)] flex items-center justify-center tabular-nums">
                      {notifications.length}
                    </span>
                  )}
                </button>

                {showNotifDrawer && (
                  <div
                    role="region"
                    aria-label="Event Notifications"
                    className="absolute right-0 mt-2 w-96 max-w-[calc(100vw-2rem)] rounded-[var(--radius-card)] bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-2xl p-4 z-50"
                  >
                    <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[var(--border-subtle)]">
                      <span className="eyebrow text-[var(--text-secondary)]">
                        Event Notifications
                      </span>
                      <button
                        type="button"
                        onClick={onCloseNotifDrawer}
                        aria-label="Close notifications"
                        className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] px-2 py-1 rounded-[var(--radius-btn-sm)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition"
                      >
                        Close
                      </button>
                    </div>
                    {notifications.length === 0 ? (
                      <p className="py-6 text-center text-xs text-[var(--text-muted)]">
                        No notifications yet.
                      </p>
                    ) : (
                      <div className="max-h-72 overflow-y-auto space-y-2">
                        {notifications.map((n) => (
                          <div
                            key={n.id}
                            className="rounded-[var(--radius-btn-sm)] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3 text-xs"
                          >
                            <div className="flex items-center justify-between font-mono text-[11px] font-semibold text-[var(--accent-primary)]">
                              <span>{n.event_type}</span>
                              <span className="text-[var(--text-muted)]">
                                {n.assessment_code}
                              </span>
                            </div>
                            <p className="text-[var(--text-primary)] mt-1 leading-relaxed">
                              {n.message}
                            </p>
                            <span className="text-[11px] font-mono text-[var(--text-muted)] mt-1 block">
                              Channel: {n.channel}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}
