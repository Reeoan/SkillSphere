import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/api/users",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        // find current user from list
        const currentUser = res.data.find(
          (u) => u._id === JSON.parse(localStorage.getItem("user")).id
        );

        setUser(currentUser);

      } catch (err) {
        console.log(err);
      }
    };

    fetchProfile();
  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>{user.name}</h2>
        <p>{user.email}</p>

        <p><strong>Role:</strong> {user.role}</p>

        <p>
          <strong>Skills to Learn:</strong>{" "}
          {user.skillsToLearn.join(", ") || "None"}
        </p>

        <p>
          <strong>Skills to Teach:</strong>{" "}
          {user.skillsToTeach.join(", ") || "None"}
        </p>

        <button style={styles.button} onClick={() => navigate("/skills")}>
          Edit Skills
        </button>

        <button style={styles.matchBtn} onClick={() => navigate("/dashboard")}>
          View Matches
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #fbc2eb, #a6c1ee)"
  },

  card: {
    background: "white",
    padding: "30px",
    borderRadius: "12px",
    textAlign: "center",
    width: "300px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
  },

  button: {
    marginTop: "10px",
    padding: "10px",
    width: "100%",
    borderRadius: "6px",
    border: "none",
    background: "#4facfe",
    color: "white",
    cursor: "pointer"
  },

  matchBtn: {
    marginTop: "10px",
    padding: "10px",
    width: "100%",
    borderRadius: "6px",
    border: "none",
    background: "#7f7fd5",
    color: "white",
    cursor: "pointer"
  }
};

export default Profile;