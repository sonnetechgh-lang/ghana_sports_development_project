"use client";

import { FiUsers, FiMapPin, FiAward, FiActivity, FiPlus, FiArrowRight } from "react-icons/fi";
import Link from "next/link";
import { useAuth } from "@/context/auth-context";
import { useAthletes, useFacilities, useCompetitions, useSports } from "@/lib/hooks";

export default function DashboardPage() {
  const { user } = useAuth();
  const { data: athletesRes } = useAthletes({ limit: 1 });
  const { data: facilitiesRes } = useFacilities({ limit: 1 });
  const { data: competitionsRes } = useCompetitions({ limit: 1 });
  const { data: sportsRes } = useSports({ limit: 1 });

  const getMeta = (res: unknown) => {
    if (!res) return { total: 0 };
    if (typeof res === "object" && res !== null && "meta" in res) {
      return (res as { meta: { total: number } }).meta;
    }
    if (Array.isArray(res)) return { total: res.length };
    return { total: 0 };
  };

  const stats = [
    {
      label: "Total Athletes",
      value: getMeta(athletesRes).total,
      icon: FiUsers,
      bg: "#DCFCE7",
      color: "#166534",
      href: "/dashboard/athletes",
    },
    {
      label: "Facilities",
      value: getMeta(facilitiesRes).total,
      icon: FiMapPin,
      bg: "#DBEAFE",
      color: "#1E40AF",
      href: "/dashboard/facilities",
    },
    {
      label: "Competitions",
      value: getMeta(competitionsRes).total,
      icon: FiAward,
      bg: "#FEF3C7",
      color: "#92400E",
      href: "/dashboard/competitions",
    },
    {
      label: "Sports",
      value: getMeta(sportsRes).total,
      icon: FiActivity,
      bg: "#F3E8FF",
      color: "#6B21A8",
      href: "/dashboard/sports",
    },
  ];

  const quickActions = [
    { label: "Add Athlete", href: "/dashboard/athletes?action=create", icon: FiUsers },
    { label: "Add Facility", href: "/dashboard/facilities?action=create", icon: FiMapPin },
    { label: "New Competition", href: "/dashboard/competitions?action=create", icon: FiAward },
  ];

  return (
    <div>
      {/* Welcome */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, margin: "0 0 4px", color: "#18181B" }}>
          Welcome back, {user?.fullName?.split(" ")[0]} 👋
        </h1>
        <p style={{ fontSize: 15, color: "#71717A", margin: 0 }}>
          Here&apos;s an overview of the Ghana Sports Development Platform
        </p>
      </div>

      {/* Stats Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 20,
          marginBottom: 32,
        }}
      >
        {stats.map((s) => (
          <Link key={s.label} href={s.href} style={{ textDecoration: "none" }}>
            <div className="stat-card">
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                <div className="stat-icon" style={{ background: s.bg, color: s.color }}>
                  <s.icon size={22} />
                </div>
                <FiArrowRight size={16} style={{ color: "#A1A1AA", marginTop: 4 }} />
              </div>
              <div style={{ marginTop: 16 }}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label" style={{ marginTop: 4 }}>{s.label}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div
        style={{
          background: "white",
          borderRadius: 12,
          border: "1px solid #E4E4E7",
          padding: 24,
          boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
        }}
      >
        <h2 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 16px", color: "#18181B" }}>
          Quick Actions
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {quickActions.map((a) => (
            <Link key={a.label} href={a.href} style={{ textDecoration: "none" }}>
              <button className="btn btn-outline" style={{ gap: 6 }}>
                <FiPlus size={16} />
                {a.label}
              </button>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
