export const ACCOUNTS = {
  "debadrita.goswami@adamasuniversity.ac.in": {
    password: "student123",
    role: "student",
    name: "Debadrita Goswami",
    id: "S1001",
    initials: "DG",
    roleLabel: "Student",
  }
  ,
  "nitsh.kumar@adamasuniversity.ac.in": {
    password: "faculty123",
    role: "faculty",
    name: "Nitsh Kumar",
    id: "F2001",
    initials: "NK",
    roleLabel: "Faculty",
  },
  "priya.nair@adamasuniversity.ac.in": {
    password: "admin123",
    role: "admin",
    name: "Priya Nair",
    id: "A3001",
    initials: "PN",
    roleLabel: "Administrator",
  },
};

export const INITIAL_COURSES = [
  { id: "CS101", name: "Intro to CS", instructor: "Nitsh Kumar", credits: 3, students: 120, progress: 78 },
  { id: "CS201", name: "Data Structures", instructor: "Nitsh Kumar", credits: 4, students: 80, progress: 65 },
  { id: "CS301", name: "Algorithms", instructor: "Nitsh Kumar", credits: 4, students: 60, progress: 54 },
];

export const STUDENT_ATTENDANCE_SUMMARY = [
  { course: "CS101", label: "Intro to CS", pct: 92 },
  { course: "CS201", label: "Data Structures", pct: 88 },
];

export const INITIAL_GRADES = {
  S1001: { CS101: 85, CS201: 78, CS301: 0 },
};

export const TIMETABLE = {
  days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
  slots: ["09:00-10:00", "10:15-11:15", "11:30-12:30", "14:00-15:00"],
  grid: {
    Mon: ["CS101", "CS201", "Lunch", "CS301"],
    Tue: ["CS201", "CS101", "CS301", "Lab"],
    Wed: ["CS101", "Seminar", "CS201", "CS301"],
    Thu: ["CS301", "CS201", "CS101", "Lab"],
    Fri: ["CS101", "CS201", "CS301", "Review"],
  },
};

export const INITIAL_FEES = { hostel: 25000, dueDate: "31 Jul 2026", history: [{ id: 1, label: "Tuition", date: "01 Jun 2026", amount: 50000, status: "Paid" }] };

export const INITIAL_NOTICES = [
  { id: 1, title: "Semester Registration", body: "Registration opens next week.", date: "01 Jul 2026", priority: "medium", author: "Admin" },
  { id: 2, title: "Library Closed", body: "Maintenance on Sunday.", date: "05 Jul 2026", priority: "low", author: "Library" },
];

export const ROSTER = [
  { id: "S1001", name: "Debadrita Goswami" },
  { id: "S1002", name: "Asha Kumar" },
  { id: "S1003", name: "Rohit Singh" },
];

export const INITIAL_ATTENDANCE = {
  CS101: { S1001: true, S1002: false, S1003: true },
  CS201: { S1001: true, S1002: true, S1003: false },
};

export const ADMIN_FEE_OVERVIEW = [
  { id: "S1001", name: "Debadrita Goswami", due: 15000, status: "Due" },
  { id: "S1002", name: "Asha Kumar", due: 0, status: "Paid" },
];

export const ADMIN_DEPARTMENT_ROSTER = [
  { id: "CS", name: "Computer Science", students: 480 },
  { id: "EE", name: "Electronics", students: 320 },
];

export const ADMIN_FINANCE_SUMMARY = { totalCollected: 12500000 };
export const ADMIN_ANNOUNCEMENTS = [
  { id: 1, title: "New Admissions", body: "Admissions open for 2026.", author: "Registrar", date: "10 Jun 2026", type: "announcement" },
];
