import React, { useState } from "react";
import {
  LayoutDashboard,
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  CalendarDays,
  Wallet,
  Bell,
  LogOut,
  Search,
  Menu,
  X,
  Building2,
} from "lucide-react";

export function Sidebar({ user, onLogout, sidebarOpen, setSidebarOpen }) {
  const getNavItems = () => {
    const baseItems = [
      { icon: LayoutDashboard, label: "Dashboard", section: "overview" },
      { icon: Bell, label: "Notices", section: "notices" },
    ];

    if (user.role === "student") {
      return [
        ...baseItems,
        { icon: BookOpen, label: "Courses", section: "courses" },
        { icon: ClipboardCheck, label: "Attendance", section: "attendance" },
        { icon: GraduationCap, label: "Grades", section: "grades" },
        { icon: CalendarDays, label: "Timetable", section: "timetable" },
        { icon: Wallet, label: "Fees", section: "fees" },
      ];
    } else if (user.role === "faculty") {
      return [
        ...baseItems,
        { icon: BookOpen, label: "My Courses", section: "courses" },
        { icon: ClipboardCheck, label: "Attendance", section: "attendance" },
        { icon: GraduationCap, label: "Grades", section: "grades" },
      ];
    } else if (user.role === "admin") {
      return [
        { icon: LayoutDashboard, label: "Dashboard", section: "overview" },
        { icon: Wallet, label: "Finances", section: "finances" },
        { icon: Building2, label: "Departments", section: "departments" },
        { icon: BookOpen, label: "Courses", section: "courses" },
        { icon: Bell, label: "Announcements", section: "announcements" },
      ];
    }
    return baseItems;
  };

  return (
    <>
      {/* Scrim for mobile */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={styles.sidebarScrim}
        />
      )}

      <aside
        style={{
          ...styles.sidebar,
          left: sidebarOpen ? "0" : "-270px",
        }}
      >
        <div style={styles.sidebarTop}>
          <h1 style={styles.sidebarLogo}>AU Portal</h1>
          <button
            onClick={() => setSidebarOpen(false)}
            style={styles.closeBtn}
          >
            <X size={20} />
          </button>
        </div>

        <div style={styles.userCard}>
          <div style={styles.userAvatar}>{user.initials}</div>
          <div style={styles.userInfo}>
            <div style={styles.userName}>{user.name}</div>
            <div style={styles.userRole}>{user.roleLabel}</div>
          </div>
        </div>

        <nav style={styles.nav}>
          {getNavItems().map((item) => (
            <a
              key={item.section}
              href="#"
              style={styles.navItem}
              onClick={(e) => {
                e.preventDefault();
                setSidebarOpen(false);
              }}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <button onClick={onLogout} style={styles.logoutBtn}>
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </aside>
    </>
  );
}

export function Topbar({ user, onLogout, onMenuClick }) {
  return (
    <header style={styles.topbar}>
      <div style={styles.topbarLeft}>
        <button onClick={onMenuClick} style={styles.menuBtn}>
          <Menu size={20} />
        </button>
        <div style={styles.searchBox}>
          <Search size={16} />
          <input
            type="text"
            placeholder="Search..."
            style={styles.searchInput}
          />
        </div>
      </div>

      <div style={styles.topbarRight}>
        <button style={styles.iconBtn}>
          <Bell size={18} />
        </button>
        <div style={styles.topbarUser}>
          <div style={styles.userAvatar}>{user.initials}</div>
          <div style={styles.topbarUserText}>
            <div style={styles.topbarUserName}>{user.name}</div>
            <div style={styles.topbarUserRole}>{user.roleLabel}</div>
          </div>
        </div>
        <button onClick={onLogout} style={styles.logoutIconBtn}>
          <LogOut size={16} />
        </button>
      </div>
    </header>
  );
}

const styles = {
  // Sidebar
  sidebar: {
    position: "fixed",
    left: "0",
    top: "0",
    width: "270px",
    height: "100vh",
    background: "#3d1730",
    color: "white",
    display: "flex",
    flexDirection: "column",
    zIndex: "20",
    transition: "left 0.2s ease",
    boxShadow: "8px 0 24px rgba(61,23,48,0.15)",
  },
  sidebarScrim: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0, 0, 0, 0.5)",
    zIndex: "15",
  },
  sidebarTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "20px",
    borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
  },
  sidebarLogo: {
    fontSize: "18px",
    fontWeight: "700",
    margin: 0,
  },
  closeBtn: {
    background: "none",
    border: "none",
    color: "white",
    cursor: "pointer",
    display: "none",
  },
  userCard: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
    padding: "16px 20px",
    background: "rgba(255, 255, 255, 0.05)",
    margin: "12px 12px 0",
    borderRadius: "12px",
  },
  userAvatar: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "#d97fa3",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "700",
    fontSize: "14px",
  },
  userInfo: {
    flex: 1,
    minWidth: 0,
  },
  userName: {
    fontSize: "13px",
    fontWeight: "600",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  userRole: {
    fontSize: "11px",
    opacity: 0.7,
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    padding: "20px 12px",
    flex: 1,
  },
  navItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px 16px",
    borderRadius: "10px",
    color: "rgba(255, 255, 255, 0.7)",
    textDecoration: "none",
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  logoutBtn: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "none",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    color: "white",
    padding: "12px 16px",
    borderRadius: "10px",
    cursor: "pointer",
    margin: "12px",
    fontSize: "13px",
    fontWeight: "600",
    fontFamily: "inherit",
  },

  // Topbar
  topbar: {
    background: "white",
    border: "1px solid #f0e6f0",
    padding: "12px 20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    position: "sticky",
    top: 0,
    zIndex: "10",
  },
  topbarLeft: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    flex: 1,
  },
  menuBtn: {
    display: "none",
    background: "#f5e6f0",
    border: "none",
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    cursor: "pointer",
    color: "#8B5898",
  },
  searchBox: {
    flex: 1,
    maxWidth: "420px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "#f5e6f0",
    borderRadius: "10px",
    padding: "8px 14px",
    color: "#9b7892",
  },
  searchInput: {
    border: "none",
    background: "none",
    outline: "none",
    fontSize: "14px",
    width: "100%",
    color: "#3d1730",
    fontFamily: "inherit",
  },
  topbarRight: {
    marginLeft: "auto",
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },
  iconBtn: {
    border: "none",
    background: "#f5e6f0",
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    color: "#8B5898",
  },
  topbarUser: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  topbarUserText: {
    display: "flex",
    flexDirection: "column",
  },
  topbarUserName: {
    fontSize: "13px",
    fontWeight: "600",
  },
  topbarUserRole: {
    fontSize: "11px",
    color: "#9b7892",
  },
  logoutIconBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#9b7892",
  },

  // Mobile
  "@media (maxWidth: 760px)": {
    menuBtn: {
      display: "flex",
    },
    closeBtn: {
      display: "flex",
    },
    topbarUserText: {
      display: "none",
    },
  },
};
