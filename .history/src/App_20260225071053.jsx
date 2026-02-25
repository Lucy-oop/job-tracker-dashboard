// src/App.jsx
import { useEffect, useMemo, useState } from "react";
import "./App.css";

import Header from "./components/Header";
import Stats from "./components/Stats";
import FilterBar from "./components/FilterBar";
import JobCard from "./components/JobCard";
import JobModal from "./components/JobModal";
import JobForm from "./components/JobForm";

// ✅ Option A (Express API)
const API_BASE =
  (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_API_URL) ||
  (typeof process !== "undefined" && process.env && process.env.REACT_APP_API_URL) ||
  "http://localhost:4000";

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  async function apiFetch(path, options) {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });

    // handle 204
    if (res.status === 204) return null;

    const isJson = (res.headers.get("content-type") || "").includes("application/json");
    const body = isJson ? await res.json() : await res.text();

    if (!res.ok) {
      const msg =
        (typeof body === "object" && (body.error || body.message)) ||
        (typeof body === "string" && body) ||
        `Request failed (${res.status})`;
      throw new Error(msg);
    }

    return body;
  }

  async function loadJobs() {
    setLoading(true);
    setApiError("");
    try {
      const data = await apiFetch("/jobs");
      setJobs(Array.isArray(data) ? data : []);
    } catch (e) {
      setJobs([]);
      setApiError(e?.message || "Could not load jobs from API.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadJobs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs
      .filter((j) => (statusFilter === "All" ? true : j.status === statusFilter))
      .filter((j) => {
        if (!q) return true;
        return (
          j.company.toLowerCase().includes(q) ||
          j.role.toLowerCase().includes(q) ||
          (j.location || "").toLowerCase().includes(q)
        );
      })
      .sort((a, b) => (a.date < b.date ? 1 : -1));
  }, [jobs, query, statusFilter]);

  const stats = useMemo(() => {
    const base = { total: jobs.length, Applied: 0, Interview: 0, Offer: 0, Rejected: 0 };
    for (const j of jobs) base[j.status] = (base[j.status] ?? 0) + 1;
    return base;
  }, [jobs]);

  function openAdd() {
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(job) {
    setEditing(job);
    setModalOpen(true);
  }

  async function saveJob(job) {
    setApiError("");
    try {
      // ✅ Edit (PATCH)
      if (editing?.id) {
        const updated = await apiFetch(`/jobs/${editing.id}`, {
          method: "PATCH",
          body: JSON.stringify(job),
        });
        setJobs((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      } else {
        // ✅ Add (POST)
        const created = await apiFetch("/jobs", {
          method: "POST",
          body: JSON.stringify(job),
        });
        setJobs((prev) => [created, ...prev]);
      }

      setModalOpen(false);
      setEditing(null);
    } catch (e) {
      setApiError(e?.message || "Could not save job.");
    }
  }

  async function deleteJob(id) {
    setApiError("");
    try {
      await apiFetch(`/jobs/${id}`, { method: "DELETE" });
      setJobs((prev) => prev.filter((p) => p.id !== id));
    } catch (e) {
      setApiError(e?.message || "Could not delete job.");
    }
  }

  return (
    <>
      <Header onAddJob={openAdd} />

      <div className="mx-auto max-w-6xl px-4 py-6 space-y-6">
        {/* Optional: API status box */}
        {(loading || apiError) && (
          <div className="rounded-3xl border border-black/10 bg-white p-4">
            <div className="text-sm">
              <span className="font-semibold">API:</span>{" "}
              <span className="text-black/70">{API_BASE}</span>
              {loading ? <span className="ml-2 text-black/60">Loading…</span> : null}
            </div>
            {apiError ? (
              <div className="mt-2 text-sm text-black/70">
                <span className="font-semibold">Error:</span> {apiError}
              </div>
            ) : null}
            <button
              className="mt-3 rounded-xl border border-black/10 px-3 py-2 text-sm hover:bg-black/5"
              onClick={loadJobs}
              type="button"
            >
              Refresh
            </button>
          </div>
        )}

        <Stats stats={stats} />

        <FilterBar
          query={query}
          setQuery={setQuery}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          filteredCount={filtered.length}
          onAdd={openAdd}
        />

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {filtered.map((job) => (
            <JobCard key={job.id} job={job} onEdit={openEdit} onDelete={deleteJob} />
          ))}
        </section>

        <JobModal
          open={modalOpen}
          title={editing ? "Edit Job" : "Add Job"}
          onClose={() => setModalOpen(false)}
        >
          <JobForm
            initial={editing}
            onCancel={() => setModalOpen(false)}
            onSave={saveJob}
          />
        </JobModal>
      </div>
    </>
  );
}