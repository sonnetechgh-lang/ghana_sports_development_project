"use client";

import { useState } from "react";
import { useAcademies, useSports, useCreateAcademy, useDeleteAcademy } from "@/lib/hooks";
import { FiPlus, FiTrash2, FiSearch } from "react-icons/fi";
import toast from "react-hot-toast";

export default function AcademiesPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sportFilter, setSportFilter] = useState("");
  const [regionFilter, setRegionFilter] = useState("");
  const [showCreate, setShowCreate] = useState(false);

  const { data: result, isLoading } = useAcademies({
    page,
    limit: 20,
    search: search || undefined,
    sportId: sportFilter || undefined,
    region: regionFilter || undefined,
  });
  const { data: sportsResult } = useSports({ limit: 100 });
  const createAcademy = useCreateAcademy();
  const deleteAcademy = useDeleteAcademy();

  const academies: any[] = result?.data || (Array.isArray(result) ? result : []);
  const meta = result?.meta || { total: 0, totalPages: 1 };
  const sports: any[] = sportsResult?.data || (Array.isArray(sportsResult) ? sportsResult : []);

  const [form, setForm] = useState({
    name: "",
    sportId: "",
    region: "",
    district: "",
    registrationNumber: "",
    contactPhone: "",
  });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createAcademy.mutateAsync({
        ...form,
        sportId: form.sportId || undefined,
      });
      toast.success("Academy registered!");
      setShowCreate(false);
      setForm({ name: "", sportId: "", region: "", district: "", registrationNumber: "", contactPhone: "" });
    } catch {
      toast.error("Failed to register academy");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to remove this academy?")) return;
    try {
      await deleteAcademy.mutateAsync(id);
      toast.success("Academy removed");
    } catch {
      toast.error("Failed to remove academy");
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Academies</h1>
        <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
          <FiPlus size={16} /> Register Academy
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
            placeholder="Search academies by name..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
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
          placeholder="Filter Region..."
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
                <th>Academy Name</th>
                <th>Sport</th>
                <th>Registration No.</th>
                <th>Region</th>
                <th>Status</th>
                <th style={{ width: 60 }}></th>
              </tr>
            </thead>
            <tbody>
              {academies.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", padding: 40, color: "#A1A1AA" }}>
                    No academies found
                  </td>
                </tr>
              ) : (
                academies.map((a: any) => (
                  <tr key={a.id}>
                    <td style={{ fontWeight: 600, color: "#18181B" }}>{a.name}</td>
                    <td>{a.sport?.name || "—"}</td>
                    <td>{a.registrationNumber || "—"}</td>
                    <td>{a.region || "—"}</td>
                    <td>
                      <span className={`badge ${a.verificationStatus === "verified" ? "badge-green" : a.verificationStatus === "rejected" ? "badge-gray" : "badge-blue"}`}>
                        {a.verificationStatus}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => handleDelete(a.id)}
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
            <h2 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 20px" }}>Register Academy</h2>
            <form onSubmit={handleCreate} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="form-group">
                <label className="form-label">Academy Name</label>
                <input className="form-input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Primary Sport</label>
                  <select className="form-input" value={form.sportId} onChange={(e) => setForm({ ...form, sportId: e.target.value })}>
                    <option value="">Select Sport</option>
                    {sports.map((s: any) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Reg. Number (Optional)</label>
                  <input className="form-input" value={form.registrationNumber} onChange={(e) => setForm({ ...form, registrationNumber: e.target.value })} />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Region</label>
                  <input className="form-input" value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">District</label>
                  <input className="form-input" value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Contact Phone</label>
                <input className="form-input" value={form.contactPhone} onChange={(e) => setForm({ ...form, contactPhone: e.target.value })} />
              </div>
              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
                <button type="button" className="btn btn-ghost" onClick={() => setShowCreate(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={createAcademy.isPending}>
                  {createAcademy.isPending ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
