import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  askPasswordReset,
  getAccount,
  listUsers,
  removeUser,
  setUserRole,
  type ManagedUser,
} from "@/lib/account.functions";
import { ImageZoom } from "@/components/house/image-zoom";
import { RedirectToSignIn } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
});

function AdminPage() {
  const { user, isPending } = useCurrentUserState();
  if (isPending) return <p className="grid min-h-screen place-items-center text-muted">Opening the office…</p>;
  if (!user) return <RedirectToSignIn />;
  return <AdminDesk userId={user.id} />;
}

function AdminDesk({ userId }: { userId: string }) {
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const [people, setPeople] = useState<ManagedUser[]>([]);
  const [error, setError] = useState("");
  const [resetFor, setResetFor] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [photo, setPhoto] = useState<{ src: string; name: string } | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  async function refresh() {
    const me = await getAccount();
    if (me.role !== "admin") {
      setAllowed(false);
      return;
    }
    setAllowed(true);
    setPeople(await listUsers());
  }

  useEffect(() => {
    void refresh().catch((err: unknown) => {
      setAllowed(false);
      setError(err instanceof Error ? err.message : "Couldn't open users.");
    });
  }, []);

  if (allowed === null) return <p className="grid min-h-screen place-items-center text-muted">Opening the office…</p>;
  if (!allowed) {
    return (
      <main className="mx-auto max-w-lg px-4 py-10">
        <p className="text-muted">This desk is for admins.</p>
        <Link to="/" className="mt-4 inline-flex min-h-11 items-center text-pink">
          {"< "}Back to the shelves
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <Link to="/" className="text-sm font-semibold text-pink">
        {"< "}Back to the shelves
      </Link>
      <h1 className="mt-3 font-display text-4xl font-bold">Users</h1>
      <p className="mt-1 text-sm text-muted">Roles, password resets, and who stays in the house.</p>
      {error ? <p className="mt-3 text-sm text-pink">{error}</p> : null}
      <ul className="mt-6 flex flex-col gap-3">
        {people.map((person) => (
          <li key={person.id} className="rounded-xl border border-line bg-surface p-4">
            <div className="flex items-center gap-3">
              {person.image ? (
                <button
                  type="button"
                  onClick={() => setPhoto({ src: person.image as string, name: person.name })}
                  aria-label={`View photo of ${person.name}`}
                  className="size-11 overflow-hidden rounded-full"
                >
                  <img src={person.image} alt="" className="size-11 rounded-full object-cover" />
                </button>
              ) : (
                <span className="grid size-11 place-items-center rounded-full bg-surface-2 font-display font-bold text-pink">
                  {person.name.trim().charAt(0).toUpperCase() || "?"}
                </span>
              )}
              <div className="min-w-0">
                <p className="truncate font-display text-lg font-bold">{person.name}</p>
                <p className="truncate text-sm text-muted">{person.email}</p>
              </div>
              <p className="ml-auto text-xs font-semibold tracking-widest text-violet uppercase">{person.role}</p>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                disabled={busyId === person.id}
                onClick={() => {
                  setBusyId(person.id);
                  setError("");
                  void setUserRole({
                    data: { id: person.id, role: person.role === "admin" ? "member" : "admin" },
                  })
                    .then(() => refresh())
                    .catch((err: unknown) => setError(err instanceof Error ? err.message : "Couldn't change that role."))
                    .finally(() => setBusyId(null));
                }}
                className="min-h-11 rounded-md border border-line px-3 text-sm font-semibold"
              >
                {person.role === "admin" ? "Make member" : "Make admin"}
              </button>
              <button
                type="button"
                disabled={busyId === person.id}
                onClick={() => {
                  setBusyId(person.id);
                  setError("");
                  setToken(null);
                  void askPasswordReset({ data: { email: person.email } })
                    .then((result) => {
                      setResetFor(person.email);
                      setToken(result.token);
                      if (!result.token) setError("No password reset is waiting for that email.");
                    })
                    .catch((err: unknown) => setError(err instanceof Error ? err.message : "Couldn't start a reset."))
                    .finally(() => setBusyId(null));
                }}
                className="min-h-11 rounded-md border border-line px-3 text-sm font-semibold"
              >
                Reset password
              </button>
              {person.id === userId ? null : (
                <button
                  type="button"
                  disabled={busyId === person.id}
                  onClick={() => {
                    if (!window.confirm(`Remove ${person.name}? Their shelves go with them.`)) return;
                    setBusyId(person.id);
                    setError("");
                    void removeUser({ data: { id: person.id } })
                      .then(() => refresh())
                      .catch((err: unknown) => setError(err instanceof Error ? err.message : "Couldn't remove them."))
                      .finally(() => setBusyId(null));
                  }}
                  className="min-h-11 rounded-md border border-line px-3 text-sm font-semibold text-muted"
                >
                  Remove
                </button>
              )}
            </div>
            {resetFor === person.email && token ? (
              <Link
                to="/reset-password/$token"
                params={{ token }}
                className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-pink"
              >
                Open the new-password page
              </Link>
            ) : null}
          </li>
        ))}
      </ul>
      {photo ? <ImageZoom src={photo.src} alt={`${photo.name} photo`} onClose={() => setPhoto(null)} /> : null}
    </main>
  );
}
