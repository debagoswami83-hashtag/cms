import React, { useState, useMemo } from "react";
import { AlertCircle, Plus } from "lucide-react";
import {
  ADMIN_FEE_OVERVIEW,
  INITIAL_COURSES,
  ADMIN_DEPARTMENT_ROSTER,
  ADMIN_FINANCE_SUMMARY,
  ADMIN_ANNOUNCEMENTS,
  INITIAL_NOTICES,
} from "./data/mockData";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [courses, setCourses] = useState(INITIAL_COURSES);
  const [announcements, setAnnouncements] = useState(ADMIN_ANNOUNCEMENTS);
  const [newAnnouncement, setNewAnnouncement] = useState({ title: "", body: "", type: "announcement" });

  // Calculate stats
  const stats = useMemo(() => {
    const totalCourses = courses.length;
    const totalStudents = ADMIN_DEPARTMENT_ROSTER.reduce((acc, d) => acc + d.students, 0);
    const outstanding = ADMIN_FEE_OVERVIEW.reduce((acc, s) => acc + s.due, 0);
    return { totalCourses, totalStudents, outstanding };
  }, [courses]);

  const handleAddAnnouncement = () => {
    if (newAnnouncement.title.trim() && newAnnouncement.body.trim()) {
      const announcement = {
        id: announcements.length + 1,
        ...newAnnouncement,
        author: "Admin",
        date: new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      };
      setAnnouncements([announcement, ...announcements]);
      setNewAnnouncement({ title: "", body: "", type: "announcement" });
    }
  };

  return (
    <div style={styles.container}>
      {/* KPI Cards */}
      <div style={styles.heroSection}>
        <div style={styles.heroStats}>
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, background: "#FEE5E5" }}>
              <span style={{ fontSize: "20px" }}>📚</span>
            </div>
            <div>
              <div style={styles.statValue}>{stats.totalCourses}</div>
              <div style={styles.statLabel}>Active Courses</div>
            </div>
          </div>
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, background: "#D9E9F5" }}>
              <span style={{ fontSize: "20px" }}>👥</span>
            </div>
            <div>
              <div style={styles.statValue}>{stats.totalStudents}</div>
              <div style={styles.statLabel}>Total Students</div>
            </div>
          </div>
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, background: "#FFF3CD" }}>
              <span style={{ fontSize: "20px" }}>💰</span>
            </div>
            <div>
              <div style={styles.statValue}>₹{(stats.outstanding / 100000).toFixed(1)}L</div>
              <div style={styles.statLabel}>Outstanding Fees</div>
            </div>
          </div>
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, background: "#D4EDDA" }}>
              <span style={{ fontSize: "20px" }}>✓</span>
            </div>
            <div>
              <div style={styles.statValue}>₹{(ADMIN_FINANCE_SUMMARY.totalCollected / 1000000).toFixed(1)}M</div>
              <div style={styles.statLabel}>Collected Fees</div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div style={styles.tabsNav}>
        {[
          { id: "overview", label: "Overview" },
          { id: "finances", label: "Finances" },
          { id: "courses", label: "Courses" },
          { id: "departments", label: "Departments" },
          { id: "announcements", label: "Announcements" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              ...styles.tabBtn,
              borderBottom: activeTab === tab.id ? "3px solid #E74C3C" : "none",
              color: activeTab === tab.id ? "#1a2847" : "#668099",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={styles.content}>
        {activeTab === "overview" && <OverviewTab />}
        {activeTab === "finances" && <FinancesTab />}
        {activeTab === "courses" && <CoursesTab courses={courses} />}
        {activeTab === "departments" && <DepartmentsTab />}
        {activeTab === "announcements" && (
          <AnnouncementsTab
            announcements={announcements}
            newAnnouncement={newAnnouncement}
            setNewAnnouncement={setNewAnnouncement}
            onAddAnnouncement={handleAddAnnouncement}
          />
        )}
      </div>
    </div>
  );
}

function OverviewTab() {
  return (
    <div style={styles.grid}>
      <div style={styles.panel}>
        <h3 style={styles.panelTitle}>Quick Stats</h3>
        <div style={styles.statsList}>
          <div style={styles.statsRow}>
            <span>Total Departments</span>
            <span style={styles.bold}>{ADMIN_DEPARTMENT_ROSTER.length}</span>
          </div>
          <div style={styles.statsRow}>
            <span>Active Courses</span>
            <span style={styles.bold}>{INITIAL_COURSES.length}</span>
          </div>
          <div style={styles.statsRow}>
            <span>Fee Collection Rate</span>
            <span style={styles.bold}>98%</span>
          </div>
        </div>
      </div>
      <div style={styles.panel}>
        <h3 style={styles.panelTitle}>System Alerts</h3>
        <ul style={styles.alertsList}>
          <li style={styles.alertItem}>
            <AlertCircle size={16} color="#E74C3C" />
            <span>5 overdue fee payments</span>
          </li>
          <li style={styles.alertItem}>
            <AlertCircle size={16} color="#F39C12" />
            <span>2 courses need faculty assignment</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function FinancesTab() {
  const goodStatus = ADMIN_FEE_OVERVIEW.filter((s) => s.status === "Paid").length;
  const dueStatus = ADMIN_FEE_OVERVIEW.filter((s) => s.status === "Due").length;
  const overdueStatus = ADMIN_FEE_OVERVIEW.filter((s) => s.status === "Overdue").length;

  return (
    <div style={styles.panel}>
      <h3 style={styles.panelTitle}>Fee Collection Overview</h3>
      <div style={styles.feeStats}>
        <div style={styles.feeStatBox}>
          <div style={{ color: "#155724", fontWeight: "700" }}>Paid</div>
          <div style={styles.feeStatNumber}>{goodStatus}</div>
        </div>
        <div style={styles.feeStatBox}>
          <div style={{ color: "#856404", fontWeight: "700" }}>Due</div>
          <div style={styles.feeStatNumber}>{dueStatus}</div>
        </div>
        <div style={styles.feeStatBox}>
          <div style={{ color: "#C41E3A", fontWeight: "700" }}>Overdue</div>
          <div style={styles.feeStatNumber}>{overdueStatus}</div>
        </div>
      </div>

      <div style={styles.tableWrap}>
        <table style={styles.dataTable}>
          <thead>
            <tr>
              <th>Student Name</th>
              <th>ID</th>
              <th>Amount Due</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {ADMIN_FEE_OVERVIEW.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td style={styles.muted}>{student.id}</td>
                <td>₹{student.due.toLocaleString()}</td>
                <td>
                  <span
                    style={{
                      ...styles.pill,
                      background:
                        student.status === "Paid"
                          ? "#D4EDDA"
                          : student.status === "Due"
                          ? "#FFF3CD"
                          : "#FEE5E5",
                      color:
                        student.status === "Paid"
                          ? "#155724"
                          : student.status === "Due"
                          ? "#856404"
                          : "#C41E3A",
                    }}
                  >
                    {student.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CoursesTab({ courses }) {
  return (
    <div style={styles.panel}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}>
        <h3 style={styles.panelTitle}>Course Management</h3>
        <button style={styles.btnIcon}>
          <Plus size={16} /> Add Course
        </button>
      </div>

      <div style={styles.tableWrap}>
        <table style={styles.dataTable}>
          <thead>
            <tr>
              <th>Course ID</th>
              <th>Course Name</th>
              <th>Instructor</th>
              <th>Credits</th>
              <th>Students</th>
              <th>Progress</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.id}>
                <td style={styles.mono}>{course.id}</td>
                <td>{course.name}</td>
                <td>{course.instructor}</td>
                <td>{course.credits}</td>
                <td>{course.students}</td>
                <td>
                  <div style={styles.inlineProgress}>
                    <div style={{ ...styles.progressTrack, flex: 1 }}>
                      <div
                        style={{
                          ...styles.progressFill,
                          width: `${course.progress}%`,
                        }}
                      />
                    </div>
                    <span style={{ marginLeft: "8px", fontSize: "12px" }}>
                      {course.progress}%
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function DepartmentsTab() {
  return (
    <div style={styles.cardGrid}>
      {ADMIN_DEPARTMENT_ROSTER.map((dept) => (
        <div key={dept.id} style={styles.deptCard}>
          <h3 style={styles.deptName}>{dept.name}</h3>
          <div style={styles.deptInfo}>
            <div style={styles.deptMeta}>
              <span>Code</span>
              <span style={styles.bold}>{dept.id}</span>
            </div>
            <div style={styles.deptMeta}>
              <span>Students</span>
              <span style={styles.bold}>{dept.students}</span>
            </div>
          </div>
          <button style={styles.btn}>Manage</button>
        </div>
      ))}
    </div>
  );
}

function AnnouncementsTab({
  announcements,
  newAnnouncement,
  setNewAnnouncement,
  onAddAnnouncement,
}) {
  return (
    <div style={styles.grid}>
      <div style={{ ...styles.panel, gridColumn: "1 / -1" }}>
        <h3 style={styles.panelTitle}>Post New Announcement</h3>
        <div style={styles.formPanel}>
          <input
            type="text"
            placeholder="Announcement Title"
            value={newAnnouncement.title}
            onChange={(e) =>
              setNewAnnouncement({ ...newAnnouncement, title: e.target.value })
            }
            style={styles.input}
          />
          <textarea
            placeholder="Announcement Body"
            value={newAnnouncement.body}
            onChange={(e) =>
              setNewAnnouncement({ ...newAnnouncement, body: e.target.value })
            }
            style={styles.textarea}
            rows={4}
          />
          <div style={styles.formRow}>
            <select
              value={newAnnouncement.type}
              onChange={(e) =>
                setNewAnnouncement({
                  ...newAnnouncement,
                  type: e.target.value,
                })
              }
              style={styles.input}
            >
              <option value="announcement">Announcement</option>
              <option value="alert">Alert</option>
              <option value="notice">Notice</option>
            </select>
            <button style={styles.btnPrimary} onClick={onAddAnnouncement}>
              <Plus size={14} /> Post Announcement
            </button>
          </div>
        </div>
      </div>

      <div style={{ ...styles.panel, gridColumn: "1 / -1" }}>
        <h3 style={styles.panelTitle}>Recent Announcements</h3>
        <div style={styles.announcementsList}>
          {announcements.map((ann) => (
            <div key={ann.id} style={styles.announcementCard}>
              <div style={styles.announcementTop}>
                <div>
                  <h4 style={styles.announcementTitle}>{ann.title}</h4>
                  <div style={styles.announcementMeta}>
                    {ann.author} • {ann.date}
                  </div>
                </div>
                <span
                  style={{
                    ...styles.pill,
                    background:
                      ann.type === "alert" ? "#FEE5E5" : "#D4EDDA",
                    color: ann.type === "alert" ? "#C41E3A" : "#155724",
                  }}
                >
                  {ann.type}
                </span>
              </div>
              <p style={styles.announcementBody}>{ann.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "0" },
  heroSection: { marginBottom: "24px" },
  heroStats: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "12px",
  },
  statCard: {
    background: "white",
    border: "1px solid #e8e8f0",
    borderRadius: "16px",
    padding: "16px",
    display: "flex",
    gap: "12px",
    alignItems: "center",
  },
  statIcon: {
    width: "38px",
    height: "38px",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  statValue: { fontSize: "20px", fontWeight: "700", margin: 0 },
  statLabel: { fontSize: "12px", color: "#668099", margin: 0 },
  tabsNav: {
    display: "flex",
    gap: "0",
    borderBottom: "1px solid #e8e8f0",
    marginBottom: "20px",
  },
  tabBtn: {
    background: "none",
    border: "none",
    padding: "12px 16px",
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer",
  },
  content: { width: "100%" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "16px",
  },
  panel: {
    background: "white",
    border: "1px solid #e8e8f0",
    borderRadius: "18px",
    padding: "20px",
  },
  panelTitle: { fontSize: "16px", fontWeight: "600", margin: "0 0 12px" },
  statsList: { display: "flex", flexDirection: "column", gap: "10px" },
  statsRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: "8px 0",
    borderBottom: "1px solid #f0e6f0",
  },
  bold: { fontWeight: "700" },
  alertsList: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  alertItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "13px",
  },
  feeStats: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginBottom: "20px" },
  feeStatBox: {
    background: "#f9f9f9",
    padding: "16px",
    borderRadius: "10px",
    textAlign: "center",
  },
  feeStatNumber: { fontSize: "24px", fontWeight: "700", marginTop: "8px" },
  tableWrap: { overflowX: "auto" },
  dataTable: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "13px",
  },
  muted: { color: "#668099", fontSize: "12px" },
  pill: { fontSize: "11px", fontWeight: "700", padding: "4px 10px", borderRadius: "20px" },
  btnIcon: {
    background: "none",
    border: "1px solid #E74C3C",
    color: "#E74C3C",
    borderRadius: "8px",
    padding: "6px 12px",
    fontSize: "12px",
    cursor: "pointer",
    fontWeight: "600",
    display: "flex",
    alignItems: "center",
    gap: "4px",
    fontFamily: "inherit",
  },
  mono: { fontFamily: "monospace", fontSize: "11px" },
  inlineProgress: { display: "flex", alignItems: "center", gap: "8px" },
  progressTrack: { height: "6px", background: "#e8e8f0", borderRadius: "3px", overflow: "hidden" },
  progressFill: { height: "100%", background: "#4A90E2" },
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: "16px",
  },
  deptCard: {
    background: "white",
    border: "1px solid #e8e8f0",
    borderRadius: "16px",
    padding: "18px",
  },
  deptName: { fontSize: "15px", fontWeight: "600", margin: "0 0 12px" },
  deptInfo: { display: "flex", flexDirection: "column", gap: "10px", marginBottom: "12px" },
  deptMeta: { display: "flex", justifyContent: "space-between", fontSize: "13px" },
  btn: {
    background: "none",
    border: "1px solid #E74C3C",
    color: "#E74C3C",
    borderRadius: "8px",
    padding: "6px 10px",
    fontSize: "12px",
    cursor: "pointer",
    fontWeight: "600",
    fontFamily: "inherit",
  },
  formPanel: { display: "flex", flexDirection: "column", gap: "12px" },
  input: {
    border: "1px solid #e8e8f0",
    borderRadius: "10px",
    padding: "10px 12px",
    fontSize: "13px",
    fontFamily: "inherit",
    outline: "none",
  },
  textarea: {
    border: "1px solid #e8e8f0",
    borderRadius: "10px",
    padding: "10px 12px",
    fontSize: "13px",
    fontFamily: "inherit",
    outline: "none",
    resize: "vertical",
  },
  formRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" },
  btnPrimary: {
    background: "#E74C3C",
    color: "white",
    border: "none",
    borderRadius: "10px",
    padding: "10px 16px",
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer",
    fontFamily: "inherit",
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  announcementsList: { display: "flex", flexDirection: "column", gap: "12px" },
  announcementCard: {
    background: "#f9f9f9",
    borderRadius: "10px",
    padding: "14px",
  },
  announcementTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "8px",
  },
  announcementTitle: { fontSize: "14px", fontWeight: "600", margin: 0 },
  announcementMeta: { fontSize: "11px", color: "#668099", marginTop: "4px" },
  announcementBody: { fontSize: "13px", margin: 0, color: "#3d1730", lineHeight: "1.4" },
};
