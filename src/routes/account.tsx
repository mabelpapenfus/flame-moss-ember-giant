import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ImageZoom } from "@/components/house/image-zoom";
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
  const [photoOpen, setPhotoOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [nextPassword, setNextPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const ready = useRef(false);
  const saved = useRef({ name: "", bio: "", image: null as string | null });
  const saveSeq = useRef(0);

  useEffect(() => {
    void getAccount()
      .then((next) => {
        setAccount(next);
        setName(next.name);
        setBio(next.bio);
        setImage(next.image);
        saved.current = { name: next.name, bio: next.bio, image: next.image };
        ready.current = true;
      })
      .catch((err: unknown) => setError(err instanceof Error ? err.message : "Couldn't open the profile."));
  }, []);

  useEffect(() => {
    if (!ready.current) return;
    if (name === saved.current.name && bio === saved.current.bio && image === saved.current.image) return;
    const imageChanged = image !== saved.current.image;
    const handle = window.setTimeout(() => {
      void persist({ name, bio, image });
    }, imageChanged ? 0 : 450);
    return () => window.clearTimeout(handle);
  }, [name, bio, image]);

  async function persist(next: { name: string; bio: string; image: string | null }) {
    const trimmed = next.name.trim();
    if (trimmed.length < 1 || trimmed.length > 80) {
      setError("Name needs 1 to 80 characters.");
      return;
    }
    const seq = ++saveSeq.current;
    setError("");
    setMessage("Saving…");
    try {
      await saveProfile({ data: { name: trimmed, bio: next.bio, image: next.image } });
      if (trimmed !== saved.current.name) {
        try {
          await authClient.updateUser({ name: trimmed });
        } catch {
          /* the profile row already has the name */
        }
      }
      if (seq !== saveSeq.current) return;
      saved.current = { name: trimmed, bio: next.bio, image: next.image };
      if (trimmed !== next.name) setName(trimmed);
      setMessage("Saved.");
    } catch (err) {
      if (seq !== saveSeq.current) return;
      setMessage("");
      setError(err instanceof Error ? err.message : "Couldn't save that.");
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
      setError("Choose a picture or a gif.");
      return;
    }
    try {
      const dataUrl = file.type === "image/gif" || file.name.toLowerCase().endsWith(".gif") ? await readGif(file) : await shrinkImage(file);
      setImage(dataUrl);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't read that picture.");
    }
  }

  return (
    <main className="mx-auto w-full max-w-lg px-4 py-8">
      <Link to="/" className="text-sm font-semibold text-pink">
        {"< "}Back to the shelves
      </Link>
      <h1 className="mt-3 font-display text-4xl font-bold">Profile</h1>
      <p className="mt-1 text-sm text-muted">{account ? identityLine(account) : ""}</p>
      {account?.role === "admin" ? (
        <Link to="/admin" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-violet">
          Manage users
        </Link>
      ) : null}

      <div className="mt-6 rounded-xl border border-line bg-surface p-4">
        <div className="flex items-center gap-4">
          {image ? (
            <button
              type="button"
              onClick={() => setPhotoOpen(true)}
              aria-label="View your photo"
              className="size-16 overflow-hidden rounded-full"
            >
              <img src={image} alt="" className="size-16 rounded-full object-cover" />
            </button>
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
                accept="image/*,.gif"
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
      </div>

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
        <button
          type="button"
          disabled={leaving}
          onClick={() => {
            setLeaving(true);
            setError("");
            setMessage("Logging out…");
            void signOut("/login?out=1").catch(() => {
              setLeaving(false);
              setMessage("");
              setError("Logging out didn't finish. Try again.");
            });
          }}
          className="min-h-11 text-sm font-semibold text-muted disabled:opacity-60"
        >
          {leaving ? "Logging out…" : "Log out"}
        </button>
        <button
          type="button"
          disabled={leaving}
          onClick={() => {
            setLeaving(true);
            setError("");
            setMessage("Logging out…");
            void signOut("/login?out=1&switch=true").catch(() => {
              setLeaving(false);
              setMessage("");
              setError("Logging out didn't finish. Try again.");
            });
          }}
          className="inline-flex min-h-11 items-center text-sm font-semibold text-pink disabled:opacity-60"
        >
          Use a different account
        </button>
      </div>
      {photoOpen && image ? <ImageZoom src={image} alt="Your photo" onClose={() => setPhotoOpen(false)} /> : null}
    </main>
  );
}

async function readGif(file: File): Promise<string> {
  if (file.size > 1_000_000) throw new Error("That gif is too large. Try one under about 1 MB.");
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Couldn't read that gif."));
    reader.readAsDataURL(file);
  });
  if (!dataUrl.startsWith("data:image/gif")) throw new Error("That file isn't a gif.");
  return dataUrl;
}

function identityLine(account: { email: string; xHandle: string | null }): string {
  if (account.xHandle) return `@${account.xHandle}`;
  if (/^\d+@users\.x\.noreply\.grok\.me$/i.test(account.email)) return "Signed in with X";
  return account.email;
}

async function shrinkImage(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const size = 960;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Couldn't read that picture.");
  const scale = Math.max(size / bitmap.width, size / bitmap.height);
  const width = bitmap.width * scale;
  const height = bitmap.height * scale;
  ctx.drawImage(bitmap, (size - width) / 2, (size - height) / 2, width, height);
  let dataUrl = canvas.toDataURL("image/jpeg", 0.82);
  if (dataUrl.length > 900_000) dataUrl = canvas.toDataURL("image/jpeg", 0.66);
  if (dataUrl.length > 900_000) throw new Error("That picture is still too large. Try a simpler one.");
  return dataUrl;
}
