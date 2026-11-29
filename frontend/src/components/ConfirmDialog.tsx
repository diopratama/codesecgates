"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Loader2, Trash2 } from "lucide-react";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  requireTypedWord?: string;
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  requireTypedWord,
  busy = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const [typed, setTyped] = useState("");
  const titleId = useId();
  const inputId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const cancelBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    if (!requireTypedWord) {
      cancelBtnRef.current?.focus();
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && !busy) {
        setTyped("");
        onCancel();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [open, busy, onCancel, requireTypedWord]);

  if (!open) return null;

  function handleCancelClick() {
    setTyped("");
    onCancel();
  }

  function handleConfirmClick() {
    onConfirm();
  }

  const canConfirm =
    !busy &&
    (!requireTypedWord ||
      typed.trim().toUpperCase() === requireTypedWord.toUpperCase());

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(e) => {
        if (e.target === e.currentTarget && !busy) {
          handleCancelClick();
        }
      }}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-md rounded-none border-2 border-rose-500 bg-white dark:bg-[#0b1120] p-6 shadow-pixel-rose space-y-4"
      >
        <div className="flex items-center gap-3 text-rose-700 dark:text-rose-300">
          <div className="w-10 h-10 rounded-none bg-rose-50 dark:bg-rose-950 border-2 border-rose-600 flex items-center justify-center shrink-0 shadow-[2px_2px_0_0_#cbd5e1] dark:shadow-pixel-sm">
            <Trash2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 id={titleId} className="font-mono text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              {title}
            </h3>
            <p className="text-xs font-mono text-rose-700 dark:text-rose-300 mt-0.5">You cannot undo this.</p>
          </div>
        </div>

        <p className="text-xs font-mono text-slate-700 dark:text-slate-300 leading-relaxed">{description}</p>

        {requireTypedWord && (
          <div className="rounded-none bg-slate-100 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-3 space-y-2">
            <label
              htmlFor={inputId}
              className="block text-xs font-mono font-semibold text-slate-700 dark:text-slate-300"
            >
              Type{" "}
              <strong className="text-rose-700 dark:text-rose-300 font-mono font-bold">
                {requireTypedWord}
              </strong>{" "}
              to confirm:
            </label>
            <input
              id={inputId}
              type="text"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              placeholder={`Type ${requireTypedWord}`}
              className="pixel-input w-full px-3 py-2 text-xs focus:border-rose-500 focus-visible:ring-2 focus-visible:ring-rose-400"
              autoFocus
            />
          </div>
        )}

        <div className="flex justify-end gap-3 pt-2">
          <button
            ref={cancelBtnRef}
            type="button"
            onClick={handleCancelClick}
            disabled={busy}
            className="pixel-btn bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 border-slate-300 dark:border-slate-600 px-4 py-2 text-xs text-slate-800 dark:text-slate-200 shadow-[2px_2px_0_0_#cbd5e1] dark:shadow-pixel-sm focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={handleConfirmClick}
            disabled={!canConfirm}
            className="pixel-btn inline-flex items-center gap-1.5 bg-rose-600 hover:bg-rose-500 border-rose-400 disabled:opacity-40 disabled:cursor-not-allowed px-4 py-2 text-xs text-white shadow-[2px_2px_0_0_#cbd5e1] dark:shadow-pixel-sm focus-visible:ring-2 focus-visible:ring-rose-400"
          >
            {busy ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                Deleting...
              </>
            ) : (
              <>
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                {confirmLabel}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
