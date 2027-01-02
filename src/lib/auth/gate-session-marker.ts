/**
 * Client-readable marker for gate-materialized sessions ("Sign in with Grok"
 * zero-click sessions minted by `gate-session.server.ts`). Signing out of a
 * gate session is a no-op — the next request re-materializes it from
 * `x-grok-identity` — so `UserButton` hides its control for that case.
 * This app also sets `hl-signed-out` on an explicit sign-out; the gate hook
 * honors that and does not mint a replacement session.
 * `__Host-` prefixed like the other auth cookies: browsers reject a `__Host-`
 * cookie carrying a `Domain`, so an untrusted sibling `*.grok.me` app cannot
 * plant a parent-domain copy that the host-only clear could never expire.
 * Client-safe: no server imports.
 */
export const GATE_SESSION_MARKER_COOKIE = "__Host-grok_gate_session";

/**
 * Set when the visitor explicitly signs out or chooses another account.
 * The gate would otherwise mint a fresh session on the next `/get-session`
 * and the admin (or whoever the gate user is) would still be signed in.
 */
export const SIGNED_OUT_COOKIE = "hl-signed-out";

export function hasGateSessionMarker(): boolean {
  if (typeof document === "undefined") return false;
  return document.cookie
    .split(";")
    .some((pair) => pair.trim().startsWith(`${GATE_SESSION_MARKER_COOKIE}=`));
}

export function hasSignedOutMarker(cookieSource?: string | null): boolean {
  const raw = cookieSource ?? (typeof document === "undefined" ? "" : document.cookie);
  if (!raw) return false;
  return raw.split(";").some((part) => part.trim().startsWith(`${SIGNED_OUT_COOKIE}=1`));
}

/** Remember an explicit sign-out so the gate does not sign this browser back in. */
export function markSignedOut(): void {
  if (typeof document === "undefined") return;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${SIGNED_OUT_COOKIE}=1; Path=/; Max-Age=2592000; SameSite=Lax${secure}`;
}
