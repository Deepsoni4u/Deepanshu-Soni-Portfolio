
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
  data?: Row;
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

async function readApiResponse(res: Response): Promise<ApiResponse> {
  const text = await res.text();

  if (!text.trim()) {
    throw new Error(`API returned an empty response. HTTP status: ${res.status}`);
  }

  try {
    return JSON.parse(text) as ApiResponse;
  } catch {
    throw new Error(`Invalid API response. HTTP ${res.status}: ${text.slice(0, 300)}`);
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
  const [editingId, setEditingId] = useState<string | null>(null);
  const [fileInputVersion, setFileInputVersion] = useState(0);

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

  const contentTab = [
    "project",
    "service",
    "pricing",
    "certificate",
  ].includes(tab);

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
        ((json.data as Row[] | undefined) || []).filter(
          (r) => resource !== "portfolio_content" || r.kind === tab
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

  function resetForm() {
    setTitle("");
    setPayload('{\n  "description": "",\n  "url": ""\n}');
    setFile(null);
    setEditingId(null);
    setFileInputVersion((v) => v + 1);
  }

  function startEdit(row: Row) {
    setEditingId(row.id);
    setTitle(row.title || "");
    setPayload(JSON.stringify(row.payload || {}, null, 2));
    setFile(null);
    setFileInputVersion((v) => v + 1);
    setError("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function uploadSelectedFile(parsed: Record<string, unknown>) {
    if (!file) return parsed;

    const allowedImage = file.type.startsWith("image/");
    const allowedCertificate =
      allowedImage || file.type === "application/pdf";

    if (tab === "project" && !allowedImage) {
      throw new Error("Project ke liye sirf image file upload karein.");
    }

    if (tab === "certificate" && !allowedCertificate) {
      throw new Error("Certificate ke liye PDF ya image upload karein.");
    }

    const maxSize = 10 * 1024 * 1024;

    if (file.size > maxSize) {
      throw new Error("File size 10 MB se kam honi chahiye.");
    }

    const sb = createSupabaseBrowserClient();
    const safe = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
    const folder = tab === "project" ? "projects" : "certificates";
    const path = `${folder}/${Date.now()}-${safe}`;

    const { error: uploadError } = await sb.storage
      .from("portfolio-assets")
      .upload(path, file, { upsert: false });

    if (uploadError) throw uploadError;

    const { data } = sb.storage
      .from("portfolio-assets")
      .getPublicUrl(path);

    if (tab === "project") {
      return {
        ...parsed,
        image: data.publicUrl,
        image_path: path,
      };
    }

    if (tab === "certificate") {
      return {
        ...parsed,
        file_url: data.publicUrl,
        file_path: path,
      };
    }

    return parsed;
  }

  async function saveRecord(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setBusy(true);
    setError("");

    try {
      const parsed = JSON.parse(payload);

      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Details JSON ek object hona chahiye.");
      }

      const updatedPayload = await uploadSelectedFile(parsed);

      const isEditing = Boolean(editingId);

      const body = {
        ...(isEditing ? { id: editingId } : { kind: tab }),
        title: title.trim(),
        payload: updatedPayload,
        is_published: true,
      };

      const res = await fetch("/api/admin/portfolio_content", {
        method: isEditing ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const json = await readApiResponse(res);

      if (!res.ok) {
        throw new Error(
          json.error || `${isEditing ? "Update" : "Save"} failed: ${res.status}`
        );
      }

      resetForm();
      await load();
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Invalid JSON or save failed."
      );
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("Are you sure you want to delete this record?")) return;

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

      if (editingId === id) resetForm();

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
              onClick={() => {
                resetForm();
                setTab(t.id);
              }}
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
                  <p className="text-sm text-slate-400">Manage</p>
                  <p className="mt-2 text-xl font-semibold">{t.label}</p>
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
                  {loading ? "Loading records…" : `${rows.length} records`}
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
                  onSubmit={saveRecord}
                  className="mb-7 rounded-2xl border border-white/10 bg-[#0d111c] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-semibold">
                      {editingId ? `Edit ${tab}` : `Add ${tab}`}
                    </h3>

                    {editingId && (
                      <span className="rounded-lg bg-amber-400/10 px-3 py-1 text-xs text-amber-300">
                        Editing record
                      </span>
                    )}
                  </div>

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
                      rows={7}
                      value={payload}
                      onChange={(e) => setPayload(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 font-mono text-xs text-white"
                    />
                  </label>

                  {(tab === "project" || tab === "certificate") && (
                    <label className="mt-4 block text-xs text-slate-400">
                      {tab === "project"
                        ? "Project image"
                        : "Certificate PDF / image"}

                      <input
                        key={fileInputVersion}
                        type="file"
                        accept={
                          tab === "project"
                            ? "image/*"
                            : "application/pdf,image/*"
                        }
                        onChange={(e) =>
                          setFile(e.target.files?.[0] || null)
                        }
                        className="mt-2 block w-full text-sm text-slate-300 file:mr-4 file:rounded-lg file:border-0 file:bg-cyan-400/10 file:px-4 file:py-2 file:text-cyan-200"
                      />

                      <span className="mt-2 block text-[11px] text-slate-500">
                        {tab === "project"
                          ? "Upload an image up to 10 MB. Existing image stays if no new file is selected."
                          : "Upload a PDF or image up to 10 MB. Existing file stays if no new file is selected."}
                      </span>
                    </label>
                  )}

                  {file && (
                    <p className="mt-2 text-xs text-cyan-300">
                      Selected: {file.name}
                    </p>
                  )}

                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      type="submit"
                      disabled={busy}
                      className="rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-5 py-2.5 text-sm font-bold text-slate-950 disabled:opacity-60"
                    >
                      {busy
                        ? "Please wait…"
                        : editingId
                          ? "Update record"
                          : "Save record"}
                    </button>

                    {editingId && (
                      <button
                        type="button"
                        onClick={resetForm}
                        disabled={busy}
                        className="rounded-xl border border-white/10 px-5 py-2.5 text-sm text-slate-300"
                      >
                        Cancel edit
                      </button>
                    )}
                  </div>
                </form>
              )}

              <div className="space-y-3">
                {rows.map((row) => (
                  <article
                    key={row.id}
                    className="rounded-2xl border border-white/10 bg-[#0d111c] p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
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
                          {row.kind || row.created_at || row.budget || ""}
                        </p>
                      </div>

                      {row.kind && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => startEdit(row)}
                            className="rounded-lg border border-cyan-400/20 px-3 py-1.5 text-xs text-cyan-300 hover:bg-cyan-400/10"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => remove(row.id)}
                            className="rounded-lg border border-rose-400/20 px-3 py-1.5 text-xs text-rose-300 hover:bg-rose-400/10"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </div>

                    {typeof row.payload?.image === "string" &&
                      row.payload.image && (
                        <img
                          src={row.payload.image}
                          alt={row.title || "Project image"}
                          className="mt-4 h-40 w-full rounded-xl border border-white/10 object-cover sm:w-64"
                        />
                      )}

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
