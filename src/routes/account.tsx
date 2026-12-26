import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { getAccount, saveProfile, type AccountView } from "@/lib/account.functions";
import { authClient, signOut } from "@/lib/auth/client";
import { RedirectToSignIn } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";

export const Route = createFileRoute("/account")({
  component: AccountPage,
});

function AccountPage() {
  const { user, isPending } = useCurrentUserState();
  if (isPending) return <p className="grid min-h-screen place-items-center text-muted">Opening your profile…</p>;
  if (!user) return <RedirectToSignIn />;
  return <AccountForm />;
}

function AccountForm() {
  const [account, setAccount] = useState<AccountView | null>(null);
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [currentPassword, setCurrentPassword] = useState("");
  const [nextPassword, setNextPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    void getAccount()
      .then((next) => {
        setAccount(next);
        setName(next.name);
        setBio(next.bio);
        setImage(next.image);
      })
      .catch((err: unknown) => setError(err instanceof Error ? err.message : "Couldn't open the profile."));
  }, []);

  async function onSave(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await saveProfile({ data: { name, bio, image } });
      const saved = await getAccount();
      setAccount(saved);
      setImage(saved.image);
      try {
        await authClient.updateUser({ name });
      } catch {
        /* the profile row already has the name; the session cookie can catch up */
      }
      setMessage("Profile saved.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't save that.");
    } finally {
      setBusy(false);
    }
  }

  async function onPassword(event: FormEvent) {
    event.preventDefault();
    if (nextPassword.length < 8) {
      setError("Use at least 8 characters.");
      return;
    }
    setBusy(true);
    setError("");
    setMessage("");
    const { error: changeError } = await authClient.changePassword({
      currentPassword,
      newPassword: nextPassword,
      revokeOtherSessions: false,
    });
    setBusy(false);
    if (changeError) {
      setError(changeError.message ?? "Couldn't change the password.");
      return;
    }
    setCurrentPassword("");
    setNextPassword("");
    setMessage("Password changed.");
  }

  async function onFile(file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Choose a picture.");
      return;
    }
    try {
      const dataUrl = await shrinkImage(file);
      setImage(dataUrl);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't read that picture.");
    }
  }

  return (
    <main className="mx-auto w-full max-w-lg px-4 py-8">
      <Link to="/" className="text-sm font-semibold text-pink">
        Back to the shelves
      </Link>
      <h1 className="mt-3 font-display text-4xl font-bold">Profile</h1>
      <p className="mt-1 text-sm text-muted">{account?.email}</p>
      {account?.role === "admin" ? (
        <Link to="/admin" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-violet">
          Manage users
        </Link>
      ) : null}

      <form onSubmit={onSave} className="mt-6 rounded-xl border border-line bg-surface p-4">
        <div className="flex items-center gap-4">
          {image ? (
            <img src={image} alt="" className="size-16 rounded-full object-cover" />
          ) : (
            <span className="grid size-16 place-items-center rounded-full bg-surface-2 font-display text-xl font-bold text-pink">
              {(name || "H").trim().charAt(0).toUpperCase()}
            </span>
          )}
          <div className="flex flex-col gap-2">
            <label className="inline-flex min-h-11 cursor-pointer items-center rounded-md border border-line px-3 text-sm font-semibold">
              Choose photo
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(event) => void onFile(event.target.files?.[0])}
              />
            </label>
            {image ? (
              <button type="button" onClick={() => setImage(null)} className="min-h-11 text-left text-sm text-muted">
                Remove photo
              </button>
            ) : null}
          </div>
        </div>
        <label className="mt-4 block text-sm text-muted">
          Name
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            className="mt-1 min-h-11 w-full rounded-md border border-line bg-surface-2 px-3 text-fg outline-none"
          />
        </label>
        <label className="mt-3 block text-sm text-muted">
          Bio
          <textarea
            value={bio}
            onChange={(event) => setBio(event.target.value)}
            maxLength={280}
            rows={3}
            className="mt-1 w-full resize-none rounded-md border border-line bg-surface-2 px-3 py-2 text-fg outline-none"
          />
        </label>
        <button
          type="submit"
          disabled={busy}
          className="mt-4 min-h-11 rounded-md bg-pink px-4 text-sm font-semibold text-bg disabled:opacity-60"
        >
          Save profile
        </button>
      </form>

      {account && !account.hasPassword ? (
        <p className="mt-4 rounded-xl border border-line bg-surface p-4 text-sm text-muted">
          Google and X sign this account in. There is no password to change.
        </p>
      ) : (
        <form onSubmit={onPassword} className="mt-4 rounded-xl border border-line bg-surface p-4">
          <h2 className="font-display text-xl font-bold">Password</h2>
          <p className="mt-1 text-sm text-muted">For the email sign-in on this account.</p>
          <label className="mt-3 block text-sm text-muted">
            Current password
            <input
              type="password"
              value={currentPassword}
              onChange={(event) => setCurrentPassword(event.target.value)}
              autoComplete="current-password"
              className="mt-1 min-h-11 w-full rounded-md border border-line bg-surface-2 px-3 text-fg outline-none"
            />
          </label>
          <label className="mt-3 block text-sm text-muted">
            New password
            <input
              type="password"
              value={nextPassword}
              onChange={(event) => setNextPassword(event.target.value)}
              autoComplete="new-password"
              className="mt-1 min-h-11 w-full rounded-md border border-line bg-surface-2 px-3 text-fg outline-none"
            />
          </label>
          <button
            type="submit"
            disabled={busy}
            className="mt-4 min-h-11 rounded-md border border-line px-4 text-sm font-semibold disabled:opacity-60"
          >
            Change password
          </button>
        </form>
      )}

      {message ? <p className="mt-4 text-sm text-violet">{message}</p> : null}
      {error ? <p className="mt-4 text-sm text-pink">{error}</p> : null}

      <div className="mt-6 flex flex-col items-start gap-1">
        {account?.gate ? (
          <p className="text-sm text-muted">This Grok session stays signed in. Switch accounts to use email or Google.</p>
        ) : (
          <button
            type="button"
            onClick={() => {
              void signOut("/login").catch(() => setError("Sign out didn't finish. Try again."));
            }}
            className="min-h-11 text-sm font-semibold text-muted"
          >
            Sign out
          </button>
        )}
        <Link to="/login" search={{ switch: true }} className="inline-flex min-h-11 items-center text-sm font-semibold text-pink">
          Use a different account
        </Link>
      </div>
    </main>
  );
}

async function shrinkImage(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const size = 96;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Couldn't read that picture.");
  const scale = Math.max(size / bitmap.width, size / bitmap.height);
  const width = bitmap.width * scale;
  const height = bitmap.height * scale;
  ctx.drawImage(bitmap, (size - width) / 2, (size - height) / 2, width, height);
  const dataUrl = canvas.toDataURL("image/jpeg", 0.7);
  if (dataUrl.length > 48_000) throw new Error("That picture is still too large. Try a simpler one.");
  return dataUrl;
}
