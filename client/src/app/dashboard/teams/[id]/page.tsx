"use client";

import { useState } from "react";
import { useTeam, useAthletes, useAddTeamMember, useRemoveTeamMember } from "@/lib/hooks";
import { useParams, useRouter } from "next/navigation";
import { FiChevronLeft, FiPlus, FiTrash2, FiUser } from "react-icons/fi";
import toast from "react-hot-toast";
import Link from "next/link";

export default function TeamDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [showAddMember, setShowAddMember] = useState(false);
  const [athleteIdToAdd, setAthleteIdToAdd] = useState("");

  const { data: team, isLoading } = useTeam(id as string);
  const { data: athletesResult } = useAthletes({ limit: 100 });
  const addMember = useAddTeamMember();
  const removeMember = useRemoveTeamMember();

  const allAthletes: any[] = athletesResult?.data || (Array.isArray(athletesResult) ? athletesResult : []);

  if (isLoading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", padding: 40 }}>
        <div className="spinner" style={{ width: 32, height: 32 }} />
      </div>
    );
  }

  if (!team) {
    return (
      <div>
        <button className="btn btn-ghost" onClick={() => router.push("/dashboard/teams")}>
          <FiChevronLeft /> Back to Teams
        </button>
        <div style={{ textAlign: "center", padding: 40 }}>Team not found</div>
      </div>
    );
  }

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!athleteIdToAdd) return;
    try {
      await addMember.mutateAsync({ teamId: team.id, athleteId: athleteIdToAdd });
      toast.success("Athlete added to team");
      setShowAddMember(false);
      setAthleteIdToAdd("");
    } catch {
      toast.error("Failed to add athlete or already in team");
    }
  };

  const handleRemoveMember = async (athleteId: string) => {
    if (!confirm("Remove athlete from roster?")) return;
    try {
      await removeMember.mutateAsync({ teamId: team.id, athleteId });
      toast.success("Athlete removed");
    } catch {
      toast.error("Failed to remove athlete");
    }
  };

  return (
    <div>
      <div className="page-header" style={{ alignItems: "flex-start", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button className="btn btn-ghost btn-sm" onClick={() => router.push("/dashboard/teams")}>
            <FiChevronLeft size={20} />
          </button>
          <h1 style={{ margin: 0 }}>{team.name}</h1>
        </div>
        <div style={{ display: "flex", gap: 16, color: "#52525B", fontSize: 14, marginLeft: 44 }}>
          {team.sport && <span>Sport: <strong>{team.sport.name}</strong></span>}
          {team.coach && <span>Coach: <strong>{team.coach.user?.fullName}</strong></span>}
          {team.school && <span>School: <strong>{team.school.name}</strong></span>}
          {team.academy && <span>Academy: <strong>{team.academy.name}</strong></span>}
        </div>
      </div>

      <div style={{ marginTop: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h2 style={{ fontSize: 18, fontWeight: 600 }}>Team Roster ({team.members?.length || 0})</h2>
          <button className="btn btn-primary btn-sm" onClick={() => setShowAddMember(true)}>
            <FiPlus /> Add Athlete
          </button>
        </div>

        <div style={{ background: "white", borderRadius: 12, border: "1px solid #E4E4E7", overflow: "hidden" }}>
          {team.members?.length === 0 ? (
            <div style={{ textAlign: "center", padding: 40, color: "#A1A1AA" }}>
              No athletes on this team roster yet.
            </div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Athlete Name</th>
                  <th>Position</th>
                  <th>Joined On</th>
                  <th style={{ width: 60 }}></th>
                </tr>
              </thead>
              <tbody>
                {team.members.map((m: any) => (
                  <tr key={m.id}>
                    <td style={{ fontWeight: 500, display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#F4F4F5", display: "flex", alignItems: "center", justifyContent: "center", color: "#A1A1AA" }}>
                        <FiUser />
                      </div>
                      {m.athlete?.user?.fullName || "Unknown"}
                    </td>
                    <td>{m.athlete?.primaryPosition || "—"}</td>
                    <td>{new Date(m.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => handleRemoveMember(m.athleteId)}
                        style={{ color: "#EF4444" }}
                        title="Remove from team"
                      >
                        <FiTrash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {showAddMember && (
        <div className="modal-overlay" onClick={() => setShowAddMember(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 20px" }}>Add Athlete to Roster</h2>
            <form onSubmit={handleAddMember}>
              <div className="form-group">
                <label className="form-label">Select Athlete</label>
                <select 
                  className="form-input" 
                  required 
                  value={athleteIdToAdd} 
                  onChange={(e) => setAthleteIdToAdd(e.target.value)}
                >
                  <option value="">Choose...</option>
                  {allAthletes.map((a: any) => (
                    <option key={a.id} value={a.id}>
                      {a.user?.fullName} {a.primaryPosition ? `(${a.primaryPosition})` : ""}
                    </option>
                  ))}
                </select>
              </div>
              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 24 }}>
                <button type="button" className="btn btn-ghost" onClick={() => setShowAddMember(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={addMember.isPending || !athleteIdToAdd}>
                  {addMember.isPending ? "Adding..." : "Add to Team"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
