import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Skills() {
  const navigate = useNavigate();

  const [role, setRole] = useState("");
  const [skillsToLearn, setSkillsToLearn] = useState("");
  const [skillsToTeach, setSkillsToTeach] = useState("");

  // 🔹 Clean skills (remove spaces + lowercase)
  const cleanSkills = (skills) => {
    return skills
      .split(",")
      .map((skill) => skill.trim().toLowerCase())
      .filter((skill) => skill !== "");
  };

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        "http://localhost:5000/api/users/profile",
        {
          role,
          skillsToLearn: cleanSkills(skillsToLearn),
          skillsToTeach: cleanSkills(skillsToTeach)
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      // 🔥 Smooth redirect
      navigate("/dashboard");

    } catch (err) {
      console.log(err);
      alert("Error saving profile");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>

        <h2 style={styles.title}>Complete Your Profile</h2>

        {/* 🔹 Role Selection */}
        <select
          style={styles.input}
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="">Select Role</option>
          <option value="learner">Learner</option>
          <option value="teacher">Teacher</option>
          <option value="both">Both</option>
        </select>

        {/* 🔹 Skills to Learn */}
        {(role === "learner" || role === "both") && (
          <input
            style={styles.input}
            placeholder="Skills to Learn (e.g. react, python)"
            value={skillsToLearn}
            onChange={(e) => setSkillsToLearn(e.target.value)}
          />
        )}

        {/* 🔹 Skills to Teach */}
        {(role === "teacher" || role === "both") && (
          <input
            style={styles.input}
            placeholder="Skills to Teach (e.g. java, painting)"
            value={skillsToTeach}
            onChange={(e) => setSkillsToTeach(e.target.value)}
          />
        )}

        <button style={styles.button} onClick={handleSubmit}>
          Save Profile
        </button>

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
    background: "linear-gradient(135deg, #c2ffd8, #a1c4fd)"
  },

  box: {
    background: "white",
    padding: "30px",
    borderRadius: "12px",
    width: "340px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
  },

  title: {
    textAlign: "center",
    marginBottom: "10px"
  },

  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    outline: "none"
  },

  button: {
    padding: "12px",
    background: "#4facfe",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold"
  }
};

export default Skills;