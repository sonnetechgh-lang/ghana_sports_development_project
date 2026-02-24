"use client";

import { useState } from "react";
import { usePerformanceRecords, useAthletes, useCompetitions, useCreatePerformanceRecord, useDeletePerformanceRecord } from "@/lib/hooks";
import { FiPlus, FiTrash2, FiSearch, FiTrendingUp } from "react-icons/fi";
import toast from "react-hot-toast";

export default function PerformanceRecordsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [athleteFilter, setAthleteFilter] = useState("");
  const [competitionFilter, setCompetitionFilter] = useState("");
  const [showCreate, setShowCreate] = useState(false);

  const { data: result, isLoading } = usePerformanceRecords({
    page,
    limit: 20,
    metricName: search || undefined,
    athleteId: athleteFilter || undefined,
    competitionId: competitionFilter || undefined,
  });

  const { data: athletesResult } = useAthletes({ limit: 200 });
  const { data: compsResult } = useCompetitions({ limit: 100 });

  const createRecord = useCreatePerformanceRecord();
  const deleteRecord = useDeletePerformanceRecord();

  const records: any[] = result?.data || (Array.isArray(result) ? result : []);
  const meta = result?.meta || { total: 0, totalPages: 1 };
  
  const athletes: any[] = athletesResult?.data || (Array.isArray(athletesResult) ? athletesResult : []);
  const competitions: any[] = compsResult?.data || (Array.isArray(compsResult) ? compsResult : []);

  const [form, setForm] = useState({
    athleteId: "",
    competitionId: "",
    metricName: "",
    metricValue: "",
  });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createRecord.mutateAsync({
        ...form,
        competitionId: form.competitionId || undefined,
      });
      toast.success("Performance record created!");
      setShowCreate(false);
      setForm({ athleteId: "", competitionId: "", metricName: "", metricValue: "" });
    } catch {
      toast.error("Failed to record metric");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this performance record permanently?")) return;
    try {
      await deleteRecord.mutateAsync(id);
      toast.success("Record deleted");
    } catch {
      toast.error("Failed to delete record");
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Performance & Scouting</h1>
        <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
          <FiPlus size={16} /> Record Metric
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ position: "relative", flex: "1 1 250px", maxWidth: 340 }}>
          <FiSearch size={16} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#A1A1AA" }} />
          <input
            className="form-input"
            placeholder="Search metric name (e.g., 100m Sprint)..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            style={{ paddingLeft: 36 }}
          />
        </div>

        <select
          className="form-input"
          style={{ width: 220 }}
          value={athleteFilter}
          onChange={(e) => { setAthleteFilter(e.target.value); setPage(1); }}
        >
          <option value="">All Athletes</option>
          {athletes.map((a: any) => (
            <option key={a.id} value={a.id}>{a.user?.fullName} {a.primaryPosition ? `(${a.primaryPosition})` : ""}</option>
          ))}
        </select>

        <select
          className="form-input"
          style={{ width: 220 }}
          value={competitionFilter}
          onChange={(e) => { setCompetitionFilter(e.target.value); setPage(1); }}
        >
          <option value="">All Competitions</option>
          {competitions.map((c: any) => (
            <option key={c.id} value={c.id}>{c.name}</option>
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
                <th>Athlete</th>
                <th>Metric Name</th>
                <th>Value Achieved</th>
                <th>Competition / Event</th>
                <th>Recorded Date</th>
                <th>Scout / Staff</th>
                <th style={{ width: 60 }}></th>
              </tr>
            </thead>
            <tbody>
              {records.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: "center", padding: 40, color: "#A1A1AA" }}>
                    No performance records found
                  </td>
                </tr>
              ) : (
                records.map((r: any) => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 600, color: "#18181B" }}>{r.athlete?.user?.fullName || "—"}</td>
                    <td style={{ display: "flex", alignItems: "center", gap: 6, color: "#3B82F6" }}>
                      <FiTrendingUp /> {r.metricName}
                    </td>
                    <td style={{ fontWeight: 700, fontSize: 16 }}>{r.metricValue}</td>
                    <td>{r.competition?.name || <span style={{ color: "#A1A1AA" }}>Independent Trial</span>}</td>
                    <td>{new Date(r.createdAt).toLocaleDateString()}</td>
                    <td>{r.recorder?.fullName || "—"}</td>
                    <td>
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => handleDelete(r.id)}
                        style={{ color: "#EF4444" }}
                      >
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
            <button
              key={p}
              className={`btn btn-sm ${p === page ? "btn-primary" : "btn-ghost"}`}
              onClick={() => setPage(p)}
            >
              {p}
            </button>
          ))}
        </div>
      )}

      {/* Create Modal */}
      {showCreate && (
        <div className="modal-overlay" onClick={() => setShowCreate(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 20px" }}>Record Performance Metric</h2>
            <form onSubmit={handleCreate} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              
              <div className="form-group">
                <label className="form-label">Athlete <span style={{color: "red"}}>*</span></label>
                <select className="form-input" required value={form.athleteId} onChange={(e) => setForm({ ...form, athleteId: e.target.value })}>
                  <option value="">Select Athlete...</option>
                  {athletes.map((a: any) => <option key={a.id} value={a.id}>{a.user?.fullName}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Competition (Optional Validation)</label>
                <select className="form-input" value={form.competitionId} onChange={(e) => setForm({ ...form, competitionId: e.target.value })}>
                  <option value="">None (Independent Trial)...</option>
                  {competitions.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Metric Name <span style={{color: "red"}}>*</span></label>
                  <input 
                    className="form-input" 
                    placeholder="e.g. 100m Sprint Time" 
                    required 
                    value={form.metricName} 
                    onChange={(e) => setForm({ ...form, metricName: e.target.value })} 
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Value Achieved <span style={{color: "red"}}>*</span></label>
                  <input 
                    className="form-input" 
                    placeholder="e.g. 9.85s" 
                    required 
                    value={form.metricValue} 
                    onChange={(e) => setForm({ ...form, metricValue: e.target.value })} 
                  />
                </div>
              </div>

              <p style={{ fontSize: 13, color: "#71717a", marginTop: 4 }}>
                This record will be permanently attached to the athlete's passport profile and stamped with your agent authorization signature.
              </p>

              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
                <button type="button" className="btn btn-ghost" onClick={() => setShowCreate(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={createRecord.isPending}>
                  {createRecord.isPending ? "Recording..." : "Save Metric"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
