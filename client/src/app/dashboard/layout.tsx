"use client";

import { useAuth } from "@/context/auth-context";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, ReactNode } from "react";
import Link from "next/link";
import {
  FiHome,
  FiUsers,
  FiMapPin,
  FiAward,
  FiMenu,
  FiX,
  FiLogOut,
  FiChevronLeft,
  FiActivity,
  FiUser, // Changed from FiBriefcase for Coaches
  FiBook,
  FiStar,
  FiShield,
  FiTrendingUp,
  FiDollarSign, // New for Sponsorships
  FiImage, // New for Media Assets
  FiSettings, // New for Settings
  FiKey, // New for Users
} from "react-icons/fi";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: FiHome }, // Label changed from Dashboard to Overview
  { href: "/dashboard/athletes", label: "Athletes", icon: FiUsers },
  { href: "/dashboard/teams", label: "Teams", icon: FiShield }, // Moved up
  { href: "/dashboard/performance", label: "Performance", icon: FiTrendingUp }, // Moved up
  { href: "/dashboard/facilities", label: "Facilities", icon: FiMapPin },
  { href: "/dashboard/competitions", label: "Competitions", icon: FiAward },
  { href: "/dashboard/coaches", label: "Coaches", icon: FiUser }, // Icon changed from FiBriefcase to FiUser
  { href: "/dashboard/schools", label: "Schools", icon: FiBook },
  { href: "/dashboard/academies", label: "Academies", icon: FiStar },
  { href: "/dashboard/sponsorships", label: "Sponsorships", icon: FiDollarSign }, // New item
  { href: "/dashboard/media", label: "Media Assets", icon: FiImage }, // New item
  { href: "/dashboard/sports", label: "Sports", icon: FiActivity },
  { href: "/dashboard/users", label: "User Management", icon: FiKey, adminOnly: true },
  { href: "/dashboard/settings", label: "Settings", icon: FiSettings },
];

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { user, isLoading, isAuthenticated, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh" }}>
        <div className="spinner" style={{ width: 40, height: 40 }} />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  const sidebarWidth = collapsed ? 72 : 260;

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 40,
          }}
          className="show-mobile-only"
        />
      )}

      {/* Sidebar */}
      <aside
        style={{
          width: sidebarWidth,
          position: "fixed",
          top: 0,
          left: sidebarOpen ? 0 : undefined,
          bottom: 0,
          background: "linear-gradient(180deg, #004D2D 0%, #006B3F 50%, #00995A 100%)",
          color: "white",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          zIndex: 50,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
        className={sidebarOpen ? "" : "hide-mobile"}
      >
        {/* Logo */}
        <div
          style={{
            padding: collapsed ? "20px 16px" : "20px 24px",
            borderBottom: "1px solid rgba(255,255,255,0.15)",
            display: "flex",
            alignItems: "center",
            justifyContent: collapsed ? "center" : "space-between",
            minHeight: 64,
          }}
        >
          {!collapsed && (
            <div>
              <div style={{ fontWeight: 800, fontSize: 20, letterSpacing: "-0.5px" }}>GSDP</div>
              <div style={{ fontSize: 11, opacity: 0.7, marginTop: 2 }}>Sports Dev Platform</div>
            </div>
          )}
          {collapsed && <div style={{ fontWeight: 800, fontSize: 20 }}>G</div>}
          <button
            onClick={() => setSidebarOpen(false)}
            style={{ background: "none", border: "none", color: "white", cursor: "pointer", fontSize: 20 }}
            className="show-mobile-only"
          >
            <FiX />
          </button>
        </div>

        {/* Nav items */}
        <nav style={{ flex: 1, padding: "12px 8px", display: "flex", flexDirection: "column", gap: 4 }}>
          {navItems.filter((item: any) => !item.adminOnly || user?.role === "system_admin").map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: collapsed ? "12px 0" : "12px 16px",
                  justifyContent: collapsed ? "center" : "flex-start",
                  borderRadius: 8,
                  fontSize: 14,
                  fontWeight: isActive ? 600 : 500,
                  color: "white",
                  textDecoration: "none",
                  background: isActive ? "rgba(255,255,255,0.18)" : "transparent",
                  transition: "all 0.15s",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) (e.currentTarget.style.background = "rgba(255,255,255,0.1)");
                }}
                onMouseLeave={(e) => {
                  if (!isActive) (e.currentTarget.style.background = "transparent");
                }}
              >
                <item.icon size={20} />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Collapse toggle (desktop) */}
        <div
          style={{ padding: "12px", borderTop: "1px solid rgba(255,255,255,0.15)" }}
          className="hide-mobile"
        >
          <button
            onClick={() => setCollapsed(!collapsed)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              padding: "10px",
              background: "rgba(255,255,255,0.1)",
              border: "none",
              borderRadius: 8,
              color: "white",
              cursor: "pointer",
              transition: "all 0.15s",
            }}
          >
            <FiChevronLeft
              size={18}
              style={{ transform: collapsed ? "rotate(180deg)" : "none", transition: "transform 0.3s" }}
            />
          </button>
        </div>

        {/* User section */}
        <div
          style={{
            padding: collapsed ? "16px 8px" : "16px 20px",
            borderTop: "1px solid rgba(255,255,255,0.15)",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "rgba(252,209,22,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 14,
              flexShrink: 0,
              color: "#FCD116",
            }}
          >
            {user?.fullName?.charAt(0)?.toUpperCase() || "U"}
          </div>
          {!collapsed && (
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {user?.fullName}
              </div>
              <div style={{ fontSize: 11, opacity: 0.7, textTransform: "capitalize" }}>
                {user?.role?.replace("_", " ")}
              </div>
            </div>
          )}
          {!collapsed && (
            <button
              onClick={logout}
              style={{
                background: "none",
                border: "none",
                color: "rgba(255,255,255,0.7)",
                cursor: "pointer",
                padding: 4,
              }}
              title="Logout"
            >
              <FiLogOut size={18} />
            </button>
          )}
        </div>
      </aside>

      {/* Main content */}
      <div style={{ flex: 1, marginLeft: sidebarWidth, transition: "margin 0.3s" }}>
        {/* Top navbar */}
        <header
          style={{
            height: 64,
            background: "white",
            borderBottom: "1px solid #E4E4E7",
            display: "flex",
            alignItems: "center",
            padding: "0 24px",
            position: "sticky",
            top: 0,
            zIndex: 30,
            gap: 16,
          }}
        >
          <button
            onClick={() => setSidebarOpen(true)}
            style={{ background: "none", border: "none", cursor: "pointer", fontSize: 22, color: "#3F3F46" }}
            className="show-mobile-only"
          >
            <FiMenu />
          </button>
          <div style={{ flex: 1 }} />
          <div
            style={{
              fontSize: 12,
              color: "#71717A",
              background: "#F4F4F5",
              padding: "4px 12px",
              borderRadius: 20,
              fontWeight: 500,
              textTransform: "capitalize",
            }}
          >
            {user?.role?.replace("_", " ")}
          </div>
        </header>

        {/* Page content */}
        <main style={{ padding: 24 }}>{children}</main>
      </div>
    </div>
  );
}
