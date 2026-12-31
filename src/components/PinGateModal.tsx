"use client";

import { useState } from "react";
import { Lock, Loader2 } from "lucide-react";
import { DEMO_PIN } from "@/lib/mockData";
import { apiSubmitPin } from "@/lib/storage";
import type { BackendMode, Box } from "@/types/picnic";

interface PinGateModalProps {
  mode: BackendMode;
  hasExistingBox: boolean;
  onUnlocked: (box?: Box) => void;
  onCancelDemo?: () => void;
}

export function PinGateModal({
  mode,
  hasExistingBox,
  onUnlocked,
  onCancelDemo,
}: PinGateModalProps) {
  const [pin, setPin] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isFirstSetup = mode === "supabase" && !hasExistingBox;

  const handlePinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleaned = pin.trim();
    if (!/^\d{4,8}$/.test(cleaned)) {
      setError("Enter a 4 to 8 digit numeric PIN.");
      return;
    }

    if (mode === "demo") {
      if (cleaned !== DEMO_PIN) {
        setError(`Demo PIN is ${DEMO_PIN}.`);
        return;
      }
      onUnlocked();
      return;
    }

    setBusy(true);
    try {
      const res = await apiSubmitPin({
        pin: cleaned,
        mode: isFirstSetup ? "setup" : "unlock",
      });
      if (!res.ok) {
        setError(res.error || "Could not unlock the basket.");
        return;
      }
      onUnlocked(res.box);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Unlock Gab and Brey's picnic basket"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#142014]/65 p-4 backdrop-blur-md"
    >
      <div className="w-full max-w-[360px] rounded-3xl border border-[#d6c2a5] bg-[#fbf7ee]/96 p-6 text-[#281b12] shadow-2xl">
        <div className="flex flex-col items-center text-center">
          <div className="wicker-braid-rim flex h-12 w-12 items-center justify-center rounded-2xl text-[#fffdf8]">
            <Lock className="h-5 w-5" />
          </div>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-medium text-[#281b12]">
            Gab &amp; Brey&apos;s picnic basket
          </h2>
          <p className="mt-1 text-xs text-[#735e4a]">
            {mode === "demo"
              ? `Enter PIN ${DEMO_PIN} to unbuckle the basket.`
              : isFirstSetup
              ? "Set your private 4 to 8 digit PIN once to lock your basket."
              : "Enter your PIN to open the basket."}
          </p>
        </div>

        <form onSubmit={handlePinSubmit} className="mt-5 space-y-3.5">
          <div>
            <input
              type="password"
              inputMode="numeric"
              pattern="[0-9]*"
              autoFocus
              maxLength={8}
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
              placeholder="••••"
              aria-label="Private PIN"
              className="w-full rounded-2xl border border-[#d4c1a4] bg-[#fffdf8] px-4 py-3 text-center text-2xl tracking-[0.45em] text-[#281b12] outline-none focus:border-[#4d7b2c]"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-[#b23b2a]/10 px-3 py-2 text-center text-xs font-medium text-[#9e3121]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#281b12] py-3 text-xs font-semibold text-[#fbf7ee] transition hover:bg-[#3f2c1e] disabled:opacity-50"
          >
            {busy && <Loader2 className="h-4 w-4 animate-spin" />}
            {isFirstSetup ? "Save PIN and open" : "Open basket"}
          </button>

          {mode === "demo" && onCancelDemo && (
            <button
              type="button"
              onClick={onCancelDemo}
              className="w-full text-center text-xs font-medium text-[#5c4734] hover:underline"
            >
              Back to basket
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
