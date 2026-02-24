"use client";

import { useState } from "react";
import { useSponsorships, useAthletes, useFacilities, useCompetitions, useCreateSponsorship, useDeleteSponsorship, useUpdateSponsorship } from "@/lib/hooks";
import { FiPlus, FiTrash2, FiDollarSign, FiCheck, FiXCircle } from "react-icons/fi";
import toast from "react-hot-toast";

export default function SponsorshipsPage() {
  const [page, setPage] = useState(1);
  const [targetTypeFilter, setTargetTypeFilter] = useState("");
  const [showCreate, setShowCreate] = useState(false);

  const { data: result, isLoading } = useSponsorships({
    page,
    limit: 20,
    sponsorshipType: targetTypeFilter || undefined,
  });

  const { data: athletesResult } = useAthletes({ limit: 100 });
  const { data: facilitiesResult } = useFacilities({ limit: 100 });
  const { data: compsResult } = useCompetitions({ limit: 100 });

  const createSponsorship = useCreateSponsorship();
  const updateSponsorship = useUpdateSponsorship();
  const deleteSponsorship = useDeleteSponsorship();

  const sponsorships: any[] = result?.data || (Array.isArray(result) ? result : []);
  const meta = result?.meta || { total: 0, totalPages: 1 };
  
  const athletes: any[] = athletesResult?.data || [];
  const facilities: any[] = facilitiesResult?.data || [];
  const competitions: any[] = compsResult?.data || [];

  const [form, setForm] = useState({
    sponsorshipType: "athlete",
    amount: "",
    athleteId: "",
    facilityId: "",
    competitionId: "",
  });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createSponsorship.mutateAsync({
        sponsorshipType: form.sponsorshipType,
        amount: parseFloat(form.amount),
        athleteId: form.sponsorshipType === "athlete" ? form.athleteId : undefined,
        facilityId: form.sponsorshipType === "facility" ? form.facilityId : undefined,
        competitionId: form.sponsorshipType === "competition" ? form.competitionId : undefined,
      });
      toast.success("Sponsorship pledge recorded!");
      setShowCreate(false);
      setForm({ ...form, amount: "" });
    } catch {
      toast.error("Failed to record pledge");
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      await updateSponsorship.mutateAsync({ id, status: newStatus });
      toast.success(`Status updated to ${newStatus}`);
    } catch {
      toast.error("Failed to update status");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Permanently delete this sponsorship?")) return;
    try {
      await deleteSponsorship.mutateAsync(id);
      toast.success("Record deleted");
    } catch {
      toast.error("Failed to delete record");
    }
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-GH', { style: 'currency', currency: 'GHS' }).format(val);
  };

  return (
    <div>
      <div className="page-header">
        <h1>Sponsorships & Investment</h1>
        <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
          <FiPlus size={16} /> New Pledge
        </button>
      </div>

      <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
        <select
          className="form-input"
          style={{ width: 200 }}
          value={targetTypeFilter}
          onChange={(e) => { setTargetTypeFilter(e.target.value); setPage(1); }}
        >
          <option value="">All Targets</option>
          <option value="athlete">Athletes</option>
          <option value="facility">Facilities</option>
          <option value="competition">Competitions</option>
        </select>
      </div>

      {isLoading ? (
        <div style={{ display: "flex", justifyContent: "center", padding: 40 }}>
          <div className="spinner" style={{ width: 32, height: 32 }} />
        </div>
      ) : (
        <div style={{ background: "white", borderRadius: 12, border: "1px solid #E4E4E7", overflow: "hidden" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Sponsor / Investor</th>
                <th>Target Type</th>
                <th>Beneficiary Name</th>
                <th>Amount Pledged</th>
                <th>Status</th>
                <th>Date</th>
                <th style={{ width: 120 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sponsorships.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: "center", padding: 40, color: "#A1A1AA" }}>
                    No sponsorships found
                  </td>
                </tr>
              ) : (
                sponsorships.map((s: any) => (
                  <tr key={s.id}>
                    <td style={{ fontWeight: 600 }}>{s.sponsorUser?.fullName || "—"}</td>
                    <td>
                      <span style={{ textTransform: "capitalize", fontSize: 13, background: "#F1F5F9", padding: "4px 8px", borderRadius: 4, fontWeight: 500 }}>
                        {s.sponsorshipType}
                      </span>
                    </td>
                    <td>
                      {s.sponsorshipType === 'athlete' && (s.athlete?.user?.fullName || '—')}
                      {s.sponsorshipType === 'facility' && (s.facility?.name || '—')}
                      {s.sponsorshipType === 'competition' && (s.competition?.name || '—')}
                    </td>
                    <td style={{ fontWeight: 700, color: "#10B981" }}>
                      {formatCurrency(Number(s.amount))}
                    </td>
                    <td>
                      <select 
                        className="form-input" 
                        style={{ padding: "4px 8px", fontSize: 13, height: 30 }}
                        value={s.status}
                        onChange={(e) => handleStatusChange(s.id, e.target.value)}
                        disabled={updateSponsorship.isPending}
                      >
                        <option value="pledged">🟡 Pledged</option>
                        <option value="active">🟢 Active</option>
                        <option value="completed">⚫ Completed</option>
                      </select>
                    </td>
                    <td style={{color: "#71717A"}}>{new Date(s.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button className="btn btn-ghost btn-sm" onClick={() => handleDelete(s.id)} style={{ color: "#EF4444" }}>
                        <FiTrash2 size={15} /> Delete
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
            <button key={p} className={`btn btn-sm ${p === page ? "btn-primary" : "btn-ghost"}`} onClick={() => setPage(p)}>
              {p}
            </button>
          ))}
        </div>
      )}

      {/* Create Modal */}
      {showCreate && (
        <div className="modal-overlay" onClick={() => setShowCreate(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 20px" }}>Log Sponsorship Pledge</h2>
            <form onSubmit={handleCreate} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              
              <div className="form-group">
                <label className="form-label">Sponsorship Target Type</label>
                <select className="form-input" value={form.sponsorshipType} onChange={(e) => setForm({ ...form, sponsorshipType: e.target.value })}>
                  <option value="athlete">Athlete / Player</option>
                  <option value="facility">Infrastructure / Facility</option>
                  <option value="competition">Tournament / Competition</option>
                </select>
              </div>

              {form.sponsorshipType === 'athlete' && (
                <div className="form-group">
                  <label className="form-label">Select Athlete Target <span style={{color: "red"}}>*</span></label>
                  <select className="form-input" required value={form.athleteId} onChange={(e) => setForm({ ...form, athleteId: e.target.value })}>
                    <option value="">Choose...</option>
                    {athletes.map((a: any) => <option key={a.id} value={a.id}>{a.user?.fullName}</option>)}
                  </select>
                </div>
              )}

              {form.sponsorshipType === 'facility' && (
                <div className="form-group">
                  <label className="form-label">Select Facility Target <span style={{color: "red"}}>*</span></label>
                  <select className="form-input" required value={form.facilityId} onChange={(e) => setForm({ ...form, facilityId: e.target.value })}>
                    <option value="">Choose...</option>
                    {facilities.map((f: any) => <option key={f.id} value={f.id}>{f.name}</option>)}
                  </select>
                </div>
              )}

              {form.sponsorshipType === 'competition' && (
                <div className="form-group">
                  <label className="form-label">Select Competition Target <span style={{color: "red"}}>*</span></label>
                  <select className="form-input" required value={form.competitionId} onChange={(e) => setForm({ ...form, competitionId: e.target.value })}>
                    <option value="">Choose...</option>
                    {competitions.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Pledge Amount (GHS) <span style={{color: "red"}}>*</span></label>
                <div style={{ position: "relative" }}>
                  <FiDollarSign style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#A1A1AA" }} />
                  <input 
                    type="number" 
                    step="0.01" 
                    className="form-input" 
                    style={{ paddingLeft: 32 }} 
                    placeholder="e.g. 5000" 
                    required 
                    value={form.amount} 
                    onChange={(e) => setForm({ ...form, amount: e.target.value })} 
                  />
                </div>
              </div>

              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
                <button type="button" className="btn btn-ghost" onClick={() => setShowCreate(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={createSponsorship.isPending}>
                  {createSponsorship.isPending ? "Logging..." : "Create Pledge Record"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
