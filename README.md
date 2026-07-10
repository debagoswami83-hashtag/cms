# College App - Adamas University Academic Portal

A comprehensive multi-role academic management system built with React. Supports Student, Faculty, and Admin dashboards with features for course management, attendance tracking, grade management, and more.

## Project Structure

```
college-app/
├── src/
│   ├── components/
│   │   ├── Login/
│   │   │   ├── LoginPage.jsx
│   │   │   └── index.js
│   │   ├── Dashboard/
│   │   │   ├── StudentDashboard/
│   │   │   │   └── StudentDashboard.jsx
│   │   │   ├── FacultyDashboard/
│   │   │   │   └── FacultyDashboard.jsx
│   │   │   ├── AdminDashboard/
│   │   │   │   └── AdminDashboard.jsx
│   │   │   └── index.js
│   │   ├── Common/
│   │   │   ├── Layout.jsx (Topbar & Sidebar)
│   │   │   └── index.js
│   │   └── components/
│   ├── data/
│   │   ├── mockData.js (All mock data)
│   │   └── index.js
│   ├── utils/
│   │   ├── helpers.js (Utility functions)
│   │   └── index.js
│   ├── styles/
│   │   └── main.css (Global styles)
│   ├── App.jsx (Main application component)
│   └── index.jsx (Entry point)
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js 16+ and npm or yarn

### Installation

1. **Navigate to project directory:**
   ```bash
   cd college-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

   The app will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

## Demo Accounts

Login with these test accounts:

| Role | Email | Password |
|------|-------|----------|
| Student | debadrita.goswami@adamasuniversity.ac.in | student123 |
| Faculty | tushar.dey@adamasuniversity.ac.in | faculty123 |
| Admin | priya.nair@adamasuniversity.ac.in | admin123 |

## Features by Role

### Student Dashboard
- View enrolled courses and progress
- Check attendance records
- View grades and performance
- Access timetable
- Track fee payments
- Read notices and announcements

### Faculty Dashboard
- Manage assigned courses
- Mark attendance
- Manage student grades
- View course details
- Monitor class progress

### Admin Dashboard
- Overview of all departments
- Finance management and fee tracking
- Course management
- Department roster
- Post announcements and alerts

## Key Components

### Data Management (`src/data/mockData.js`)
All mock data is centralized here for easy updates:
- Student/Faculty/Admin accounts
- Courses
- Attendance records
- Grades
- Fees
- Notices and announcements

### Utilities (`src/utils/helpers.js`)
Helper functions for common operations:
- `letterGrade()` - Convert marks to letter grades
- `formatCurrency()` - Format numbers as currency
- `formatDate()` - Format dates

### Layout Components (`src/components/Common/Layout.jsx`)
- **Sidebar** - Navigation and user info
- **Topbar** - Header with search and user menu

### Dashboard Components
Each role has its own dashboard component with role-specific functionality and styling.

## Styling

The app uses a design system with predefined colors and spacing:
- CSS variables defined in `src/styles/main.css`
- Inline styles for component-specific styling
- Mobile-responsive design (breakpoint at 760px)

## Development Tips

1. **Adding new data:** Add to `src/data/mockData.js`
2. **Creating new components:** Use existing components as templates
3. **State management:** Currently using React hooks (useState, useMemo)
4. **Routing:** Can be extended with React Router for multi-page navigation
5. **Backend integration:** Replace mock data endpoints with actual API calls

## Dependencies

- **react** - UI library
- **react-dom** - React DOM rendering
- **lucide-react** - Icon library

## Future Enhancements

- [ ] Add React Router for navigation
- [ ] Implement backend API integration
- [ ] Add user authentication with JWT
- [ ] Database integration
- [ ] Email notifications
- [ ] Mobile app version
- [ ] Dark mode support
- [ ] Advanced analytics and reporting

## License

MIT License - Feel free to use for educational purposes.

## Support

For questions or issues, refer to the component structure and inline comments in the code.
