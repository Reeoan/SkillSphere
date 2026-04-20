import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleReset = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/reset-password",
        {
          email,
          newPassword
        }
      );

      alert(res.data.message);

      // ✅ Correct navigation
      window.location.href = "/";
      

    } catch (err) {
       console.log("FULL ERROR:", err);
       console.log("RESPONSE:", err.response);
       console.log("DATA:", err.response?.data);

       alert(err.response?.data?.message || "Reset failed");

    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        
        <h1 style={styles.title}>SkillSphere</h1>
        <p style={styles.tagline}>Learn. Tech. Grow.</p>

        <h3 style={styles.subtitle}>Reset Password</h3>

        <input
          style={styles.input}
          placeholder="Enter your email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Enter new password"
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <button style={styles.button} onClick={handleReset}>
          Reset Password
        </button>

        {/* ✅ Back button */}
        <p
           style={styles.link}
           onClick={() => window.location.href = "http://localhost:3000/"}>

            Back to Login
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #ffecd2, #fcb69f, #a1c4fd, #c2e9fb)"
  },

  box: {
    background: "rgba(255, 255, 255, 0.6)",
    padding: "30px",
    borderRadius: "15px",
    width: "320px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    backdropFilter: "blur(8px)",
    boxShadow: "0 8px 25px rgba(0,0,0,0.1)"
  },

  title: {
    textAlign: "center",
    fontWeight: "800",
    fontSize: "26px",
    background: "linear-gradient(45deg, #7f7fd5, #86a8e7)",
    WebkitBackgroundClip: "text",
    color: "transparent",
    marginBottom: "5px"
  },

  tagline: {
    textAlign: "center",
    fontSize: "14px",
    color: "#555",
    marginBottom: "5px",
    letterSpacing: "1px"
  },

  subtitle: {
    textAlign: "center",
    fontSize: "16px",
    fontWeight: "600",
    color: "#333",
    marginBottom: "10px"
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    outline: "none"
  },

  button: {
    padding: "12px",
    background: "linear-gradient(45deg, #00c6ff, #0072ff)",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  link: {
    textAlign: "center",
    cursor: "pointer",
    color: "#0072ff",
    fontSize: "14px"
  }
};

export default ForgotPassword;