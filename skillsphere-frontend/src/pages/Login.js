import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/login",
        { email, password }
      );

      console.log("Login Response:", res.data);

      // ✅ Save token
      localStorage.setItem("token", res.data.token);

      // ✅ Save full user
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // 🔥 FIX: Handle both _id and id
      const userId = res.data.user?._id || res.data.user?.id;

      if (!userId) {
        alert("User ID not found. Check backend response.");
        return;
      }

      localStorage.setItem("userId", userId);

      console.log("Saved userId:", userId);

      // 🔁 Redirect
      if (!res.data.user.role) {
        navigate("/skills");
      } else {
        navigate("/dashboard");
      }

      // 🔥 Force reload so App.js reads updated userId
      window.location.reload();

    } catch (err) {
      console.log(err);
      alert("Login failed");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        
        <h1 style={styles.title}>SkillSphere</h1>
        <p style={styles.tagline}>Learn. Teach. Grow.</p>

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

        <button style={styles.button} onClick={handleLogin}>
          Login
        </button>

        <p style={styles.link} onClick={() => navigate("/forgot-password")}>
          Forgot Password?
        </p>

        <p style={styles.link} onClick={() => navigate("/register")}>
          New user? Register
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
    background: "linear-gradient(135deg, #fbc2eb, #a6c1ee, #c2ffd8)"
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
    color: "transparent"
  },

  tagline: {
    textAlign: "center",
    fontSize: "14px",
    color: "#555",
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
    background: "linear-gradient(45deg, #ff758c, #7f7fd5)",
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

export default Login;