# Quick Start Guide

## ⚡ Get Running in 3 Steps

### 1️⃣ Install Dependencies
```bash
cd college-app
npm install
```

### 2️⃣ Start Development Server
```bash
npm run dev
```
The app opens at `http://localhost:3000`

### 3️⃣ Login with Demo Account
Use one of these credentials:

| Role | Email | Password |
|------|-------|----------|
| 👨‍🎓 Student | `debadrita.goswami@adamasuniversity.ac.in` | `student123` |
| 👨‍🏫 Faculty | `tushar.dey@adamasuniversity.ac.in` | `faculty123` |
| 👨‍💼 Admin | `priya.nair@adamasuniversity.ac.in` | `admin123` |

---

## 📁 Project Structure (Simplified)

```
src/
├── components/          ← React UI components
│   ├── Login/
│   ├── Dashboard/       ← Main dashboards (Student, Faculty, Admin)
│   └── Common/          ← Sidebar & Topbar
├── data/               ← All mock data (EDIT HERE)
├── utils/              ← Helper functions
├── styles/             ← Global CSS
└── App.jsx             ← Main app
```

---

## 🎨 Understanding the Code

### Where to find things:

**Want to change mock data?** 
→ Edit `src/data/mockData.js`

**Want to edit the Student Dashboard?** 
→ Edit `src/components/Dashboard/StudentDashboard/StudentDashboard.jsx`

**Want to change colors/fonts?** 
→ Edit `src/styles/main.css` (CSS variables section)

**Want to add a new page?** 
→ Create a folder in `src/components/` with your component

---

## 📊 Features by Role

### Student View
- Dashboard with course cards
- Attendance tracking
- Grades management
- Timetable view
- Fee payments
- Notices board

### Faculty View
- Courses management
- Mark attendance
- Update grades
- View student roster

### Admin View
- System overview
- Financial dashboard
- Course management
- Department roster
- Post announcements

---

## 🚀 Common Tasks

### Add a new mock data item:
```javascript
// In src/data/mockData.js
export const INITIAL_COURSES = [
  { id: "CS301", name: "...", ... },
  // ADD NEW COURSE HERE
];
```

### Add a utility function:
```javascript
// In src/utils/helpers.js
export function myNewFunction() {
  // Your code
}
```

### Import and use it:
```javascript
import { myNewFunction } from "../utils/helpers";
// Use: myNewFunction()
```

---

## 🔧 Build for Production

```bash
npm run build
```

Output in `dist/` folder - ready to deploy!

---

## 📝 File Naming Rules

- **Components:** `MyComponent.jsx` (PascalCase)
- **Functions:** `myFunction.js` (camelCase)
- **Folders:** `MyFolder` (PascalCase)
- **CSS:** `main.css` (kebab-case)

---

## 🆘 Need Help?

1. Check `README.md` for detailed setup
2. See `PROJECT_STRUCTURE.md` for architecture
3. Look at existing components as examples
4. Check inline comments in code

---

## 💡 Pro Tips

✅ **Always update `mockData.js` for data changes** - It's centralized
✅ **Use index.js files for imports** - Cleaner imports
✅ **Check CSS variables in main.css** - For consistent styling
✅ **Reuse existing components** - DRY principle

---

Happy Coding! 🎉
