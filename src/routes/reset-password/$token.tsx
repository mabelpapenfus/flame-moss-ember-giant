import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth/client";

export const Route = createFileRoute("/reset-password/$token")({
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const { token } = Route.useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (password.length < 8) {
      setError("Use at least 8 characters.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const result = await authClient.resetPassword({ newPassword: password, token });
      if (result.error) {
        setError(result.error.message ?? "That reset link is no longer good.");
        return;
      }
      await navigate({ to: "/login" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "That reset link is no longer good.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto grid min-h-screen w-full max-w-md place-items-center px-4 py-10">
      <form onSubmit={onSubmit} className="w-full rounded-xl border border-line bg-surface p-5 sm:p-6">
        <p className="text-xs font-semibold tracking-widest text-pink uppercase">House Lights</p>
        <h1 className="mt-1 font-display text-3xl font-bold">New password</h1>
        <label className="mt-5 block text-sm text-muted">
          Password
          <input
            type="password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="new-password"
            className="mt-1 min-h-11 w-full rounded-md border border-line bg-surface-2 px-3 text-fg outline-none"
          />
        </label>
        {error ? <p className="mt-3 text-sm text-pink">{error}</p> : null}
        <button
          type="submit"
          disabled={busy}
          className="mt-4 min-h-11 w-full rounded-md bg-pink px-4 text-sm font-semibold text-bg disabled:opacity-60"
        >
          {busy ? "Saving…" : "Save password"}
        </button>
      </form>
    </main>
  );
}
