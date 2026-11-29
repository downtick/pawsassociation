"use client";
import { useState } from "react";
import Link from "next/link";
import JoinButton from "@/components/JoinButton";
import Icon from "@/components/Icon";
import { SITE } from "@/lib/siteConfig";
import BusinessTypes from "@/components/BusinessTypes";
import FoundingOffer from "@/components/FoundingOffer";

export default function JoinPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  return (
    <section className="section">
      <div className="wrap">
        <span className="eyebrow">Membership</span>
        <h1 className="display" style={{ fontSize: "clamp(28px,4vw,42px)", marginTop: 8 }}>
          Join the association. Get found. Get booked.
        </h1>
        <p className="lede" style={{ marginTop: 14 }}>
          {SITE.name} membership is built for petting zoos, pony rides, beer
          burros, mobile farms, and amusement operators. Your public directory
          listing works for you year-round — and the benefits vault pays you
          back on things you already buy.
        </p>

        <FoundingOffer className="mt-8" />

        <BusinessTypes className="mt-8" />

        <div className="grid gap-8 lg:grid-cols-2 items-start" style={{ marginTop: 36 }}>
          {/* What you get */}
          <div className="panel pricebox" style={{ maxWidth: "none" }}>
            <span className="badge">Annual membership</span>
            <div className="price">
              <span className="amt">$149</span>
              <span className="per">per year</span>
            </div>
            {/* Monthly framing only: billing stays one annual charge. Remove the
                FOUNDING99 sentence after Dec 31, 2026. */}
            <p className="text-sm" style={{ color: "var(--ink-2)", marginTop: -4 }}>
              That&apos;s about $12.42 a month, billed once a year. Your first year is $99
              (about $8.25 a month) with code FOUNDING99 through December 31.
            </p>
            <ul className="ticks">
              {[
                "Your public directory listing — found by planners, schools, and families",
                "Leads emailed to you and collected in your leads inbox",
                "Partner discounts: rentals, hosting, business tools, and more",
                "Member guides: venue outreach, pricing, reviews, event-day checklists",
                `The ${SITE.name} member badge for your website and booth`,
                "Manage or cancel your membership yourself, anytime",
              ].map((t) => (
                <li key={t}><Icon name="check" />{t}</li>
              ))}
            </ul>
            <p className="terms">
              7-day money-back guarantee for new members: cancel online within 7 days of joining
              for a full refund. Renews automatically each year, with a reminder email first; cancel within
              30 days after a renewal for a full refund of it.
            </p>
          </div>

          {/* Sign-up */}
          <div className="panel">
            <h2 className="display" style={{ fontSize: 21 }}>Become a member</h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="form-label" htmlFor="j-first">First name</label>
                <input id="j-first" type="text" autoComplete="given-name" required maxLength={60} className="form-input" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
              </div>
              <div>
                <label className="form-label" htmlFor="j-last">Last name</label>
                <input id="j-last" type="text" autoComplete="family-name" required maxLength={60} className="form-input" value={lastName} onChange={(e) => setLastName(e.target.value)} />
              </div>
            </div>
            <div>
              <label className="form-label" htmlFor="j-email">Email</label>
              <input id="j-email" type="email" autoComplete="email" className="form-input" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div>
              <label className="form-label" htmlFor="j-password">Create a password</label>
              <input id="j-password" type="password" autoComplete="new-password" className="form-input" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>

            <JoinButton email={email} password={password} firstName={firstName} lastName={lastName} />

            <p className="fineprint">
              After payment you&apos;ll set up your listing — business name, attraction
              type, service area — and it goes live once our team reviews it.
            </p>
          </div>
        </div>

        <p className="text-center fineprint" style={{ marginTop: 28 }}>
          Already a member?{" "}
          <Link href="/login" className="font-semibold" style={{ color: "var(--blue)" }}>Log in</Link>
          {" · "}
          Membership provided by a partner? Your welcome email has your sign-in link.
        </p>
      </div>
    </section>
  );
}
