import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff, AlertCircle } from "lucide-react";
import { ACCOUNTS } from "../../data/mockData";

export function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate network delay
    setTimeout(() => {
      if (!email || !password) {
        setError("Email and password are required.");
        setIsLoading(false);
        return;
      }

      const account = ACCOUNTS[email];
      if (!account || account.password !== password) {
        setError("Invalid email or password. Try the demo accounts.");
        setIsLoading(false);
        return;
      }

      onLogin({ email, ...account });
      setIsLoading(false);
    }, 600);
  };

  return (
    <div style={styles.loginContainer}>
      <div style={styles.loginBox}>
        <div style={styles.loginHeader}>
          <h1 style={styles.loginTitle}>Adamas University</h1>
          <p style={styles.loginSubtitle}>Academic Portal</p>
        </div>

        {error && (
          <div style={styles.errorBox}>
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} style={styles.loginForm}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Email Address</label>
            <div style={styles.inputWrapper}>
              <Mail size={18} />
              <input
                type="email"
                placeholder="student@adamasuniversity.ac.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={styles.input}
              />
            </div>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <div style={styles.inputWrapper}>
              <Lock size={18} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.input}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.toggleBtn}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            style={{
              ...styles.loginBtn,
              opacity: isLoading ? 0.6 : 1,
              cursor: isLoading ? "not-allowed" : "pointer",
            }}
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div style={styles.demoAccounts}>
          <p style={styles.demoTitle}>Demo Accounts:</p>
          <ul style={styles.demoList}>
            <li><strong>Student:</strong> debadrita.goswami@adamasuniversity.ac.in / student123</li>
            <li><strong>Faculty:</strong> tushar.dey@adamasuniversity.ac.in / faculty123</li>
            <li><strong>Admin:</strong> priya.nair@adamasuniversity.ac.in / admin123</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

const styles = {
  loginContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f5e6f0 0%, #e8d5e8 100%)",
    fontFamily: "inherit",
    padding: "16px",
  },
  loginBox: {
    background: "white",
    borderRadius: "20px",
    padding: "40px",
    boxShadow: "0 8px 32px rgba(97, 23, 77, 0.12)",
    width: "100%",
    maxWidth: "380px",
  },
  loginHeader: {
    textAlign: "center",
    marginBottom: "30px",
  },
  loginTitle: {
    fontSize: "24px",
    fontWeight: "700",
    margin: "0 0 8px",
    color: "#3d1730",
  },
  loginSubtitle: {
    fontSize: "14px",
    color: "#9b7892",
    margin: 0,
  },
  errorBox: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "#FEE5E5",
    color: "#C41E3A",
    padding: "12px 14px",
    borderRadius: "10px",
    marginBottom: "18px",
    fontSize: "13.5px",
  },
  loginForm: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
    marginBottom: "24px",
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontSize: "13px",
    fontWeight: "600",
    color: "#3d1730",
  },
  inputWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "#f5e6f0",
    border: "1px solid #e6c9d6",
    borderRadius: "10px",
    padding: "10px 12px",
    color: "#9b7892",
  },
  input: {
    flex: 1,
    border: "none",
    background: "none",
    outline: "none",
    fontSize: "14px",
    fontFamily: "inherit",
    color: "#3d1730",
  },
  toggleBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#9b7892",
    display: "flex",
    alignItems: "center",
    padding: 0,
  },
  loginBtn: {
    background: "#d97fa3",
    color: "white",
    border: "none",
    borderRadius: "10px",
    padding: "12px 16px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    fontFamily: "inherit",
    transition: "background 0.2s ease",
  },
  demoAccounts: {
    background: "#f5e6f0",
    borderRadius: "10px",
    padding: "14px",
    fontSize: "12px",
    color: "#3d1730",
  },
  demoTitle: {
    fontWeight: "600",
    marginTop: 0,
    marginBottom: "8px",
  },
  demoList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    color: "#5d3d52",
  },
};
