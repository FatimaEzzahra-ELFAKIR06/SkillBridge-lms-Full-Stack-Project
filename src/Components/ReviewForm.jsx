import { useState } from "react";
import axios from "axios";
import { Star } from "lucide-react";

export default function ReviewForm({ courseId, onReviewAdded }) {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const token = localStorage.getItem("token");

  const handleSubmit = async () => {
    if (rating === 0) return alert("Please select a rating.");
    setLoading(true);
    try {
      await axios.post(
        `http://localhost:8000/api/courses/${courseId}/reviews`,
        { rating, comment },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSubmitted(true);
      if (onReviewAdded) onReviewAdded();
    } catch (err) {
      alert(err.response?.data?.message || "Could not submit review.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-5 text-center">
        <p className="text-green-700 font-semibold text-lg">✅ Thank you for your review!</p>
        <p className="text-green-600 text-sm mt-1">Your feedback helps other students.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold text-[#130364] mb-4">Rate This Course</h3>

      {/* Star Rating */}
      <div className="flex gap-2 mb-4">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onMouseEnter={() => setHovered(star)}
            onMouseLeave={() => setHovered(0)}
            onClick={() => setRating(star)}
            className="focus:outline-none"
          >
            <Star
              className="w-8 h-8 transition-colors"
              fill={(hovered || rating) >= star ? "#C8A84B" : "none"}
              stroke={(hovered || rating) >= star ? "#C8A84B" : "#d1d5db"}
            />
          </button>
        ))}
        {rating > 0 && (
          <span className="text-sm text-gray-500 self-center ml-2">
            {["", "Poor", "Fair", "Good", "Very Good", "Excellent"][rating]}
          </span>
        )}
      </div>

      {/* Comment */}
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Share your experience with this course..."
        rows={4}
        className="w-full border border-gray-200 rounded-lg p-3 text-sm text-gray-700 focus:outline-none focus:border-[#130364] resize-none"
      />

      <button
        onClick={handleSubmit}
        disabled={loading || rating === 0}
        className="mt-3 w-full bg-[#130364] text-white py-3 rounded-xl font-semibold disabled:opacity-50 hover:opacity-90 transition"
      >
        {loading ? "Submitting..." : "Submit Review"}
      </button>
    </div>
  );
}