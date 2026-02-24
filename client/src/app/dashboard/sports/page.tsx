"use client";

import { useSports } from "@/lib/hooks";
import { FiActivity } from "react-icons/fi";

export default function SportsPage() {
  const { data: result, isLoading } = useSports({ limit: 100 });
  const sports: any[] = result?.data || (Array.isArray(result) ? result : []);

  return (
    <div>
      <div className="page-header">
        <h1>Sports</h1>
      </div>

      {isLoading ? (
        <div style={{ display: "flex", justifyContent: "center", padding: 40 }}>
          <div className="spinner" style={{ width: 32, height: 32 }} />
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: 16,
          }}
        >
          {sports.map((s: any) => (
            <div
              key={s.id}
              style={{
                background: "white",
                borderRadius: 12,
                padding: 20,
                border: "1px solid #E4E4E7",
                display: "flex",
                alignItems: "center",
                gap: 14,
                transition: "all 0.15s",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 10px 15px -3px rgba(0,0,0,0.1)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "none";
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 10,
                  background: "#DCFCE7",
                  color: "#166534",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <FiActivity size={20} />
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#18181B" }}>{s.name}</div>
                {s.category && (
                  <div style={{ fontSize: 12, color: "#71717A", marginTop: 2 }}>{s.category}</div>
                )}
              </div>
            </div>
          ))}
          {sports.length === 0 && (
            <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: 40, color: "#A1A1AA" }}>
              No sports found. Run the seed script to populate sports data.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
