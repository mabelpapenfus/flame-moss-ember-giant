import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { getNotice, saveNotice } from "@/lib/notice.functions";

const DISMISS_KEY = "house-lights-welcome";

export function WelcomeNote({ admin }: { admin: boolean }) {
  const [notice, setNotice] = useState<{ visible: boolean; body: string } | null>(null);
  const [dismissed, setDismissed] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      setDismissed(localStorage.getItem(DISMISS_KEY));
    } catch {
      setDismissed(null);
    }
    void getNotice()
      .then((next) => {
        setNotice(next);
        setDraft(next.body);
      })
      .catch(() => setNotice(null));
  }, []);

  if (!notice) return null;
  const showing = notice.visible && dismissed !== notice.body;

  function dismiss() {
    try {
      localStorage.setItem(DISMISS_KEY, notice?.body ?? "");
    } catch {
      /* ignore */
    }
    setDismissed(notice?.body ?? "");
  }

  function restore() {
    try {
      localStorage.removeItem(DISMISS_KEY);
    } catch {
      /* ignore */
    }
    setDismissed(null);
  }

  async function save(visible: boolean, body: string) {
    setBusy(true);
    setError("");
    try {
      const saved = await saveNotice({ data: { visible, body } });
      setNotice(saved);
      setDraft(saved.body);
      setEditing(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't save the welcome.");
    } finally {
      setBusy(false);
    }
  }

  if (!showing && !admin) return null;

  const personallyClosed = notice.visible && !showing;

  return (
    <section className="mt-3 rounded-xl border border-line bg-surface px-4 py-3">
      {showing ? (
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1 whitespace-pre-wrap text-sm text-fg">{notice.body}</div>
          <button type="button" onClick={dismiss} aria-label="Close welcome" className="grid size-9 shrink-0 place-items-center text-muted">
            <X className="size-4" />
          </button>
        </div>
      ) : personallyClosed ? (
        <p className="text-sm text-muted">You closed this welcome. It still shows for everyone else.</p>
      ) : (
        <p className="text-sm text-muted">The welcome message is hidden for everyone.</p>
      )}
      {admin ? (
        <div className="mt-3 flex flex-col gap-2">
          {editing ? (
            <>
              <textarea
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                maxLength={800}
                rows={5}
                aria-label="Welcome message"
                className="w-full resize-none rounded-md border border-line bg-surface-2 px-3 py-2 text-sm text-fg outline-none"
              />
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void save(notice.visible, draft)}
                  className="min-h-11 rounded-md bg-pink px-3 text-sm font-semibold text-bg disabled:opacity-60"
                >
                  Save copy
                </button>
                <button type="button" onClick={() => { setDraft(notice.body); setEditing(false); }} className="min-h-11 px-3 text-sm text-muted">
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setEditing(true)} className="min-h-11 text-sm font-semibold text-violet">
                Edit welcome
              </button>
              {personallyClosed ? (
                <button type="button" onClick={restore} className="min-h-11 text-sm font-semibold text-pink">
                  Show it here again
                </button>
              ) : null}
              <button
                type="button"
                disabled={busy}
                onClick={() => void save(!notice.visible, notice.body)}
                className="min-h-11 text-sm font-semibold text-muted disabled:opacity-60"
              >
                {notice.visible ? "Hide for everyone" : "Show for everyone"}
              </button>
            </div>
          )}
          {error ? <p className="text-sm text-pink">{error}</p> : null}
        </div>
      ) : null}
    </section>
  );
}
