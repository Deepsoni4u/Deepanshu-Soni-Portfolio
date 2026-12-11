
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";

type Row = {
  id: string;
  kind?: string;
  title?: string;
  payload?: Record<string, unknown>;
  is_published?: boolean;
  created_at?: string;
  path?: string;
  event_name?: string;
  name?: string;
  email?: string;
  message?: string;
  project_type?: string;
  budget?: string;
  timeline?: string;
};

type ApiResponse = {
  data?: Row[];
  error?: string;
  ok?: boolean;
};

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "project", label: "Projects" },
  { id: "service", label: "Services" },
  { id: "pricing", label: "Pricing" },
  { id: "certificate", label: "Certificates" },
  { id: "contact_submissions", label: "Contact enquiries" },
  { id: "project_finder_leads", label: "Project leads" },
  { id: "analytics_events", label: "Analytics" },
] as const;

type Tab = (typeof tabs)[number]["id"];

// Safely read API responses, including empty or invalid JSON.
async function readApiResponse(res: Response): Promise<ApiResponse> {
  const text = await res.text();

  if (!text.trim()) {
    throw new Error(
      `API returned an empty response. HTTP status: ${res.status}`
    );
  }

  try {
    return JSON.parse(text) as ApiResponse;
  } catch {
    throw new Error(
      `Invalid API response. HTTP ${res.status}: ${text.slice(0, 300)}`
    );
  }
}

export default function AdminDashboard() {
  const [tab, setTab] = useState<Tab>("overview");
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [payload, setPayload] = useState(
    '{\n  "description": "",\n  "url": ""\n}'
  );
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);

  const router = useRouter();

  const resource = useMemo(
    () =>
      [
        "contact_submissions",
        "project_finder_leads",
        "analytics_events",
      ].includes(tab)
        ? tab
        : "portfolio_content",
    [tab]
  );

  async function load() {
    if (tab === "overview") return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch(`/api/admin/${resource}`, {
        cache: "no-store",
      });

      const json = await readApiResponse(res);

      if (!res.ok) {
        throw new Error(json.error || `API error: ${res.status}`);
      }

      setRows(
        (json.data || []).filter(
          (r: Row) =>
            resource !== "portfolio_content" || r.kind === tab
        )
      );
    } catch (e) {
      setRows([]);
      setError(e instanceof Error ? e.message : "Could not load data.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  async function add(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setBusy(true);
    setError("");

    try {
      let parsed = JSON.parse(payload);

      if (tab === "certificate" && file) {
        const sb = createSupabaseBrowserClient();

        const safe = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
        const path = `certificates/${Date.now()}-${safe}`;

        const { error: uploadError } = await sb.storage
          .from("portfolio-assets")
          .upload(path, file, { upsert: false });

        if (uploadError) throw uploadError;

        const { data } = sb.storage
          .from("portfolio-assets")
          .getPublicUrl(path);

        parsed = {
          ...parsed,
          file_url: data.publicUrl,
          file_path: path,
        };
      }

      const res = await fetch("/api/admin/portfolio_content", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          kind: tab,
          title,
          payload: parsed,
          is_published: true,
        }),
      });

      const json = await readApiResponse(res);

      if (!res.ok) {
        throw new Error(json.error || `Save failed: ${res.status}`);
      }

      setTitle("");
      setPayload('{\n  "description": "",\n  "url": ""\n}');
      setFile(null);

      await load();
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Invalid JSON or save failed."
      );
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this record?")) return;

    setError("");

    try {
      const res = await fetch(
        `/api/admin/portfolio_content?id=${encodeURIComponent(id)}`,
        { method: "DELETE" }
      );

      const json = await readApiResponse(res);

      if (!res.ok) {
        throw new Error(json.error || `Delete failed: ${res.status}`);
      }

      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Delete failed.");
    }
  }

  async function logout() {
    const sb = createSupabaseBrowserClient();

    await sb.auth.signOut();

    router.replace("/admin/login");
    router.refresh();
  }

  const contentTab = [
    "project",
    "service",
    "pricing",
    "certificate",
  ].includes(tab);

  return (
    <main className="min-h-screen bg-[#06070b] text-white">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-5 sm:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] text-cyan-300">
            Deepanshu Soni
          </p>
          <h1 className="mt-1 text-2xl font-bold">
            Admin Dashboard
          </h1>
        </div>

        <div className="flex gap-3">
          <a
            href="/"
            className="rounded-xl border border-white/10 px-4 py-2 text-sm"
          >
            View website
          </a>

          <button
            onClick={logout}
            className="rounded-xl border border-white/10 px-4 py-2 text-sm"
          >
            Sign out
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 p-5 sm:p-8 lg:grid-cols-[230px_1fr]">
        <nav className="flex gap-2 overflow-x-auto lg:flex-col">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`shrink-0 rounded-xl px-4 py-3 text-left text-sm ${
                tab === t.id
                  ? "bg-cyan-400/15 text-cyan-200 ring-1 ring-cyan-300/20"
                  : "bg-white/[.03] text-slate-400 hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>

        <section className="min-w-0">
          <div className="mb-6">
            <p className="text-xs uppercase tracking-[.18em] text-slate-500">
              Control center
            </p>

            <h2 className="mt-1 text-2xl font-bold">
              {tabs.find((t) => t.id === tab)?.label}
            </h2>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-rose-400/20 bg-rose-400/10 p-3 text-sm text-rose-200">
              {error}
            </div>
          )}

          {tab === "overview" ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {tabs.slice(1).map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className="rounded-2xl border border-white/10 bg-[#0d111c] p-6 text-left hover:border-cyan-400/30"
                >
                  <p className="text-sm text-slate-400">
                    Manage
                  </p>

                  <p className="mt-2 text-xl font-semibold">
                    {t.label}
                  </p>

                  <p className="mt-4 text-xs text-cyan-300">
                    Open section →
                  </p>
                </button>
              ))}
            </div>
          ) : (
            <>
              <div className="mb-5 flex items-center justify-between">
                <p className="text-sm text-slate-400">
                  {loading
                    ? "Loading records…"
                    : `${rows.length} records`}
                </p>

                <button
                  onClick={load}
                  disabled={loading}
                  className="rounded-lg border border-white/10 px-3 py-2 text-xs disabled:opacity-50"
                >
                  Refresh
                </button>
              </div>

              {contentTab && (
                <form
                  onSubmit={add}
                  className="mb-7 rounded-2xl border border-white/10 bg-[#0d111c] p-5"
                >
                  <h3 className="font-semibold">
                    Add {tab}
                  </h3>

                  <label className="mt-4 block text-xs text-slate-400">
                    Title

                    <input
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white"
                    />
                  </label>

                  <label className="mt-4 block text-xs text-slate-400">
                    Details (JSON)

                    <textarea
                      rows={6}
                      value={payload}
                      onChange={(e) => setPayload(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 font-mono text-xs text-white"
                    />
                  </label>

                  {tab === "certificate" && (
                    <label className="mt-4 block text-xs text-slate-400">
                      Certificate PDF/image

                      <input
                        type="file"
                        accept="application/pdf,image/*"
                        onChange={(e) =>
                          setFile(e.target.files?.[0] || null)
                        }
                        className="mt-2 block w-full text-sm"
                      />
                    </label>
                  )}

                  <button
                    disabled={busy}
                    className="mt-4 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-5 py-2.5 text-sm font-bold text-slate-950 disabled:opacity-60"
                  >
                    {busy ? "Saving…" : "Save record"}
                  </button>
                </form>
              )}

              <div className="space-y-3">
                {rows.map((row) => (
                  <article
                    key={row.id}
                    className="rounded-2xl border border-white/10 bg-[#0d111c] p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold">
                          {row.title ||
                            row.name ||
                            row.email ||
                            row.project_type ||
                            row.path ||
                            row.event_name ||
                            "Record"}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {row.kind ||
                            row.created_at ||
                            row.budget ||
                            ""}
                        </p>
                      </div>

                      {row.kind && (
                        <button
                          onClick={() => remove(row.id)}
                          className="rounded-lg border border-rose-400/20 px-3 py-1.5 text-xs text-rose-300"
                        >
                          Delete
                        </button>
                      )}
                    </div>

                    <pre className="mt-3 overflow-x-auto whitespace-pre-wrap break-words text-xs text-slate-400">
                      {JSON.stringify(row.payload ?? row, null, 2)}
                    </pre>
                  </article>
                ))}

                {!loading && rows.length === 0 && (
                  <p className="rounded-2xl border border-dashed border-white/10 p-8 text-center text-sm text-slate-500">
                    No records yet.
                  </p>
                )}
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
