import React, { useState } from "react";
import { Users, Plus, Check, X } from "lucide-react";
import {
  INITIAL_COURSES,
  ROSTER,
  INITIAL_ATTENDANCE,
  INITIAL_GRADES,
} from "../../../data/mockData";
import { letterGrade } from "../../../utils/helpers";

export function FacultyDashboard({ user }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [courses] = useState(
    INITIAL_COURSES.filter((c) => c.instructor === user.name)
  );
  const [selectedCourse, setSelectedCourse] = useState(courses[0]?.id || "CS301");
  const [attendance, setAttendance] = useState(INITIAL_ATTENDANCE);
  const [grades, setGrades] = useState(INITIAL_GRADES);

  const handleAttendanceToggle = (courseId, studentId) => {
    setAttendance((prev) => ({
      ...prev,
      [courseId]: {
        ...prev[courseId],
        [studentId]: !prev[courseId]?.[studentId],
      },
    }));
  };

  const handleGradeChange = (studentId, courseId, newGrade) => {
    if (isNaN(newGrade) || newGrade > 100 || newGrade < 0) return;
    setGrades((prev) => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [courseId]: newGrade ? parseInt(newGrade) : 0,
      },
    }));
  };

  return (
    <div style={styles.container}>
      {/* Header Stats */}
      <div style={styles.heroSection}>
        <div style={styles.heroStats}>
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, background: "#D9E9F5" }}>
              <Users size={20} color="#4A90E2" />
            </div>
            <div>
              <div style={styles.statValue}>{courses.length}</div>
              <div style={styles.statLabel}>Courses Teaching</div>
            </div>
          </div>
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, background: "#E8D5EC" }}>
              <Users size={20} color="#8B5898" />
            </div>
            <div>
              <div style={styles.statValue}>
                {courses.reduce((acc, c) => acc + c.students, 0)}
              </div>
              <div style={styles.statLabel}>Total Students</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={styles.tabsNav}>
        {[
          { id: "overview", label: "Overview" },
          { id: "attendance", label: "Attendance" },
          { id: "grades", label: "Grades" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              ...styles.tabBtn,
              borderBottom:
                activeTab === tab.id ? "3px solid #4A90E2" : "none",
              color: activeTab === tab.id ? "#1a2847" : "#668099",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={styles.content}>
        {activeTab === "overview" && <OverviewTab courses={courses} />}
        {activeTab === "attendance" && (
          <AttendanceTab
            courses={courses}
            selectedCourse={selectedCourse}
            setSelectedCourse={setSelectedCourse}
            attendance={attendance}
            onToggle={handleAttendanceToggle}
          />
        )}
        {activeTab === "grades" && (
          <GradesTab
            courses={courses}
            selectedCourse={selectedCourse}
            setSelectedCourse={setSelectedCourse}
            grades={grades}
            onGradeChange={handleGradeChange}
          />
        )}
      </div>
    </div>
  );
}

function OverviewTab({ courses }) {
  return (
    <div style={styles.cardGrid}>
      {courses.map((course) => (
        <div key={course.id} style={styles.courseCard}>
          <div style={styles.courseCardTop}>
            <span style={styles.courseMono}>{course.id}</span>
            <span style={styles.badge}>{course.credits} CR</span>
          </div>
          <h3 style={styles.courseTitle}>{course.name}</h3>
          <div style={styles.courseMeta}>
            <div>
              <div style={styles.metaLabel}>Students</div>
              <div style={styles.metaValue}>{course.students}</div>
            </div>
            <div>
              <div style={styles.metaLabel}>Progress</div>
              <div style={styles.metaValue}>{course.progress}%</div>
            </div>
          </div>
          <button style={styles.btn}>Manage Course</button>
        </div>
      ))}
    </div>
  );
}

function AttendanceTab({
  courses,
  selectedCourse,
  setSelectedCourse,
  attendance,
  onToggle,
}) {
  const courseAttendance = attendance[selectedCourse] || {};

  return (
    <div style={styles.panel}>
      <div style={styles.sectionHeading}>
        <h3 style={styles.panelTitle}>Attendance Management</h3>
        <select
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          style={styles.selectInput}
        >
          {courses.map((c) => (
            <option key={c.id} value={c.id}>
              {c.id} - {c.name}
            </option>
          ))}
        </select>
      </div>

      <ul style={styles.rosterList}>
        {ROSTER.map((student) => (
          <li key={student.id}>
            <span style={styles.rosterName}>{student.name}</span>
            <button
              onClick={() => onToggle(selectedCourse, student.id)}
              style={{
                ...styles.togglePill,
                background: courseAttendance[student.id]
                  ? "#D4EDDA"
                  : "#FEE5E5",
                color: courseAttendance[student.id] ? "#155724" : "#C41E3A",
              }}
            >
              {courseAttendance[student.id] ? (
                <Check size={14} />
              ) : (
                <X size={14} />
              )}
              {courseAttendance[student.id] ? "Present" : "Absent"}
            </button>
          </li>
        ))}
      </ul>
      <button style={styles.btnPrimary}>Save Attendance</button>
    </div>
  );
}

function GradesTab({
  courses,
  selectedCourse,
  setSelectedCourse,
  grades,
  onGradeChange,
}) {
  return (
    <div style={styles.panel}>
      <div style={styles.sectionHeading}>
        <h3 style={styles.panelTitle}>Grade Management</h3>
        <select
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          style={styles.selectInput}
        >
          {courses.map((c) => (
            <option key={c.id} value={c.id}>
              {c.id} - {c.name}
            </option>
          ))}
        </select>
      </div>

      <div style={styles.tableWrap}>
        <table style={styles.dataTable}>
          <thead>
            <tr>
              <th>Student Name</th>
              <th>ID</th>
              <th>Marks</th>
              <th>Grade</th>
            </tr>
          </thead>
          <tbody>
            {ROSTER.map((student) => {
              const studentGrades = grades[student.id] || {};
              const mark = studentGrades[selectedCourse] || 0;
              return (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td style={styles.muted}>{student.id}</td>
                  <td>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={mark}
                      onChange={(e) =>
                        onGradeChange(student.id, selectedCourse, e.target.value)
                      }
                      style={styles.gradeInput}
                    />
                  </td>
                  <td>
                    <span style={styles.gradeBadge}>{letterGrade(mark)}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <button style={styles.btnPrimary}>Save Grades</button>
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
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: "16px",
  },
  courseCard: {
    background: "white",
    border: "1px solid #e8e8f0",
    borderRadius: "16px",
    padding: "18px",
  },
  courseCardTop: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px",
  },
  courseMono: {
    fontFamily: "monospace",
    fontSize: "11px",
    background: "#D9E9F5",
    padding: "2px 8px",
    borderRadius: "6px",
    color: "#4A90E2",
  },
  badge: {
    background: "#E8D5EC",
    color: "#8B5898",
    fontWeight: "700",
    padding: "2px 8px",
    borderRadius: "6px",
    fontSize: "11px",
  },
  courseTitle: { fontSize: "15px", margin: "0 0 8px", fontWeight: "600" },
  courseMeta: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    marginBottom: "12px",
  },
  metaLabel: { fontSize: "11px", color: "#668099" },
  metaValue: { fontSize: "16px", fontWeight: "700", color: "#1a2847" },
  btn: {
    background: "none",
    border: "1px solid #8B5898",
    color: "#8B5898",
    borderRadius: "8px",
    padding: "6px 10px",
    fontSize: "12px",
    cursor: "pointer",
    fontWeight: "600",
    fontFamily: "inherit",
  },
  panel: {
    background: "white",
    border: "1px solid #e8e8f0",
    borderRadius: "18px",
    padding: "20px",
  },
  sectionHeading: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "18px",
    gap: "12px",
  },
  panelTitle: { fontSize: "16px", fontWeight: "600", margin: 0 },
  selectInput: {
    border: "1px solid #e8e8f0",
    borderRadius: "10px",
    padding: "8px 12px",
    fontSize: "13px",
    fontFamily: "inherit",
    outline: "none",
  },
  rosterList: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  rosterList: {
    listStyle: "none",
    margin: "0 0 16px 0",
    padding: 0,
  },
  rosterList: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  rosterName: { flex: 1, fontSize: "13.5px" },
  togglePill: {
    border: "none",
    borderRadius: "20px",
    padding: "6px 12px",
    fontSize: "12px",
    fontWeight: "700",
    display: "flex",
    alignItems: "center",
    gap: "4px",
    cursor: "pointer",
    fontFamily: "inherit",
  },
  tableWrap: { overflowX: "auto", marginBottom: "16px" },
  dataTable: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "13px",
  },
  muted: { color: "#668099", fontSize: "12px" },
  gradeInput: {
    width: "56px",
    border: "1px solid #e8e8f0",
    borderRadius: "6px",
    padding: "5px 6px",
    fontSize: "13px",
    textAlign: "center",
  },
  gradeBadge: {
    background: "#E8D5EC",
    color: "#8B5898",
    fontWeight: "700",
    padding: "3px 10px",
    borderRadius: "8px",
    fontSize: "12px",
  },
  btnPrimary: {
    background: "#4A90E2",
    color: "white",
    border: "none",
    borderRadius: "10px",
    padding: "10px 16px",
    fontSize: "13.5px",
    fontWeight: "600",
    cursor: "pointer",
    fontFamily: "inherit",
  },
};
