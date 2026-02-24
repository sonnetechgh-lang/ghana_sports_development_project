"use client";

import { useState } from "react";
import { useCompetitions, useSports, useCreateCompetition, useDeleteCompetition } from "@/lib/hooks";
import { FiPlus, FiTrash2, FiCalendar } from "react-icons/fi";
import toast from "react-hot-toast";

const LEVELS = ["district", "regional", "national"];
const STATUSES = ["upcoming", "ongoing", "completed"];

const statusBadge: Record<string, string> = {
  upcoming: "badge-blue",
  ongoing: "badge-gold",
  completed: "badge-green",
};

export default function CompetitionsPage() {
  const [page, setPage] = useState(1);
  const [sportFilter, setSportFilter] = useState("");
  const [levelFilter, setLevelFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [showCreate, setShowCreate] = useState(false);

  const { data: result, isLoading } = useCompetitions({
    page,
    limit: 20,
    sport: sportFilter || undefined,
    level: levelFilter || undefined,
    status: statusFilter || undefined,
  });
  const { data: sportsResult } = useSports({ limit: 100 });
  const createComp = useCreateCompetition();
  const deleteComp = useDeleteCompetition();

  const competitions: any[] = result?.data || (Array.isArray(result) ? result : []);
  const meta = result?.meta || { total: 0, totalPages: 1 };
  const sports: any[] = sportsResult?.data || (Array.isArray(sportsResult) ? sportsResult : []);

  const [form, setForm] = useState({
    name: "",
    sportId: "",
    level: "district",
    startDate: "",
    endDate: "",
    status: "upcoming",
  });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createComp.mutateAsync({
        name: form.name,
        sportId: form.sportId || undefined,
        level: form.level,
        startDate: form.startDate || undefined,
        endDate: form.endDate || undefined,
        status: form.status,
      } as any);
      toast.success("Competition created!");
      setShowCreate(false);
    } catch {
      toast.error("Failed to create competition");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this competition?")) return;
    try {
      await deleteComp.mutateAsync(id);
      toast.success("Competition deleted");
    } catch {
      toast.error("Failed to delete");
    }
  };

  const formatDate = (d: string | null) => {
    if (!d) return "—";
    return new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  };

  return (
    <div>
      <div className="page-header">
        <h1>Competitions</h1>
        <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
          <FiPlus size={16} /> New Competition
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        <select className="form-input" style={{ width: 160 }} value={sportFilter} onChange={(e) => { setSportFilter(e.target.value); setPage(1); }}>
          <option value="">All Sports</option>
          {sports.map((s: any) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
        <select className="form-input" style={{ width: 140 }} value={levelFilter} onChange={(e) => { setLevelFilter(e.target.value); setPage(1); }}>
          <option value="">All Levels</option>
          {LEVELS.map((l) => (
            <option key={l} value={l}>{l.charAt(0).toUpperCase() + l.slice(1)}</option>
          ))}
        </select>
        <select className="form-input" style={{ width: 140 }} value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
          <option value="">All Statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      {isLoading ? (
        <div style={{ display: "flex", justifyContent: "center", padding: 40 }}>
          <div className="spinner" style={{ width: 32, height: 32 }} />
        </div>
      ) : (
        <div style={{ background: "white", borderRadius: 12, border: "1px solid #E4E4E7", overflow: "hidden" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Competition</th>
                <th>Sport</th>
                <th>Level</th>
                <th>Dates</th>
                <th>Status</th>
                <th style={{ width: 60 }}></th>
              </tr>
            </thead>
            <tbody>
              {competitions.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", padding: 40, color: "#A1A1AA" }}>No competitions found</td>
                </tr>
              ) : (
                competitions.map((c: any) => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 600, color: "#18181B" }}>{c.name}</td>
                    <td>{c.sport?.name || "—"}</td>
                    <td style={{ textTransform: "capitalize" }}>{c.level}</td>
                    <td style={{ fontSize: 13, color: "#52525B" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <FiCalendar size={13} />
                        {formatDate(c.startDate)} – {formatDate(c.endDate)}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${statusBadge[c.status] || "badge-gray"}`}>{c.status}</span>
                    </td>
                    <td>
                      <button className="btn btn-ghost btn-sm" onClick={() => handleDelete(c.id)} style={{ color: "#EF4444" }}>
                        <FiTrash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {meta.totalPages > 1 && (
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 20 }}>
          {Array.from({ length: meta.totalPages }, (_, i) => i + 1).map((p) => (
            <button key={p} className={`btn btn-sm ${p === page ? "btn-primary" : "btn-ghost"}`} onClick={() => setPage(p)}>{p}</button>
          ))}
        </div>
      )}

      {/* Create Modal */}
      {showCreate && (
        <div className="modal-overlay" onClick={() => setShowCreate(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 20px" }}>New Competition</h2>
            <form onSubmit={handleCreate} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="form-group">
                <label className="form-label">Competition Name *</label>
                <input className="form-input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Sport</label>
                  <select className="form-input" value={form.sportId} onChange={(e) => setForm({ ...form, sportId: e.target.value })}>
                    <option value="">Select</option>
                    {sports.map((s: any) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Level *</label>
                  <select className="form-input" value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })}>
                    {LEVELS.map((l) => (
                      <option key={l} value={l}>{l.charAt(0).toUpperCase() + l.slice(1)}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Start Date</label>
                  <input type="date" className="form-input" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">End Date</label>
                  <input type="date" className="form-input" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
                </div>
              </div>
              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
                <button type="button" className="btn btn-ghost" onClick={() => setShowCreate(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={createComp.isPending}>
                  {createComp.isPending ? "Creating..." : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
