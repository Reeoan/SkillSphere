import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AcceptedSessions = ({ userId }) => {
  const [sessions, setSessions] = useState([]);
  const navigate = useNavigate();

  // ✅ FIX: wrap with useCallback
  const fetchSessions = useCallback(async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/requests/accepted/${userId}`
      );
      setSessions(res.data);
    } catch (err) {
      console.log(err);
    }
  }, [userId]);

  useEffect(() => {
    fetchSessions();
  }, [fetchSessions]);

  const markCompleted = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/requests/complete/${id}`
      );

      alert("Session marked as completed");

      // 👉 Redirect to review page
      navigate(`/review/${id}`);

    } catch (err) {
      console.log(err);
    }
  };

  return (
  <div className="container">
    <h2 className="title">Accepted Sessions</h2>

    {sessions.length === 0 ? (
      <p className="empty">No sessions found</p>
    ) : (
      <div className="card-grid">
        {sessions.map((session) => (
          <div className="card" key={session._id}>
            <h3>{session.skill}</h3>

            <p>
              <b>With:</b>{" "}
              {session.fromUser?._id === userId
                ? session.toUser?.name
                : session.fromUser?.name}
            </p>

            {session.meetingLink && (
              <a
                href={session.meetingLink}
                target="_blank"
                rel="noreferrer"
                className="join-btn"
              >
                Join Meeting
              </a>
            )}

            <button
              className="complete-btn"
              onClick={() => markCompleted(session._id)}
            >
              Mark Completed
            </button>
          </div>
        ))}
      </div>
    )}
  </div>
);
};

export default AcceptedSessions;