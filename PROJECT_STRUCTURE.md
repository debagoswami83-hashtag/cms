# Project Structure Guide

## Folder Organization

```
college-app/
│
├── src/                          # Source code
│   ├── components/               # React components
│   │   ├── Login/               # Login page
│   │   │   ├── LoginPage.jsx
│   │   │   └── index.js
│   │   │
│   │   ├── Dashboard/           # Main dashboards
│   │   │   ├── StudentDashboard/
│   │   │   │   └── StudentDashboard.jsx
│   │   │   ├── FacultyDashboard/
│   │   │   │   └── FacultyDashboard.jsx
│   │   │   ├── AdminDashboard/
│   │   │   │   └── AdminDashboard.jsx
│   │   │   └── index.js        # Exports all dashboards
│   │   │
│   │   └── Common/              # Shared components
│   │       ├── Layout.jsx       # Topbar & Sidebar
│   │       └── index.js
│   │
│   ├── data/                    # Data layer
│   │   ├── mockData.js          # All mock data (CENTRAL DATA FILE)
│   │   └── index.js
│   │
│   ├── utils/                   # Helper functions
│   │   ├── helpers.js           # Utility functions
│   │   └── index.js
│   │
│   ├── styles/                  # Global styles
│   │   └── main.css
│   │
│   ├── App.jsx                  # Main app component
│   └── index.jsx                # Entry point
│
├── index.html                   # HTML entry point
├── package.json                 # Dependencies
├── vite.config.js              # Build configuration
├── .gitignore
├── README.md                    # Setup instructions
└── PROJECT_STRUCTURE.md        # This file

```

## File Descriptions

### Root Level
- **index.html** - HTML template, loads React app
- **package.json** - NPM dependencies and scripts
- **vite.config.js** - Vite build tool configuration
- **.gitignore** - Git exclusion rules
- **README.md** - Setup and usage guide

### src/components/
**Purpose:** All React components organized by feature

#### Login/
- **LoginPage.jsx** - Login form component
  - Handles authentication
  - Validates credentials against mock data
  - Passes user data to parent App

#### Dashboard/
- **StudentDashboard.jsx** - Student-specific dashboard
  - Courses, Grades, Attendance, Timetable, Fees, Notices
  
- **FacultyDashboard.jsx** - Faculty-specific dashboard
  - My Courses, Attendance Management, Grades Management
  
- **AdminDashboard.jsx** - Admin-specific dashboard
  - Overview, Finance, Courses, Departments, Announcements

#### Common/
- **Layout.jsx** - Reusable layout components
  - **Sidebar** - Left navigation panel
  - **Topbar** - Top header with search and user menu
  
### src/data/
**Purpose:** Centralized data management

- **mockData.js** - All mock/demo data
  - ACCOUNTS - User credentials
  - INITIAL_COURSES - Course information
  - ROSTER - Student list
  - INITIAL_ATTENDANCE - Attendance records
  - INITIAL_GRADES - Grade data
  - TIMETABLE - Class schedule
  - INITIAL_FEES - Fee information
  - INITIAL_NOTICES - Announcements
  - ADMIN_* - Admin-specific data

### src/utils/
**Purpose:** Reusable utility functions

- **helpers.js** - Common functions
  - `letterGrade()` - Marks to letter grade conversion
  - `formatCurrency()` - Currency formatting
  - `formatDate()` - Date formatting

### src/styles/
**Purpose:** Global styling

- **main.css** - Contains:
  - CSS variables (colors, spacing)
  - Global styles
  - Typography rules
  - Responsive breakpoints
  - Utility classes

### Root Components
- **App.jsx** - Main application component
  - Routes between Login and Dashboards
  - Manages user state
  - Renders Sidebar/Topbar
  
- **index.jsx** - React entry point
  - Mounts React app to DOM

## Import Patterns

### Importing Components
```javascript
// From Login
import { LoginPage } from "./components/Login";

// From Dashboards
import { StudentDashboard } from "./components/Dashboard";

// From Common
import { Topbar, Sidebar } from "./components/Common";
```

### Importing Data
```javascript
// Single import
import { ACCOUNTS } from "./data/mockData";

// Multiple imports
import { ACCOUNTS, INITIAL_COURSES, ROSTER } from "./data/mockData";

// Or use index
import { ACCOUNTS } from "./data";
```

### Importing Utils
```javascript
// Direct import
import { letterGrade } from "./utils/helpers";

// Or use index
import { letterGrade } from "./utils";
```

## Adding New Features

### Add a New Page/Section
1. Create folder under `src/components/FeatureName/`
2. Create main component file `FeatureName.jsx`
3. Add to `src/components/FeatureName/index.js`
4. Import and use in App.jsx or Dashboard

### Add New Data
1. Add to `src/data/mockData.js`
2. Export from `src/data/index.js`
3. Import in components using it

### Add New Utility
1. Create function in `src/utils/helpers.js`
2. Export from `src/utils/index.js`
3. Import in components using it

## Design System

Colors are defined as CSS variables in `main.css`:
- `--blossom: #d97fa3` (Primary pink)
- `--mauve: #8b5898` (Secondary purple)
- `--ink-soft: #9b7892` (Soft text)
- `--plum: #3d1730` (Dark text)
- `--blush: #f5e6f0` (Light background)

## Component Relationships

```
App.jsx
├── LoginPage (if not logged in)
└── Sidebar (when logged in)
└── Topbar
    └── StudentDashboard (if role === 'student')
    └── FacultyDashboard (if role === 'faculty')
    └── AdminDashboard (if role === 'admin')
```

## Data Flow

```
mockData.js
    ↓
Components (StudentDashboard, etc.)
    ↓
state (useState hooks)
    ↓
UI Rendering
```

## Tips for Development

1. **Edit mock data** - All in one file (`mockData.js`)
2. **Component reusability** - Common components in `Common/`
3. **Style consistency** - Use CSS variables from `main.css`
4. **Imports** - Use index.js files for cleaner imports
5. **Expandability** - Easy to add new sections/features with folder structure

## File Naming Conventions

- **Components:** PascalCase (LoginPage.jsx, StudentDashboard.jsx)
- **Utilities:** camelCase (helpers.js)
- **Data:** camelCase (mockData.js)
- **Styles:** kebab-case (main.css)
- **Folders:** PascalCase (LoginPage, StudentDashboard, Common)
