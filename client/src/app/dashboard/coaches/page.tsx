"use client";

import { useState } from "react";
import { useCoaches, useSports, useCreateCoach, useDeleteCoach } from "@/lib/hooks";
import { FiPlus, FiTrash2, FiSearch } from "react-icons/fi";
import toast from "react-hot-toast";

export default function CoachesPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sportFilter, setSportFilter] = useState("");
  const [regionFilter, setRegionFilter] = useState("");
  const [showCreate, setShowCreate] = useState(false);

  const { data: result, isLoading } = useCoaches({
    page,
    limit: 20,
    sport: sportFilter || undefined,
    region: regionFilter || undefined,
  });
  const { data: sportsResult } = useSports({ limit: 100 });
  const createCoach = useCreateCoach();
  const deleteCoach = useDeleteCoach();

  const coaches: any[] = result?.data || (Array.isArray(result) ? result : []);
  const meta = result?.meta || { total: 0, totalPages: 1 };
  const sports: any[] = sportsResult?.data || (Array.isArray(sportsResult) ? sportsResult : []);

  const [form, setForm] = useState({
    certificationLevel: "",
    yearsExperience: "",
    primarySportId: "",
    region: "",
  });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createCoach.mutateAsync({
        ...form,
        yearsExperience: form.yearsExperience ? parseInt(form.yearsExperience) : undefined,
        primarySportId: form.primarySportId || undefined,
      } as any);
      toast.success("Coach profile created!");
      setShowCreate(false);
      setForm({ certificationLevel: "", yearsExperience: "", primarySportId: "", region: "" });
    } catch {
      toast.error("Failed to create coach profile");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this coach?")) return;
    try {
      await deleteCoach.mutateAsync(id);
      toast.success("Coach deleted");
    } catch {
      toast.error("Failed to delete coach");
    }
  };

  const filteredCoaches = coaches.filter((c: any) => {
    if (!search) return true;
    const name = c.user?.fullName?.toLowerCase() || "";
    return name.includes(search.toLowerCase());
  });

  return (
    <div>
      <div className="page-header">
        <h1>Coaches</h1>
        <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
          <FiPlus size={16} /> Add Coach
        </button>
      </div>

      {/* Filters */}
      <div
        style={{
          display: "flex",
          gap: 12,
          marginBottom: 20,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <div style={{ position: "relative", flex: "1 1 250px", maxWidth: 340 }}>
          <FiSearch size={16} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#A1A1AA" }} />
          <input
            className="form-input"
            placeholder="Search coaches..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: 36 }}
          />
        </div>
        <select
          className="form-input"
          style={{ width: 180 }}
          value={sportFilter}
          onChange={(e) => { setSportFilter(e.target.value); setPage(1); }}
        >
          <option value="">All Sports</option>
          {sports.map((s: any) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
        <input
          className="form-input"
          style={{ width: 160 }}
          placeholder="Region..."
          value={regionFilter}
          onChange={(e) => { setRegionFilter(e.target.value); setPage(1); }}
        />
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
                <th>Name</th>
                <th>Sport</th>
                <th>Certification</th>
                <th>Experience</th>
                <th>Region</th>
                <th>Status</th>
                <th style={{ width: 60 }}></th>
              </tr>
            </thead>
            <tbody>
              {filteredCoaches.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: "center", padding: 40, color: "#A1A1AA" }}>
                    No coaches found
                  </td>
                </tr>
              ) : (
                filteredCoaches.map((c: any) => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 600, color: "#18181B" }}>{c.user?.fullName || "—"}</td>
                    <td>{c.primarySport?.name || "—"}</td>
                    <td>{c.certificationLevel || "—"}</td>
                    <td>{c.yearsExperience ? `${c.yearsExperience} yrs` : "—"}</td>
                    <td>{c.region || "—"}</td>
                    <td>
                      <span className={`badge ${c.verificationStatus === "verified" ? "badge-green" : c.verificationStatus === "rejected" ? "badge-gray" : "badge-blue"}`}>
                        {c.verificationStatus}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => handleDelete(c.id)}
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
            <h2 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 20px" }}>Create Coach Profile</h2>
            <form onSubmit={handleCreate} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Certification Level</label>
                  <input className="form-input" placeholder="e.g. License A" value={form.certificationLevel} onChange={(e) => setForm({ ...form, certificationLevel: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Years of Experience</label>
                  <input type="number" min="0" className="form-input" value={form.yearsExperience} onChange={(e) => setForm({ ...form, yearsExperience: e.target.value })} />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Primary Sport</label>
                  <select className="form-input" value={form.primarySportId} onChange={(e) => setForm({ ...form, primarySportId: e.target.value })}>
                    <option value="">Select Sport</option>
                    {sports.map((s: any) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Region</label>
                  <input className="form-input" placeholder="e.g. Greater Accra" value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} />
                </div>
              </div>
              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
                <button type="button" className="btn btn-ghost" onClick={() => setShowCreate(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={createCoach.isPending}>
                  {createCoach.isPending ? "Creating..." : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
