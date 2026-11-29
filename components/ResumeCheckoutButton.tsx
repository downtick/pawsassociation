"use client";

import { useState } from "react";
import AutoRenewConsent from "./AutoRenewConsent";
import { trackThenGo } from "@/lib/track";
import { PRICE_DOLLARS } from "@/lib/membershipPolicy";

// For a SIGNED-IN member without access: starts Stripe Checkout directly.
// (JoinButton is the signed-out path; it creates the account first.)
export default function ResumeCheckoutButton({ label }: { label: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [consent, setConsent] = useState(false);
  const [consentMissing, setConsentMissing] = useState(false);
  // Shown only when checkout reports the profile has no name on file.
  const [needName, setNeedName] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  async function go() {
    if (!consent) {
      setConsentMissing(true);
      setError("Please check the box to confirm you understand the automatic renewal.");
      return;
    }
    if (needName && (!firstName.trim() || !lastName.trim())) {
      setError("Enter your first and last name to continue.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          autoRenewConsent: true,
          ...(needName ? { firstName: firstName.trim(), lastName: lastName.trim() } : {}),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (data.code === "name_required") setNeedName(true);
      if (!res.ok || !data.url) {
        setError(data.error || "Unable to start checkout.");
        setBusy(false);
        return;
      }
      trackThenGo("begin_checkout", { currency: "USD", value: PRICE_DOLLARS, checkout_path: "resume" }, data.url);
    } catch {
      setError("Network error. Please try again.");
      setBusy(false);
    }
  }
  return (
    <div style={{ display: "grid", gap: 12 }}>
      {needName && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div>
            <label className="form-label" htmlFor="r-first">First name</label>
            <input id="r-first" type="text" autoComplete="given-name" required maxLength={60} className="form-input" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
          </div>
          <div>
            <label className="form-label" htmlFor="r-last">Last name</label>
            <input id="r-last" type="text" autoComplete="family-name" required maxLength={60} className="form-input" value={lastName} onChange={(e) => setLastName(e.target.value)} />
          </div>
        </div>
      )}
      <AutoRenewConsent checked={consent} invalid={consentMissing && !consent} onChange={(v) => { setConsent(v); if (v) { setConsentMissing(false); setError(""); } }} />
      <button type="button" onClick={go} disabled={busy} className="btn btn-primary">
        {busy ? "Redirecting to checkout…" : label}
      </button>
      {error && <p className="form-error" style={{ marginTop: 10 }}>{error}</p>}
    </div>
  );
}
