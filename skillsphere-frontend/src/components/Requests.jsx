import { useEffect, useState } from "react";
import axios from "axios";

const Requests = ({ userId }) => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        if (!userId) return;

        console.log("Fetching for user:", userId);

        const res = await axios.get(
          `http://localhost:5000/api/requests/received/${userId}`
        );

        console.log("API Response:", res.data);

        setRequests(res.data);
      } catch (err) {
        console.log("Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, [userId]);

  const handleAction = async (id, action) => {
    try {
      await axios.put(
        `http://localhost:5000/api/requests/${action}/${id}`
      );

      // remove request from UI after action
      setRequests((prev) => prev.filter((r) => r._id !== id));
    } catch (err) {
      console.log("Action Error:", err);
    }
  };

  return (
    <div>
      <h2>Pending Requests</h2>

      {/* 🔄 Loading */}
      {loading ? (
        <p>Loading...</p>
      ) : requests.length === 0 ? (
        <p>No pending requests</p>
      ) : (
        requests.map((req) => (
          <div key={req._id} style={{ marginBottom: "20px" }}>
            <p>
              <b>{req.fromUser?.name || "Unknown User"}</b> wants to learn{" "}
              <b>{req.skill}</b>
            </p>

            <button onClick={() => handleAction(req._id, "accept")}>
              Accept
            </button>

            <button onClick={() => handleAction(req._id, "reject")}>
              Reject
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default Requests;