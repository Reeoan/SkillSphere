import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      await axios.post("http://localhost:5000/api/users/register", {
        name,
        email,
        password
      });

      alert("Registered successfully");
      navigate("/");

    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>

        <h1 style={styles.title}>SkillSphere</h1>
        <p style={styles.tagline}>Learn. Tech. Grow.</p>

        <h3 style={styles.subtitle}>Create Account</h3>

        <input
          style={styles.input}
          placeholder="Enter your name"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Enter your email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Enter your password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.button} onClick={handleRegister}>
          Register
        </button>

        {/* Back to login */}
        <p style={styles.link} onClick={() => navigate("/")}>
          Already have an account? Login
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

    // 🌿 NEW pastel gradient
    background: "linear-gradient(135deg, #d4fc79, #96e6a1, #a1c4fd)"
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
    background: "linear-gradient(45deg, #43cea2, #185a9d)",
    WebkitBackgroundClip: "text",
    color: "transparent"
  },

  tagline: {
    textAlign: "center",
    fontSize: "14px",
    color: "#555",
    marginBottom: "5px"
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
    background: "linear-gradient(45deg, #43cea2, #185a9d)",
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

export default Register;