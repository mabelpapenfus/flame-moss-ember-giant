import { useEffect, useState, type FormEvent } from "react";
import { Copy, ExternalLink, Pencil, Plus, Trash2, Files } from "lucide-react";
import { checkSources, type SourceCheck } from "@/lib/source-health.functions";
import { canonicalSourceUrl, sourceLabel } from "@/lib/source-url";
import type { SourceLink } from "@/lib/shelf-state";
import { cn } from "@/lib/cn";

type Status = SourceCheck["status"];

export function SourcesPanel({
  sources,
  onAdd,
  onUpdate,
  onDuplicate,
  onRemove,
  check = true,
}: {
  sources: SourceLink[];
  onAdd: (label: string, url: string) => void;
  onUpdate: (id: string, label: string, url: string) => void;
  onDuplicate: (id: string) => void;
  onRemove: (id: string) => void;
  check?: boolean;
}) {
  const [label, setLabel] = useState("");
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [checks, setChecks] = useState<Record<string, SourceCheck>>({});
  const [editing, setEditing] = useState<string | null>(null);
  const [draftLabel, setDraftLabel] = useState("");
  const [draftUrl, setDraftUrl] = useState("");
  const [copied, setCopied] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);

  const signature = sources.map((item) => item.url).join("\n");

  useEffect(() => {
    if (!check) return;
    let cancel = false;
    const urls = sources.map((item) => item.url);
    if (!urls.length) return;
    void checkSources({ data: { urls } })
      .then((rows) => {
        if (cancel) return;
        const next: Record<string, SourceCheck> = {};
        rows.forEach((row, index) => {
          const key = urls[index];
          if (key) next[key] = row;
        });
        setChecks(next);
      })
      .catch(() => {
        if (!cancel) setError("Couldn't check those links just now.");
      });
    return () => {
      cancel = true;
    };
  }, [signature, check]);

  function add(event: FormEvent) {
    event.preventDefault();
    const next = canonicalSourceUrl(url);
    if (!next) {
      setError("Use a public http or https address.");
      return;
    }
    onAdd(label.trim() || sourceLabel(next), next);
    setLabel("");
    setUrl("");
    setError("");
  }

  async function copy(id: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(id);
      window.setTimeout(() => setCopied((current) => (current === id ? null : current)), 1200);
    } catch {
      setError("Couldn't copy that address.");
    }
  }

  return (
    <section className="mt-6" aria-labelledby="sources-heading">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 id="sources-heading" className="font-display text-xl font-bold">
          Sources
        </h2>
        <p className="text-sm text-muted">{sources.length}</p>
      </div>
      <p className="mb-4 text-sm text-muted">
        A shared check, at most every six hours. Green is up, yellow is unknown or unhappy, red is down.
      </p>
      <form onSubmit={add} className="grid gap-2 rounded-xl border border-line bg-surface p-3 sm:grid-cols-[1fr_1.4fr_auto]">
        <input
          value={label}
          onChange={(event) => setLabel(event.target.value)}
          placeholder="Name"
          aria-label="Source name"
          className="min-h-11 rounded-md border border-line bg-surface-2 px-3 outline-none"
        />
        <input
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder="https://"
          aria-label="Source address"
          inputMode="url"
          className="min-h-11 rounded-md border border-line bg-surface-2 px-3 outline-none"
        />
        <button type="submit" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-pink px-4 text-sm font-semibold text-bg">
          <Plus className="size-4" />
          Add
        </button>
      </form>
      {error ? <p className="mt-2 text-sm text-pink">{error}</p> : null}
      {sources.length === 0 ? (
        <p className="mt-4 rounded-lg border border-dashed border-line px-4 py-8 text-center text-muted">
          No sources yet. Add a site you actually use.
        </p>
      ) : (
        <ul className="mt-4 flex flex-col gap-2">
          {sources.map((item) => {
            const check = checks[item.url];
            const status = check?.status ?? "unknown";
            if (editing === item.id) {
              return (
                <li key={item.id} className="rounded-lg border border-violet bg-surface p-3">
                  <div className="grid gap-2 sm:grid-cols-2">
                    <input
                      value={draftLabel}
                      onChange={(event) => setDraftLabel(event.target.value)}
                      aria-label="Edit name"
                      className="min-h-11 rounded-md border border-line bg-surface-2 px-3 outline-none"
                    />
                    <input
                      value={draftUrl}
                      onChange={(event) => setDraftUrl(event.target.value)}
                      aria-label="Edit address"
                      className="min-h-11 rounded-md border border-line bg-surface-2 px-3 outline-none"
                    />
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const next = canonicalSourceUrl(draftUrl);
                        if (!next) {
                          setError("Use a public http or https address.");
                          return;
                        }
                        onUpdate(item.id, draftLabel, next);
                        setEditing(null);
                        setError("");
                      }}
                      className="min-h-11 rounded-md bg-pink px-3 text-sm font-semibold text-bg"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditing(null)}
                      className="min-h-11 rounded-md border border-line px-3 text-sm font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </li>
              );
            }
            return (
              <li key={item.id} className="rounded-lg border border-line bg-surface p-3">
                <div className="flex items-start gap-3">
                  <StatusDot status={status} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-lg font-bold">{item.label}</p>
                    <p className="truncate text-sm text-muted">{item.url}</p>
                    <p className="mt-1 text-xs tracking-widest text-muted uppercase">{statusText(status, check?.checkedAt ?? null)}</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-11 items-center gap-1 rounded-md border border-line px-3 text-sm font-semibold"
                  >
                    <ExternalLink className="size-4" />
                    Visit
                  </a>
                  <button
                    type="button"
                    onClick={() => void copy(item.id, item.url)}
                    className="inline-flex min-h-11 items-center gap-1 rounded-md border border-line px-3 text-sm font-semibold"
                  >
                    <Copy className="size-4" />
                    {copied === item.id ? "Copied" : "Copy"}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDuplicate(item.id)}
                    className="inline-flex min-h-11 items-center gap-1 rounded-md border border-line px-3 text-sm font-semibold"
                  >
                    <Files className="size-4" />
                    Duplicate
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(item.id);
                      setDraftLabel(item.label);
                      setDraftUrl(item.url);
                      setPendingDelete(null);
                    }}
                    className="inline-flex min-h-11 items-center gap-1 rounded-md border border-line px-3 text-sm font-semibold"
                  >
                    <Pencil className="size-4" />
                    Edit
                  </button>
                  {pendingDelete === item.id ? (
                    <button
                      type="button"
                      onClick={() => {
                        onRemove(item.id);
                        setPendingDelete(null);
                      }}
                      className="inline-flex min-h-11 items-center gap-1 rounded-md border border-pink px-3 text-sm font-semibold text-pink"
                    >
                      Confirm delete
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPendingDelete(item.id)}
                      className="inline-flex min-h-11 items-center gap-1 rounded-md border border-line px-3 text-sm font-semibold text-muted"
                    >
                      <Trash2 className="size-4" />
                      Delete
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

function StatusDot({ status }: { status: Status }) {
  return (
    <span
      className={cn(
        "mt-2 size-3 shrink-0 rounded-full",
        status === "up" && "bg-up",
        (status === "problem" || status === "unknown") && "bg-warn",
        status === "down" && "bg-down",
      )}
      aria-hidden="true"
    />
  );
}

function statusText(status: Status, checkedAt: number | null): string {
  const when = checkedAt ? ` · ${ago(checkedAt)}` : "";
  if (status === "up") return `Up${when}`;
  if (status === "down") return `Down${when}`;
  if (status === "problem") return `Problem${when}`;
  return "Unknown";
}

function ago(checkedAt: number): string {
  const minutes = Math.max(0, Math.round((Date.now() - checkedAt) / 60000));
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 36) return `${hours}h ago`;
  return `${Math.round(hours / 24)}d ago`;
}
