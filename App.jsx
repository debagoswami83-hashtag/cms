import React, { useState } from "react";
import LoginPage from "./LoginPage";
import StudentDashboard from "./StudentDashboard";
import FacultyDashboard from "./FacultyDashboard";
import AdminDashboard from "./AdminDashboard";
import { Topbar, Sidebar } from "./Layout";
import "./main.css";

function App() {
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setSidebarOpen(false);
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div style={styles.app}>
      <Sidebar
        user={user}
        onLogout={handleLogout}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div style={styles.mainContent}>
        <Topbar
          user={user}
          onLogout={handleLogout}
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        />

        <main style={styles.content}>
          {user.role === "student" && <StudentDashboard user={user} />}
          {user.role === "faculty" && <FacultyDashboard user={user} />}
          {user.role === "admin" && <AdminDashboard />}
        </main>
      </div>
    </div>
  );
}

const styles = {
  app: {
    display: "flex",
    minHeight: "100vh",
    background: "#f9f8fa",
  },
  mainContent: {
    flex: 1,
    marginLeft: "270px",
    display: "flex",
    flexDirection: "column",
  },
  content: {
    padding: "28px",
    maxWidth: "1080px",
    width: "100%",
    margin: "0 auto",
    flex: 1,
  },
};

export default App;
