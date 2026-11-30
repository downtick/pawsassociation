// Test accounts are recognized by email: it must contain BOTH a "+" and
// "test" (e.g. owner+test1@gmail.com). Either alone isn't enough, since a
// real member's name or business can contain "test".
export function isTestEmail(email: string | null | undefined): boolean {
  const e = (email ?? "").toLowerCase();
  return e.includes("+") && e.includes("test");
}

/** PostgREST filter that keeps everyone except test accounts (for .or()). */
export const NOT_TEST_EMAIL_FILTER = "email.not.ilike.*+*,email.not.ilike.*test*";
