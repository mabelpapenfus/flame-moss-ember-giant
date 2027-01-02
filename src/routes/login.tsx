import { createFileRoute, Link, Navigate, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { askPasswordReset, bootstrapHouse } from "@/lib/account.functions";
import { GROK_PROVIDERS, authClient, signIn } from "@/lib/auth/client";
import { useDoorCheck } from "@/lib/auth/use-current-user";
import { markSignedOut } from "@/lib/auth/gate-session-marker";

const BEARER_KEY = "grok-auth.bearer-token";

export const Route = createFileRoute("/login")({
  validateSearch: (search: Record<string, unknown>) => {
    const on = (value: unknown) => value === true || value === "true" || value === "1" || value === 1;
    return {
      ...(on(search.switch) ? { switch: true as const } : {}),
      ...(on(search.out) ? { out: true as const } : {}),
    };
  },
  component: LoginPage,
});

function LoginPage() {
  const { switch: switching, out } = Route.useSearch();
  const { user, waiting, optedOut } = useDoorCheck();
  const leaving = Boolean(out || optedOut);
  if (waiting) {
    return (
      <p className="grid min-h-screen place-items-center text-muted">{leaving ? "Logging out…" : "Checking the door…"}</p>
    );
  }
  if (user && !switching && !optedOut) return <RedirectHome />;
  return <LoginForm switching={Boolean(switching)} />;
}

function RedirectHome() {
  return <Navigate to="/" />;
}

function LoginForm({ switching }: { switching: boolean }) {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"in" | "up" | "forgot">("in");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [resetToken, setResetToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    void bootstrapHouse()
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setResetToken(null);
    try {
      if (mode === "forgot") {
        const result = await askPasswordReset({ data: { email } });
        setResetToken(result.token);
        if (!result.token) setError("No password reset is waiting for that email.");
        return;
      }
      if (password.length < 8) {
        setError("Use at least 8 characters.");
        return;
      }
      if (mode === "up") {
        forgetBearer();
        markSignedOut();
        const { data, error: signUpError } = await authClient.signUp.email({
          name: name.trim() || email.split("@")[0] || "Guest",
          email: email.trim(),
          password,
          callbackURL: "/",
        });
        if (signUpError) {
          setError(signUpError.message ?? "Couldn't create that account.");
          return;
        }
        rememberBearer(data);
      } else {
        forgetBearer();
        markSignedOut();
        const { data, error: signInError } = await authClient.signIn.email({
          email: email.trim(),
          password,
          callbackURL: "/",
        });
        if (signInError) {
          setError(signInError.message ?? "That email and password didn't match.");
          return;
        }
        rememberBearer(data);
      }
      await authClient.getSession();
      await navigate({ to: "/" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto grid min-h-screen w-full max-w-md place-items-center px-4 py-10">
      <div className="w-full rounded-xl border border-line bg-surface p-5 sm:p-6">
        <p className="text-xs font-semibold tracking-widest text-pink uppercase">House Lights</p>
        <h1 className="mt-1 font-display text-3xl font-bold">
          {mode === "up" ? "Create an account" : mode === "forgot" ? "Reset a password" : "Sign in"}
        </h1>
        <p className="mt-1 text-sm text-muted">
          {mode === "forgot"
            ? "No mail is sent. If this account has a password, the reset link shows up right here — that includes the house admin."
            : switching
              ? "This replaces the account you're using now."
              : "Google, X, or an email and password."}
        </p>

        {mode !== "forgot" ? (
          <div className="mt-5 flex flex-col gap-2">
            {GROK_PROVIDERS.map((provider) => (
              <button
                key={provider.providerId}
                type="button"
                onClick={() => signIn(provider.providerId, { callbackURL: "/" })}
                className="min-h-11 rounded-md border border-line px-4 text-sm font-semibold"
              >
                Continue with {provider.label}
              </button>
            ))}
          </div>
        ) : null}

        <form onSubmit={onSubmit} className="mt-5 flex flex-col gap-3">
          {mode === "up" ? (
            <label className="text-sm text-muted">
              Name
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
                className="mt-1 min-h-11 w-full rounded-md border border-line bg-surface-2 px-3 text-fg outline-none"
              />
            </label>
          ) : null}
          <label className="text-sm text-muted">
            Email
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              className="mt-1 min-h-11 w-full rounded-md border border-line bg-surface-2 px-3 text-fg outline-none"
            />
          </label>
          {mode !== "forgot" ? (
            <label className="text-sm text-muted">
              Password
              <input
                type="password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete={mode === "up" ? "new-password" : "current-password"}
                className="mt-1 min-h-11 w-full rounded-md border border-line bg-surface-2 px-3 text-fg outline-none"
              />
            </label>
          ) : null}
          {error ? <p className="text-sm text-pink">{error}</p> : null}
          {resetToken ? (
            <Link
              to="/reset-password/$token"
              params={{ token: resetToken }}
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-pink px-4 text-sm font-semibold text-bg"
            >
              Choose a new password
            </Link>
          ) : null}
          <button
            type="submit"
            disabled={busy || !ready}
            className="min-h-11 rounded-md bg-pink px-4 text-sm font-semibold text-bg disabled:opacity-60"
          >
            {busy ? "Working…" : mode === "up" ? "Create account" : mode === "forgot" ? "Get reset link" : "Sign in"}
          </button>
        </form>

        <div className="mt-4 flex flex-col gap-2 text-sm">
          {mode === "in" ? (
            <>
              <button type="button" onClick={() => setMode("up")} className="min-h-11 text-left text-violet">
                Need an account? Create one
              </button>
              <button type="button" onClick={() => setMode("forgot")} className="min-h-11 text-left text-muted">
                Forgot password
              </button>
              <Link to="/demo" className="inline-flex min-h-11 items-center text-pink">
                Demo
              </Link>
            </>
          ) : (
            <button type="button" onClick={() => setMode("in")} className="min-h-11 text-left text-violet">
              Back to sign in
            </button>
          )}
        </div>
      </div>
    </main>
  );
}

function forgetBearer() {
  try {
    window.sessionStorage.removeItem(BEARER_KEY);
  } catch {
    /* storage unavailable */
  }
}

function rememberBearer(data: unknown) {
  if (!data || typeof data !== "object" || !("token" in data)) return;
  const token = (data as { token?: unknown }).token;
  if (typeof token !== "string" || token.length < 8) return;
  try {
    window.sessionStorage.setItem(BEARER_KEY, token);
  } catch {
    /* storage unavailable */
  }
}
