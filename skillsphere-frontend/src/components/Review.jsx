import { useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const Review = () => {
  const { id } = useParams(); // 🔥 get requestId from URL
  const navigate = useNavigate();

  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");

  const submitReview = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/requests/review/${id}`,
        { rating, review }
      );

      alert("Review submitted successfully!");

      // 👉 Go back to dashboard
      navigate("/dashboard");

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h2>Give Review</h2>

      <label>Rating (1-5):</label>
      <br />
      <input
        type="number"
        min="1"
        max="5"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      />

      <br /><br />

      <label>Review:</label>
      <br />
      <textarea
        placeholder="Write your experience..."
        value={review}
        onChange={(e) => setReview(e.target.value)}
      />

      <br /><br />

      <button onClick={submitReview}>Submit Review</button>
    </div>
  );
};

export default Review;