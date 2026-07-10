import React, { useState, useMemo } from "react";
import {
  BookOpen,
  ClipboardCheck,
  Wallet,
  Bell,
  Clock,
  TrendingUp,
} from "lucide-react";
import {
  INITIAL_COURSES,
  STUDENT_ATTENDANCE_SUMMARY,
  INITIAL_GRADES,
  TIMETABLE,
  INITIAL_FEES,
  INITIAL_NOTICES,
} from "../../../data/mockData";
import { letterGrade } from "../../../utils/helpers";

export function StudentDashboard({ user }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [courses, setCourses] = useState(INITIAL_COURSES);
  const [grades, setGrades] = useState(INITIAL_GRADES[user.id] || {});
  const [fees, setFees] = useState(INITIAL_FEES);
  const [notices, setNotices] = useState(INITIAL_NOTICES);

  // Calculate stats
  const stats = useMemo(() => {
    const courseCount = courses.length;
    const avgGrade = Object.values(grades).reduce((a, b) => a + b, 0) / Object.keys(grades).length;
    const feeDue = fees.hostel;
    return { courseCount, avgGrade: avgGrade.toFixed(1), feeDue };
  }, [courses, grades, fees]);

  return (
    <div style={styles.container}>
      {/* Hero Stats */}
      <div style={styles.heroSection}>
        <div style={styles.heroStats}>
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, background: "#E8D5EC" }}>
              <BookOpen size={20} color="#8B5898" />
            </div>
            <div>
              <div style={styles.statValue}>{stats.courseCount}</div>
              <div style={styles.statLabel}>Courses Enrolled</div>
            </div>
          </div>
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, background: "#D9E9F5" }}>
              <TrendingUp size={20} color="#4A90E2" />
            </div>
            <div>
              <div style={styles.statValue}>{stats.avgGrade}</div>
              <div style={styles.statLabel}>Average Grade</div>
            </div>
          </div>
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, background: "#FEE5E5" }}>
              <Wallet size={20} color="#C41E3A" />
            </div>
            <div>
              <div style={styles.statValue}>₹{stats.feeDue.toLocaleString()}</div>
              <div style={styles.statLabel}>Fee Due</div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div style={styles.tabsNav}>
        {[
          { id: "overview", label: "Overview", icon: "📊" },
          { id: "courses", label: "Courses", icon: "📚" },
          { id: "grades", label: "Grades", icon: "📈" },
          { id: "attendance", label: "Attendance", icon: "✓" },
          { id: "timetable", label: "Timetable", icon: "⏰" },
          { id: "fees", label: "Fees", icon: "💰" },
          { id: "notices", label: "Notices", icon: "🔔" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              ...styles.tabBtn,
              borderBottom: activeTab === tab.id ? "3px solid #d97fa3" : "none",
              color: activeTab === tab.id ? "#3d1730" : "#9b7892",
            }}
          >
            <span>{tab.icon}</span> {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div style={styles.content}>
        {activeTab === "overview" && <OverviewTab grades={grades} notices={notices} fees={fees} />}
        {activeTab === "courses" && <CoursesTab courses={courses} />}
        {activeTab === "grades" && <GradesTab grades={grades} />}
        {activeTab === "attendance" && <AttendanceTab />}
        {activeTab === "timetable" && <TimetableTab />}
        {activeTab === "fees" && <FeesTab fees={fees} />}
        {activeTab === "notices" && <NoticesTab notices={notices} />}
      </div>
    </div>
  );
}

function OverviewTab({ grades, notices, fees }) {
  return (
    <div style={styles.grid}>
      <div style={styles.panel}>
        <h3 style={styles.panelTitle}>Your Grades</h3>
        <ul style={styles.miniList}>
          {Object.entries(grades).map(([course, mark]) => (
            <li key={course}>
              <span>{course}</span>
              <span style={styles.muted}>
                {mark} <span style={styles.badge}>{letterGrade(mark)}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div style={styles.panel}>
        <h3 style={styles.panelTitle}>Latest Notices</h3>
        <ul style={styles.noticeList}>
          {notices.slice(0, 3).map((notice) => (
            <li key={notice.id}>
              <div>
                <div style={styles.noticeTitle}>{notice.title}</div>
                <div style={styles.noticeDate}>{notice.date}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div style={styles.feeSummaryCard}>
        <div style={styles.feeSummaryLabel}>Pending Fees</div>
        <div style={styles.feeSummaryValue}>₹{fees.hostel.toLocaleString()}</div>
        <div style={styles.feeSummarySubtext}>Due by {fees.dueDate}</div>
        <button style={styles.btn}>Pay Now</button>
      </div>
    </div>
  );
}

function CoursesTab({ courses }) {
  return (
    <div style={styles.cardGrid}>
      {courses.map((course) => (
        <div key={course.id} style={styles.courseCard}>
          <div style={styles.courseCardTop}>
            <span style={styles.courseMono}>{course.id}</span>
          </div>
          <h3 style={styles.courseTitle}>{course.name}</h3>
          <div style={styles.courseMeta}>
            <span>{course.credits} Credits</span>
            <span>{course.students} Students</span>
          </div>
          <div style={styles.progressLabel}>Progress: {course.progress}%</div>
          <div style={styles.progressTrack}>
            <div
              style={{
                ...styles.progressFill,
                width: `${course.progress}%`,
              }}
            />
          </div>
          <button style={styles.btn}>View Details</button>
        </div>
      ))}
    </div>
  );
}

function GradesTab({ grades }) {
  return (
    <div style={styles.panel}>
      <h3 style={styles.panelTitle}>Grade Summary</h3>
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Course</th>
            <th>Marks</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(grades).map(([course, mark]) => (
            <tr key={course}>
              <td>{course}</td>
              <td>{mark}</td>
              <td>
                <span style={styles.badge}>{letterGrade(mark)}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AttendanceTab() {
  return (
    <div style={styles.panel}>
      <h3 style={styles.panelTitle}>Attendance Summary</h3>
      {STUDENT_ATTENDANCE_SUMMARY.map((att) => (
        <div key={att.course} style={styles.attendanceRow}>
          <div style={styles.attendanceLabel}>
            <div>{att.label}</div>
            <div style={styles.muted}>{att.course}</div>
          </div>
          <div style={styles.attendanceValue}>
            <div style={styles.barContainer}>
              <div style={{ ...styles.barFill, width: `${att.pct}%` }} />
            </div>
          </div>
          <div style={styles.attendancePct}>{att.pct}%</div>
        </div>
      ))}
    </div>
  );
}

function TimetableTab() {
  return (
    <div style={styles.panel}>
      <h3 style={styles.panelTitle}>Class Timetable</h3>
      <div style={styles.timetableWrap}>
        <table style={styles.timetableTable}>
          <thead>
            <tr>
              <th>Time</th>
              {TIMETABLE.days.map((day) => (
                <th key={day}>{day}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TIMETABLE.slots.map((slot, idx) => (
              <tr key={slot}>
                <td style={styles.slotLabel}>
                  <Clock size={14} />
                  {slot}
                </td>
                {TIMETABLE.days.map((day) => (
                  <td key={day}>
                    <div style={styles.ttCell}>{TIMETABLE.grid[day][idx]}</div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function FeesTab({ fees }) {
  return (
    <div style={styles.panel}>
      <h3 style={styles.panelTitle}>Fee History</h3>
      <div style={styles.feeHistory}>
        {fees.history.map((fee) => (
          <div key={fee.id} style={styles.feeRow}>
            <div>
              <div style={styles.feeLabel}>{fee.label}</div>
              <div style={styles.muted}>{fee.date}</div>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <span style={styles.feeAmount}>₹{fee.amount.toLocaleString()}</span>
              <span
                style={{
                  ...styles.pill,
                  background: fee.status === "Paid" ? "#D4EDDA" : "#FEE5E5",
                  color: fee.status === "Paid" ? "#155724" : "#C41E3A",
                }}
              >
                {fee.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NoticesTab({ notices }) {
  return (
    <div style={styles.noticesList}>
      {notices.map((notice) => (
        <div key={notice.id} style={styles.noticeCard}>
          <div style={styles.noticeCardTop}>
            <div>
              <h3 style={styles.noticeCardTitle}>{notice.title}</h3>
              <div style={styles.noticeAuthor}>{notice.author}</div>
            </div>
            <span
              style={{
                ...styles.pill,
                background:
                  notice.priority === "high"
                    ? "#FEE5E5"
                    : notice.priority === "medium"
                    ? "#FFF3CD"
                    : "#D4EDDA",
                color:
                  notice.priority === "high"
                    ? "#C41E3A"
                    : notice.priority === "medium"
                    ? "#856404"
                    : "#155724",
              }}
            >
              {notice.priority}
            </span>
          </div>
          <p style={styles.noticeBody}>{notice.body}</p>
          <div style={styles.noticeDate}>{notice.date}</div>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: { padding: "0" },
  heroSection: { marginBottom: "24px" },
  heroStats: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" },
  statCard: {
    background: "white",
    border: "1px solid #f0e6f0",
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
  statLabel: { fontSize: "12px", color: "#9b7892", margin: 0 },
  tabsNav: {
    display: "flex",
    gap: "0",
    borderBottom: "1px solid #f0e6f0",
    marginBottom: "20px",
    overflowX: "auto",
    paddingBottom: "0",
  },
  tabBtn: {
    background: "none",
    border: "none",
    padding: "12px 16px",
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer",
    whiteSpace: "nowrap",
    display: "flex",
    gap: "6px",
    alignItems: "center",
  },
  content: { width: "100%" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "16px",
  },
  panel: {
    background: "white",
    border: "1px solid #f0e6f0",
    borderRadius: "18px",
    padding: "20px",
  },
  panelTitle: { fontSize: "16px", fontWeight: "600", margin: "0 0 12px" },
  miniList: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  miniList: {
    listStyle: "none",
    margin: 0,
    padding: 0,
  },
  noticeList: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  noticeTitle: { fontWeight: "600", fontSize: "13px", margin: "0 0 2px" },
  noticeDate: { fontSize: "11px", color: "#9b7892" },
  feeSummaryCard: {
    background: "linear-gradient(160deg, #d97fa3, #c4627f)",
    color: "white",
    borderRadius: "18px",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  feeSummaryLabel: { fontSize: "12px", opacity: 0.85 },
  feeSummaryValue: { fontSize: "32px", fontWeight: "700", margin: "6px 0" },
  feeSummarySubtext: { fontSize: "12px", opacity: 0.85 },
  btn: {
    background: "white",
    color: "#d97fa3",
    border: "none",
    borderRadius: "10px",
    padding: "8px 12px",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "12px",
  },
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: "16px",
  },
  courseCard: {
    background: "white",
    border: "1px solid #f0e6f0",
    borderRadius: "16px",
    padding: "18px",
  },
  courseCardTop: { display: "flex", justifyContent: "space-between", marginBottom: "10px" },
  courseMono: { fontFamily: "monospace", fontSize: "11px", background: "#f5e6f0", padding: "2px 8px", borderRadius: "6px", color: "#8B5898" },
  courseTitle: { fontSize: "15px", margin: "0 0 8px", fontWeight: "600" },
  courseMeta: { display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#9b7892", marginBottom: "10px" },
  progressLabel: { fontSize: "11px", color: "#9b7892", marginBottom: "6px" },
  progressTrack: { height: "7px", background: "#e8d5ec", borderRadius: "6px", overflow: "hidden", marginBottom: "12px" },
  progressFill: { height: "100%", background: "#d97fa3", borderRadius: "6px" },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "13px",
  },
  badge: {
    background: "#e8d5ec",
    color: "#8B5898",
    fontWeight: "700",
    padding: "2px 8px",
    borderRadius: "6px",
    fontSize: "11px",
  },
  attendanceRow: {
    display: "grid",
    gridTemplateColumns: "140px 1fr 50px",
    alignItems: "center",
    gap: "12px",
    padding: "12px 0",
    borderBottom: "1px solid #f0e6f0",
  },
  attendanceLabel: { fontSize: "13px" },
  attendanceValue: { display: "flex", alignItems: "center" },
  barContainer: { height: "14px", background: "#f5e6f0", borderRadius: "8px", overflow: "hidden", flex: 1 },
  barFill: { height: "100%", background: "linear-gradient(90deg, #8B5898, #d97fa3)", borderRadius: "8px" },
  attendancePct: { fontSize: "13px", fontWeight: "700", textAlign: "right" },
  muted: { color: "#9b7892", fontSize: "12px" },
  timetableWrap: { overflowX: "auto" },
  timetableTable: { width: "100%", borderCollapse: "collapse", minWidth: "640px" },
  slotLabel: { fontSize: "11px", color: "#9b7892", display: "flex", alignItems: "center", gap: "4px", whiteSpace: "nowrap" },
  ttCell: {
    background: "#f5e6f0",
    borderRadius: "10px",
    padding: "8px 10px",
    fontSize: "12px",
    fontWeight: "600",
    textAlign: "center",
  },
  feeHistory: { display: "flex", flexDirection: "column", gap: "12px" },
  feeRow: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #f0e6f0" },
  feeLabel: { fontSize: "13px", fontWeight: "600", margin: 0 },
  feeAmount: { fontSize: "14px", fontWeight: "700" },
  pill: { fontSize: "11px", fontWeight: "700", padding: "4px 10px", borderRadius: "20px", whiteSpace: "nowrap" },
  noticesList: { display: "flex", flexDirection: "column", gap: "14px" },
  noticeCard: {
    background: "white",
    border: "1px solid #f0e6f0",
    borderRadius: "16px",
    padding: "18px",
  },
  noticeCardTop: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" },
  noticeCardTitle: { fontSize: "16px", margin: "0 0 4px", fontWeight: "600" },
  noticeAuthor: { fontSize: "12px", color: "#8B5898", fontWeight: "600" },
  noticeBody: { fontSize: "13.5px", color: "#5d3d52", margin: "0 0 10px", lineHeight: "1.5" },
};
