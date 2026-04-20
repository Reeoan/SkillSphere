import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [matches, setMatches] = useState([]);
  const [requestedUsers, setRequestedUsers] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/api/users/match",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setMatches(res.data.matches);
      } catch (err) {
        console.log(err);
      }
    };

    fetchMatches();
  }, []);

  // 🔥 CONNECT FUNCTION (FINAL FIXED)
  const handleConnect = async (user) => {
    console.log("Clicked connect", user);

    try {
      const token = localStorage.getItem("token");
      const senderId = localStorage.getItem("userId");

      if (!senderId) {
        alert("User not logged in properly");
        return;
      }

      const skill =
        user.skillsToTeach?.[0] || user.skillsToLearn?.[0];

      const res = await axios.post(
        `http://localhost:5000/api/requests/send/${user._id}`,
        {
          skill,
          fromUser: senderId, // 🔥 IMPORTANT FIX
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Request sent:", res.data);

      setRequestedUsers((prev) => [...prev, user._id]);

    } catch (err) {
      console.log("ERROR:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Failed to send request");
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>✨ Your Matches</h1>

      {/* 🔥 NAVIGATION BUTTONS */}
      <div style={styles.navButtons}>
        <button
          onClick={() => navigate("/requests")}
          style={styles.requestBtn}
        >
          📥 View Requests
        </button>

        <button
          onClick={() => navigate("/sessions")}
          style={styles.sessionBtn}
        >
          🎥 View Sessions
        </button>
      </div>

      {matches.length === 0 ? (
        <p style={styles.empty}>No matches found</p>
      ) : (
        <div style={styles.grid}>
          {matches.map((user) => (
            <div key={user._id} style={styles.card}>
              <h3 style={styles.name}>{user.name}</h3>
              <p style={styles.email}>{user.email}</p>

              <p style={styles.role}>
                {user.role.toUpperCase()}
              </p>

              {user.skillsToTeach.length > 0 && (
                <p style={styles.skill}>
                  🎓 Teaches: {user.skillsToTeach.join(", ")}
                </p>
              )}

              {user.skillsToLearn.length > 0 && (
                <p style={styles.skill}>
                  📘 Learns: {user.skillsToLearn.join(", ")}
                </p>
              )}

              {/* 🔥 CONNECT BUTTON */}
              <button
                style={{
                  ...styles.button,
                  opacity: requestedUsers.includes(user._id) ? 0.6 : 1,
                }}
                onClick={() => handleConnect(user)}
                disabled={requestedUsers.includes(user._id)}
              >
                {requestedUsers.includes(user._id)
                  ? "Requested"
                  : "Connect"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    padding: "30px",
    background: "linear-gradient(135deg, #fbc2eb, #a6c1ee, #c2ffd8)",
  },

  title: {
    textAlign: "center",
    marginBottom: "20px",
    fontWeight: "700",
    color: "#444",
  },

  navButtons: {
    textAlign: "center",
    marginBottom: "20px",
  },

  requestBtn: {
    padding: "10px 15px",
    marginRight: "10px",
    background: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  sessionBtn: {
    padding: "10px 15px",
    background: "#2196F3",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  empty: {
    textAlign: "center",
    color: "#666",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  },

  card: {
    background: "rgba(255, 255, 255, 0.6)",
    backdropFilter: "blur(10px)",
    borderRadius: "15px",
    padding: "20px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
    textAlign: "center",
  },

  name: {
    marginBottom: "5px",
    color: "#333",
  },

  email: {
    fontSize: "12px",
    color: "#777",
  },

  role: {
    margin: "10px 0",
    fontWeight: "bold",
    color: "#7f7fd5",
  },

  skill: {
    fontSize: "14px",
    color: "#555",
    marginBottom: "5px",
  },

  button: {
    marginTop: "10px",
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    background: "linear-gradient(45deg, #ff9a9e, #7f7fd5)",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default Dashboard;