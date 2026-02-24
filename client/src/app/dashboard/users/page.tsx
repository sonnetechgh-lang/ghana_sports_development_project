"use client";

import { useState } from "react";
import { useUsers, useCreateUser, useUpdateUser, useDeleteUser } from "@/lib/hooks";
import { FiPlus, FiTrash2, FiEdit2, FiShield, FiX, FiSearch } from "react-icons/fi";
import toast from "react-hot-toast";

export default function UsersPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "athlete",
    status: "active",
  });

  const { data: result, isLoading } = useUsers({
    page,
    limit: 20,
    search: search || undefined,
    role: roleFilter || undefined,
    status: statusFilter || undefined,
  });

  const createUser = useCreateUser();
  const updateUser = useUpdateUser();
  const deleteUser = useDeleteUser();

  const users: any[] = result?.data || [];
  const meta = result?.meta || { total: 0, totalPages: 1 };

  const handleOpenCreate = () => {
    setIsEditing(false);
    setSelectedUserId(null);
    setForm({
      fullName: "",
      email: "",
      phoneNumber: "",
      password: "",
      role: "athlete",
      status: "active",
    });
    setShowModal(true);
  };

  const handleOpenEdit = (user: any) => {
    setIsEditing(true);
    setSelectedUserId(user.id);
    setForm({
      fullName: user.fullName || "",
      email: user.email || "",
      phoneNumber: user.phoneNumber || "",
      password: "", // Leave blank for edit unless changing
      role: user.role || "athlete",
      status: user.status || "active",
    });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isEditing && selectedUserId) {
        const payload: any = { ...form };
        if (!payload.password) delete payload.password; // Don't send empty password
        
        await updateUser.mutateAsync({ id: selectedUserId, ...payload });
        toast.success("User updated successfully");
      } else {
        if (!form.password) {
          toast.error("Password is required for new users");
          return;
        }
        await createUser.mutateAsync(form);
        toast.success("User created successfully");
      }
      setShowModal(false);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Operation failed");
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete ${name}?`)) return;
    try {
      await deleteUser.mutateAsync(id);
      toast.success("User deleted");
    } catch {
      toast.error("Failed to delete user");
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      await updateUser.mutateAsync({ id, status: newStatus });
      toast.success("Status updated");
    } catch {
      toast.error("Failed to update status");
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>User Management</h1>
          <p style={{ color: "#71717A", marginTop: 4 }}>System Administrators only</p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenCreate}>
          <FiPlus size={16} /> Add User
        </button>
      </div>

      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 200, maxWidth: 300 }}>
          <FiSearch style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#A1A1AA" }} />
          <input
            type="text"
            className="form-input"
            style={{ paddingLeft: 36 }}
            placeholder="Search name or email..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          />
        </div>
        
        <select
          className="form-input"
          style={{ width: 180 }}
          value={roleFilter}
          onChange={(e) => { setRoleFilter(e.target.value); setPage(1); }}
        >
          <option value="">All Roles</option>
          <option value="system_admin">System Admin</option>
          <option value="athlete">Athlete</option>
          <option value="coach">Coach</option>
          <option value="school_admin">School Admin</option>
          <option value="federation_admin">Federation Admin</option>
          <option value="scout">Scout</option>
          <option value="sponsor">Sponsor</option>
        </select>
        
        <select
          className="form-input"
          style={{ width: 140 }}
          value={statusFilter}
          onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
        >
          <option value="">All Statuses</option>
          <option value="active">Active</option>
          <option value="suspended">Suspended</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      {isLoading ? (
        <div style={{ display: "flex", justifyContent: "center", padding: 40 }}>
          <div className="spinner" style={{ width: 32, height: 32 }} />
        </div>
      ) : (
        <div style={{ background: "white", borderRadius: 12, border: "1px solid #E4E4E7", overflow: "hidden" }}>
          <div style={{ overflowX: "auto" }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Date Joined</th>
                  <th style={{ width: 140 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan={6} style={{ textAlign: "center", padding: 40, color: "#A1A1AA" }}>
                      No users found
                    </td>
                  </tr>
                ) : (
                  users.map((u: any) => (
                    <tr key={u.id}>
                      <td style={{ fontWeight: 600 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#F4F4F5", display: "flex", alignItems: "center", justifyContent: "center", color: "#3F3F46", fontSize: 14, fontWeight: 700 }}>
                            {u.fullName.charAt(0).toUpperCase()}
                          </div>
                          {u.fullName}
                          {u.role === "system_admin" && <FiShield size={14} color="#3B82F6" title="System Admin" />}
                        </div>
                      </td>
                      <td style={{ color: "#52525B" }}>{u.email}</td>
                      <td>
                        <span style={{ textTransform: "capitalize", fontSize: 13, background: "#F1F5F9", padding: "4px 8px", borderRadius: 4, fontWeight: 500 }}>
                          {u.role.replace("_", " ")}
                        </span>
                      </td>
                      <td>
                        <select 
                          className="form-input" 
                          style={{ padding: "4px 8px", fontSize: 13, height: 30, background: u.status === 'suspended' ? '#FEE2E2' : u.status === 'active' ? '#D1FAE5' : '#FEF3C7', border: 'none' }}
                          value={u.status}
                          onChange={(e) => handleStatusChange(u.id, e.target.value)}
                          disabled={updateUser.isPending}
                        >
                          <option value="active">🟢 Active</option>
                          <option value="pending">🟡 Pending</option>
                          <option value="suspended">🔴 Suspended</option>
                        </select>
                      </td>
                      <td style={{color: "#71717A", fontSize: 14}}>{new Date(u.createdAt).toLocaleDateString()}</td>
                      <td>
                        <div style={{ display: "flex", gap: 8 }}>
                          <button className="btn btn-ghost btn-sm" onClick={() => handleOpenEdit(u)} title="Edit">
                            <FiEdit2 size={15} />
                          </button>
                          <button className="btn btn-ghost btn-sm" onClick={() => handleDelete(u.id, u.fullName)} style={{ color: "#EF4444" }} title="Delete">
                            <FiTrash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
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

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 500 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>
                {isEditing ? "Edit User" : "Add New User"}
              </h2>
              <button 
                onClick={() => setShowModal(false)}
                style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#A1A1AA" }}
              >
                <FiX />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div className="form-group">
                <label className="form-label">Full Name <span style={{color: "red"}}>*</span></label>
                <input 
                  type="text" 
                  className="form-input" 
                  required 
                  value={form.fullName} 
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })} 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address <span style={{color: "red"}}>*</span></label>
                <input 
                  type="email" 
                  className="form-input" 
                  required 
                  value={form.email} 
                  onChange={(e) => setForm({ ...form, email: e.target.value })} 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input 
                  type="text" 
                  className="form-input"
                  placeholder="+233..." 
                  value={form.phoneNumber} 
                  onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })} 
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div className="form-group">
                  <label className="form-label">Role <span style={{color: "red"}}>*</span></label>
                  <select className="form-input" required value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                    <option value="athlete">Athlete</option>
                    <option value="coach">Coach</option>
                    <option value="school_admin">School Admin</option>
                    <option value="federation_admin">Federation Admin</option>
                    <option value="scout">Scout</option>
                    <option value="sponsor">Sponsor</option>
                    <option value="system_admin">System Admin</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Status <span style={{color: "red"}}>*</span></label>
                  <select className="form-input" required value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                    <option value="active">Active</option>
                    <option value="suspended">Suspended</option>
                    <option value="pending">Pending</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Password {isEditing ? "(Leave blank to keep current)" : <span style={{color: "red"}}>*</span>}</label>
                <input 
                  type="password" 
                  className="form-input" 
                  required={!isEditing} 
                  value={form.password} 
                  onChange={(e) => setForm({ ...form, password: e.target.value })} 
                  minLength={6}
                />
              </div>

              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
                <button type="button" className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={createUser.isPending || updateUser.isPending}>
                  {createUser.isPending || updateUser.isPending ? "Saving..." : "Save User"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
