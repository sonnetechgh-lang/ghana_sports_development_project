"use client";

import { useState } from "react";
import { useMediaAssets, useAthletes, useFacilities, useCompetitions, useUploadMediaAsset, useDeleteMediaAsset } from "@/lib/hooks";
import { FiPlus, FiTrash2, FiImage, FiVideo, FiFileText } from "react-icons/fi";
import toast from "react-hot-toast";

export default function MediaAssetsPage() {
  const [page, setPage] = useState(1);
  const [ownerTypeFilter, setOwnerTypeFilter] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const { data: result, isLoading } = useMediaAssets({
    page,
    limit: 24,
    ownerType: ownerTypeFilter || undefined,
  });

  const { data: athletesResult } = useAthletes({ limit: 100 });
  const { data: facilitiesResult } = useFacilities({ limit: 100 });
  const { data: compsResult } = useCompetitions({ limit: 100 });

  const uploadMedia = useUploadMediaAsset();
  const deleteMedia = useDeleteMediaAsset();

  const mediaAssets: any[] = result?.data || (Array.isArray(result) ? result : []);
  const meta = result?.meta || { total: 0, totalPages: 1 };
  
  const athletes: any[] = athletesResult?.data || [];
  const facilities: any[] = facilitiesResult?.data || [];
  const competitions: any[] = compsResult?.data || [];

  const [form, setForm] = useState({
    ownerType: "athlete",
    ownerId: "",
    mediaType: "image",
  });

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      toast.error("Please select a file to upload");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("ownerType", form.ownerType);
    
    const resolveOwnerId = () => {
      if (form.ownerType === "athlete") return form.ownerId;
      if (form.ownerType === "facility") return form.ownerId;
      if (form.ownerType === "competition") return form.ownerId;
      return "";
    };

    formData.append("ownerId", resolveOwnerId());
    formData.append("mediaType", form.mediaType);

    try {
      await uploadMedia.mutateAsync(formData);
      toast.success("Media uploaded successfully!");
      setShowCreate(false);
      setSelectedFile(null);
    } catch {
      toast.error("Failed to upload media");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Permanently delete this media asset?")) return;
    try {
      await deleteMedia.mutateAsync(id);
      toast.success("Asset deleted");
    } catch {
      toast.error("Failed to delete asset");
    }
  };

  const getIcon = (type: string) => {
    if (type === 'video') return <FiVideo />;
    if (type === 'document') return <FiFileText />;
    return <FiImage />;
  };

  return (
    <div>
      <div className="page-header">
        <h1>Media Gallery</h1>
        <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
          <FiPlus size={16} /> Upload Media
        </button>
      </div>

      <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
        <select
          className="form-input"
          style={{ width: 200 }}
          value={ownerTypeFilter}
          onChange={(e) => { setOwnerTypeFilter(e.target.value); setPage(1); }}
        >
          <option value="">All Subject Media</option>
          <option value="athlete">Athletes Profiles</option>
          <option value="facility">Facility Overviews</option>
          <option value="competition">Competition Highlights</option>
        </select>
      </div>

      {isLoading ? (
        <div style={{ display: "flex", justifyContent: "center", padding: 40 }}>
          <div className="spinner" style={{ width: 32, height: 32 }} />
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
          {mediaAssets.length === 0 ? (
            <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: 60, color: "#A1A1AA", background: "white", borderRadius: 12, border: "1px solid #E4E4E7" }}>
              No media assets recorded yet
            </div>
          ) : (
            mediaAssets.map((asset: any) => (
              <div key={asset.id} style={{ background: "white", borderRadius: 12, overflow: "hidden", border: "1px solid #E4E4E7", display: "flex", flexDirection: "column" }}>
                
                {asset.mediaType === 'image' ? (
                  <div style={{ height: 200, width: "100%", background: "#F1F5F9", backgroundImage: `url(http://localhost:3001${asset.fileUrl})`, backgroundSize: "cover", backgroundPosition: "center" }} />
                ) : (
                  <div style={{ height: 200, width: "100%", background: "#F1F5F9", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48, color: "#94A3B8" }}>
                    {getIcon(asset.mediaType)}
                  </div>
                )}
                
                <div style={{ padding: 16, flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                    <span style={{ textTransform: "capitalize", fontSize: 13, background: "#F1F5F9", padding: "4px 8px", borderRadius: 4, fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}>
                      {getIcon(asset.mediaType)} {asset.ownerType}
                    </span>
                    <button className="btn btn-ghost btn-sm" onClick={() => handleDelete(asset.id)} style={{ color: "#EF4444", padding: "4px" }}>
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                  <div style={{ fontSize: 13, color: "#71717A" }}>
                    Added {new Date(asset.uploadedAt).toLocaleDateString()}
                  </div>
                  <div style={{ fontSize: 12, color: "#A1A1AA", marginTop: 4, wordBreak: "break-all" }}>
                    {asset.fileUrl} 
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Pagination */}
      {meta.totalPages > 1 && (
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 32 }}>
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
            <h2 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 20px" }}>Upload Media Asset</h2>
            <form onSubmit={handleUpload} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              
              <div className="form-group">
                <label className="form-label">Media Subject Category</label>
                <select className="form-input" value={form.ownerType} onChange={(e) => setForm({ ...form, ownerType: e.target.value })}>
                  <option value="athlete">Athlete / Player</option>
                  <option value="facility">Infrastructure / Facility</option>
                  <option value="competition">Tournament / Competition</option>
                </select>
              </div>

              {form.ownerType === 'athlete' && (
                <div className="form-group">
                  <label className="form-label">Select Athlete <span style={{color: "red"}}>*</span></label>
                  <select className="form-input" required value={form.ownerId} onChange={(e) => setForm({ ...form, ownerId: e.target.value })}>
                    <option value="">Choose...</option>
                    {athletes.map((a: any) => <option key={a.id} value={a.id}>{a.user?.fullName}</option>)}
                  </select>
                </div>
              )}

              {form.ownerType === 'facility' && (
                <div className="form-group">
                  <label className="form-label">Select Facility <span style={{color: "red"}}>*</span></label>
                  <select className="form-input" required value={form.ownerId} onChange={(e) => setForm({ ...form, ownerId: e.target.value })}>
                    <option value="">Choose...</option>
                    {facilities.map((f: any) => <option key={f.id} value={f.id}>{f.name}</option>)}
                  </select>
                </div>
              )}

              {form.ownerType === 'competition' && (
                <div className="form-group">
                  <label className="form-label">Select Competition <span style={{color: "red"}}>*</span></label>
                  <select className="form-input" required value={form.ownerId} onChange={(e) => setForm({ ...form, ownerId: e.target.value })}>
                    <option value="">Choose...</option>
                    {competitions.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Media File Type</label>
                <select className="form-input" value={form.mediaType} onChange={(e) => setForm({ ...form, mediaType: e.target.value })}>
                  <option value="image">Image / Photo</option>
                  <option value="video">Video</option>
                  <option value="document">Document (PDF, etc)</option>
                </select>
              </div>

              <div className="form-group" style={{ marginTop: 8 }}>
                <label className="form-label">Select File <span style={{color: "red"}}>*</span></label>
                <input 
                  type="file" 
                  className="form-input" 
                  style={{ padding: "8px" }} 
                  required 
                  onChange={(e) => setSelectedFile(e.target.files ? e.target.files[0] : null)} 
                />
              </div>

              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
                <button type="button" className="btn btn-ghost" onClick={() => setShowCreate(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={uploadMedia.isPending || !selectedFile}>
                  {uploadMedia.isPending ? "Uploading..." : "Upload File"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
