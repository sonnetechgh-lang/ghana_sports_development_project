"use client";

import { useState } from "react";
import { useTeams, useSports, useCoaches, useSchools, useAcademies, useCreateTeam, useDeleteTeam } from "@/lib/hooks";
import { FiPlus, FiTrash2, FiSearch, FiUsers } from "react-icons/fi";
import toast from "react-hot-toast";
import Link from "next/link";

export default function TeamsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sportFilter, setSportFilter] = useState("");
  const [showCreate, setShowCreate] = useState(false);

  const { data: result, isLoading } = useTeams({
    page,
    limit: 20,
    search: search || undefined,
    sportId: sportFilter || undefined,
  });

  const { data: sportsResult } = useSports({ limit: 100 });
  const { data: coachesResult } = useCoaches({ limit: 100 });
  const { data: schoolsResult } = useSchools({ limit: 100 });
  const { data: academiesResult } = useAcademies({ limit: 100 });

  const createTeam = useCreateTeam();
  const deleteTeam = useDeleteTeam();

  const teams: any[] = result?.data || (Array.isArray(result) ? result : []);
  const meta = result?.meta || { total: 0, totalPages: 1 };
  
  const sports: any[] = sportsResult?.data || (Array.isArray(sportsResult) ? sportsResult : []);
  const coaches: any[] = coachesResult?.data || (Array.isArray(coachesResult) ? coachesResult : []);
  const schools: any[] = schoolsResult?.data || (Array.isArray(schoolsResult) ? schoolsResult : []);
  const academies: any[] = academiesResult?.data || (Array.isArray(academiesResult) ? academiesResult : []);

  const [form, setForm] = useState({
    name: "",
    sportId: "",
    coachId: "",
    schoolId: "",
    academyId: "",
  });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createTeam.mutateAsync({
        ...form,
        sportId: form.sportId || undefined,
        coachId: form.coachId || undefined,
        schoolId: form.schoolId || undefined,
        academyId: form.academyId || undefined,
      });
      toast.success("Team created!");
      setShowCreate(false);
      setForm({ name: "", sportId: "", coachId: "", schoolId: "", academyId: "" });
    } catch {
      toast.error("Failed to create team");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this team?")) return;
    try {
      await deleteTeam.mutateAsync(id);
      toast.success("Team deleted");
    } catch {
      toast.error("Failed to delete team");
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Teams</h1>
        <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
          <FiPlus size={16} /> Create Team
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
            placeholder="Search teams by name..."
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
                <th>Team Name</th>
                <th>Sport</th>
                <th>Affiliation</th>
                <th>Coach</th>
                <th>Roster</th>
                <th style={{ width: 60 }}></th>
              </tr>
            </thead>
            <tbody>
              {teams.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", padding: 40, color: "#A1A1AA" }}>
                    No teams found
                  </td>
                </tr>
              ) : (
                teams.map((t: any) => (
                  <tr key={t.id}>
                    <td>
                      <Link href={`/dashboard/teams/${t.id}`} style={{ fontWeight: 600, color: "#2563EB", textDecoration: "none" }}>
                        {t.name}
                      </Link>
                    </td>
                    <td>{t.sport?.name || "—"}</td>
                    <td>
                      {t.school ? `School: ${t.school.name}` : t.academy ? `Academy: ${t.academy.name}` : "—"}
                    </td>
                    <td>{t.coach?.user?.fullName || "—"}</td>
                    <td>
                      <span className="badge badge-gray">
                        <FiUsers style={{ marginRight: 4 }} /> 
                        {t._count?.members || 0}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => handleDelete(t.id)}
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
            <h2 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 20px" }}>Create Team</h2>
            <form onSubmit={handleCreate} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="form-group">
                <label className="form-label">Team Name <span style={{color: "red"}}>*</span></label>
                <input className="form-input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Sport (Optional)</label>
                  <select className="form-input" value={form.sportId} onChange={(e) => setForm({ ...form, sportId: e.target.value })}>
                    <option value="">Select Sport...</option>
                    {sports.map((s: any) => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Coach (Optional)</label>
                  <select className="form-input" value={form.coachId} onChange={(e) => setForm({ ...form, coachId: e.target.value })}>
                    <option value="">Select Coach...</option>
                    {coaches.map((c: any) => <option key={c.id} value={c.id}>{c.user?.fullName}</option>)}
                  </select>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Link School (Optional)</label>
                  <select className="form-input" value={form.schoolId} onChange={(e) => setForm({ ...form, schoolId: e.target.value, academyId: "" })}>
                    <option value="">None...</option>
                    {schools.map((s: any) => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Link Academy (Optional)</label>
                  <select className="form-input" value={form.academyId} onChange={(e) => setForm({ ...form, academyId: e.target.value, schoolId: "" })}>
                    <option value="">None...</option>
                    {academies.map((a: any) => <option key={a.id} value={a.id}>{a.name}</option>)}
                  </select>
                </div>
              </div>

              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
                <button type="button" className="btn btn-ghost" onClick={() => setShowCreate(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={createTeam.isPending}>
                  {createTeam.isPending ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
