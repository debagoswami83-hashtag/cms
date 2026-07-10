// Demo accounts — in a real app this would be a backend lookup.
export const ACCOUNTS = {
  "debadrita.goswami@adamasuniversity.ac.in": {
    password: "student123",
    name: "Debadrita Goswami",
    initials: "DG",
    id: "AU2024117",
    role: "student",
    roleLabel: "Student",
    dept: "Computer Science",
    year: "3rd Year, Sem 5",
  },
  "tushar.dey@adamasuniversity.ac.in": {
    password: "faculty123",
    name: "Tushar Kanti Dey",
    initials: "TD",
    id: "AU-FAC-0042",
    role: "faculty",
    roleLabel: "Faculty",
    dept: "Computer Science",
    year: "Associate Professor",
  },
  "priya.nair@adamasuniversity.ac.in": {
    password: "admin123",
    name: "Priya Nair",
    initials: "PN",
    id: "AU-ADM-0009",
    role: "admin",
    roleLabel: "Admin",
    dept: "Registrar's Office",
    year: "Administrator",
  },
};

export const INITIAL_COURSES = [
  { id: "CS301", name: "Data Structures & Algorithms", instructor: "Tushar Kanti Dey", credits: 4, students: 42, progress: 68 },
  { id: "CS305", name: "Database Management Systems", instructor: "Dr. Meera Iyer", credits: 3, students: 38, progress: 55 },
  { id: "CS310", name: "Computer Networks", instructor: "Tushar Kanti Dey", credits: 3, students: 45, progress: 72 },
  { id: "HU201", name: "Technical Communication", instructor: "Prof. Anjali Rao", credits: 2, students: 60, progress: 80 },
];

export const ROSTER = [
  { id: "AU2024117", name: "Debadrita Goswami", cgpa: 8.7 },
  { id: "AU2024122", name: "Kabir Malhotra", cgpa: 7.9 },
  { id: "AU2024103", name: "Ishita Bose", cgpa: 9.1 },
  { id: "AU2024140", name: "Dev Patel", cgpa: 6.8 },
  { id: "AU2024155", name: "Sara Khan", cgpa: 8.2 },
  { id: "AU2024118", name: "Arjun Nair", cgpa: 7.4 },
];

export const INITIAL_ATTENDANCE = {
  "CS301": { "AU2024117": true, "AU2024122": true, "AU2024103": true, "AU2024140": false, "AU2024155": true, "AU2024118": false },
  "CS305": { "AU2024117": true, "AU2024122": false, "AU2024103": true, "AU2024140": true, "AU2024155": true, "AU2024118": true },
};

export const STUDENT_ATTENDANCE_SUMMARY = [
  { course: "CS301", label: "Data Structures & Algorithms", pct: 91 },
  { course: "CS305", label: "Database Management Systems", pct: 76 },
  { course: "CS310", label: "Computer Networks", pct: 88 },
  { course: "HU201", label: "Technical Communication", pct: 95 },
];

export const INITIAL_GRADES = {
  "AU2024117": { CS301: 88, CS305: 74, CS310: 91, HU201: 95 },
  "AU2024122": { CS301: 72, CS305: 68, CS310: 80, HU201: 85 },
  "AU2024103": { CS301: 95, CS305: 90, CS310: 93, HU201: 97 },
  "AU2024140": { CS301: 60, CS305: 55, CS310: 65, HU201: 70 },
  "AU2024155": { CS301: 82, CS305: 78, CS310: 84, HU201: 88 },
  "AU2024118": { CS301: 70, CS305: 72, CS310: 75, HU201: 80 },
};

export const TIMETABLE = {
  days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
  slots: ["9:00 – 10:00", "10:15 – 11:15", "11:30 – 12:30", "1:30 – 2:30", "2:45 – 3:45"],
  grid: {
    Mon: ["CS301 · R204", "CS305 · R118", "—", "CS310 · Lab2", "HU201 · R305"],
    Tue: ["CS305 · R118", "—", "CS301 · R204", "HU201 · R305", "—"],
    Wed: ["CS310 · Lab2", "CS301 · R204", "CS305 · R118", "—", "—"],
    Thu: ["—", "CS310 · Lab2", "HU201 · R305", "CS301 · R204", "CS305 · R118"],
    Fri: ["CS301 · R204", "—", "CS310 · Lab2", "—", "HU201 · R305"],
  },
};

export const INITIAL_FEES = {
  tuition: 85000,
  hostel: 45000,
  paid: 85000,
  dueDate: "25 Jul 2026",
  history: [
    { id: 1, label: "Tuition Fee – Sem 5", amount: 85000, date: "02 Jul 2026", status: "Paid" },
    { id: 2, label: "Hostel Fee – Sem 5", amount: 45000, date: "—", status: "Due" },
  ],
};

export const ADMIN_FEE_OVERVIEW = [
  { id: "AU2024117", name: "Debadrita Goswami", due: 45000, status: "Due" },
  { id: "AU2024122", name: "Kabir Malhotra", due: 0, status: "Paid" },
  { id: "AU2024103", name: "Ishita Bose", due: 0, status: "Paid" },
  { id: "AU2024140", name: "Dev Patel", due: 62000, status: "Overdue" },
  { id: "AU2024155", name: "Sara Khan", due: 0, status: "Paid" },
];

export const INITIAL_NOTICES = [
  { id: 1, title: "Mid-Semester Exam Schedule Released", body: "Timetable for mid-sem exams (Jul 28 – Aug 4) is posted on the department board and student portal.", date: "08 Jul 2026", author: "Registrar's Office", priority: "high" },
  { id: 2, title: "Hostel Allotment Results – Sem 5", body: "Hostel allotment results for Sem 5 have been announced. Check your email or the hostel portal for details.", date: "06 Jul 2026", author: "Dean of Students", priority: "medium" },
  { id: 3, title: "Tech Fest 2026 – Call for Participation", body: "Register your team for TechFest 2026. Categories: Code Sprint, Hackathon, Web Design, Robotics. Deadline: 15 Jul 2026.", date: "04 Jul 2026", author: "Student Affairs", priority: "low" },
  { id: 4, title: "Important: Fee Payment Deadline Extended", body: "Due to popular request, the fee payment deadline for Sem 5 has been extended to 25 Jul 2026.", date: "02 Jul 2026", author: "Finance Office", priority: "high" },
];

export const FACULTY_COURSES = {
  "AU-FAC-0042": [
    { id: "CS301", name: "Data Structures & Algorithms", students: 42 },
    { id: "CS310", name: "Computer Networks", students: 45 },
  ],
};

export const ADMIN_DEPARTMENT_ROSTER = [
  { id: "CS", name: "Computer Science", students: 120 },
  { id: "ENG", name: "Mechanical Engineering", students: 98 },
  { id: "EC", name: "Electronics & Communication", students: 105 },
  { id: "CIVIL", name: "Civil Engineering", students: 87 },
];

export const ADMIN_FINANCE_SUMMARY = {
  totalCollected: 12460000,
  totalDue: 245000,
  totalStudents: 300,
};

export const ADMIN_ANNOUNCEMENTS = [
  { id: 1, title: "New Academic Calendar Released", body: "2024-25 Academic Year schedule is now live.", author: "Registrar", date: "10 Jul 2026", type: "announcement" },
  { id: 2, title: "Campus Maintenance Alert", body: "East Block will be under maintenance Jul 20-22.", author: "Facilities", date: "08 Jul 2026", type: "alert" },
];
