"use client";

import { useState } from "react";
import { useFacilities, useSports, useCreateFacility, useDeleteFacility } from "@/lib/hooks";
import { FiPlus, FiTrash2, FiSearch, FiStar } from "react-icons/fi";
import toast from "react-hot-toast";

const FACILITY_TYPES = ["pitch", "court", "track", "gym", "multipurpose"];
const OWNER_TYPES = ["school", "community", "private_owner", "government"];

export default function FacilitiesPage() {
  const [page, setPage] = useState(1);
  const [sportFilter, setSportFilter] = useState("");
  const [regionFilter, setRegionFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [showCreate, setShowCreate] = useState(false);

  const { data: result, isLoading } = useFacilities({
    page,
    limit: 20,
    sport: sportFilter || undefined,
    region: regionFilter || undefined,
    type: typeFilter || undefined,
  });
  const { data: sportsResult } = useSports({ limit: 100 });
  const createFacility = useCreateFacility();
  const deleteFacility = useDeleteFacility();

  const facilities: any[] = result?.data || (Array.isArray(result) ? result : []);
  const meta = result?.meta || { total: 0, totalPages: 1 };
  const sports: any[] = sportsResult?.data || (Array.isArray(sportsResult) ? sportsResult : []);

  const [form, setForm] = useState({
    name: "",
    facilityType: "pitch",
    sportId: "",
    region: "",
    district: "",
    gpsLatitude: "",
    gpsLongitude: "",
    conditionRating: "",
    capacity: "",
    ownerType: "",
  });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createFacility.mutateAsync({
        name: form.name,
        facilityType: form.facilityType,
        sportId: form.sportId || undefined,
        region: form.region || undefined,
        district: form.district || undefined,
        gpsLatitude: form.gpsLatitude ? parseFloat(form.gpsLatitude) : undefined,
        gpsLongitude: form.gpsLongitude ? parseFloat(form.gpsLongitude) : undefined,
        conditionRating: form.conditionRating ? parseInt(form.conditionRating) : undefined,
        capacity: form.capacity ? parseInt(form.capacity) : undefined,
        ownerType: form.ownerType || undefined,
      } as any);
      toast.success("Facility created!");
      setShowCreate(false);
    } catch {
      toast.error("Failed to create facility");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this facility?")) return;
    try {
      await deleteFacility.mutateAsync(id);
      toast.success("Facility deleted");
    } catch {
      toast.error("Failed to delete");
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Facilities</h1>
        <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
          <FiPlus size={16} /> Add Facility
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        <select className="form-input" style={{ width: 160 }} value={typeFilter} onChange={(e) => { setTypeFilter(e.target.value); setPage(1); }}>
          <option value="">All Types</option>
          {FACILITY_TYPES.map((t) => (
            <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
          ))}
        </select>
        <select className="form-input" style={{ width: 160 }} value={sportFilter} onChange={(e) => { setSportFilter(e.target.value); setPage(1); }}>
          <option value="">All Sports</option>
          {sports.map((s: any) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
        <input className="form-input" style={{ width: 160 }} placeholder="Region..." value={regionFilter} onChange={(e) => { setRegionFilter(e.target.value); setPage(1); }} />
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
                <th>Type</th>
                <th>Sport</th>
                <th>Region</th>
                <th>Rating</th>
                <th>Owner</th>
                <th style={{ width: 60 }}></th>
              </tr>
            </thead>
            <tbody>
              {facilities.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: "center", padding: 40, color: "#A1A1AA" }}>No facilities found</td>
                </tr>
              ) : (
                facilities.map((f: any) => (
                  <tr key={f.id}>
                    <td style={{ fontWeight: 600, color: "#18181B" }}>{f.name}</td>
                    <td><span className="badge badge-blue">{f.facilityType}</span></td>
                    <td>{f.sport?.name || "—"}</td>
                    <td>{f.region || "—"}</td>
                    <td>
                      {f.conditionRating ? (
                        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                          <FiStar size={14} style={{ color: "#F59E0B" }} /> {f.conditionRating}/10
                        </span>
                      ) : "—"}
                    </td>
                    <td style={{ textTransform: "capitalize" }}>{f.ownerType?.replace("_", " ") || "—"}</td>
                    <td>
                      <button className="btn btn-ghost btn-sm" onClick={() => handleDelete(f.id)} style={{ color: "#EF4444" }}>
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
            <h2 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 20px" }}>Add Facility</h2>
            <form onSubmit={handleCreate} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="form-group">
                <label className="form-label">Facility Name *</label>
                <input className="form-input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Type *</label>
                  <select className="form-input" value={form.facilityType} onChange={(e) => setForm({ ...form, facilityType: e.target.value })}>
                    {FACILITY_TYPES.map((t) => (
                      <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Sport</label>
                  <select className="form-input" value={form.sportId} onChange={(e) => setForm({ ...form, sportId: e.target.value })}>
                    <option value="">Select</option>
                    {sports.map((s: any) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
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
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">GPS Latitude</label>
                  <input className="form-input" type="number" step="any" placeholder="5.6037" value={form.gpsLatitude} onChange={(e) => setForm({ ...form, gpsLatitude: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">GPS Longitude</label>
                  <input className="form-input" type="number" step="any" placeholder="-0.1870" value={form.gpsLongitude} onChange={(e) => setForm({ ...form, gpsLongitude: e.target.value })} />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Rating (1-10)</label>
                  <input className="form-input" type="number" min="1" max="10" value={form.conditionRating} onChange={(e) => setForm({ ...form, conditionRating: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Capacity</label>
                  <input className="form-input" type="number" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Owner</label>
                  <select className="form-input" value={form.ownerType} onChange={(e) => setForm({ ...form, ownerType: e.target.value })}>
                    <option value="">Select</option>
                    {OWNER_TYPES.map((o) => (
                      <option key={o} value={o}>{o.replace("_", " ")}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
                <button type="button" className="btn btn-ghost" onClick={() => setShowCreate(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={createFacility.isPending}>
                  {createFacility.isPending ? "Creating..." : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
