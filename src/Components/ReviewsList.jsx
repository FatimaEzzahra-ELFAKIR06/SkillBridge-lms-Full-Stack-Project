import { useEffect, useState } from "react";
import axios from "axios";
import { Star } from "lucide-react";

function StarDisplay({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className="w-4 h-4"
          fill={rating >= s ? "#C8A84B" : "none"}
          stroke={rating >= s ? "#C8A84B" : "#d1d5db"}
        />
      ))}
    </div>
  );
}

export default function ReviewsList({ courseId }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchReviews(); }, [courseId]);

  const fetchReviews = async () => {
    try {
      const res = await axios.get(`http://localhost:8000/api/courses/${courseId}/reviews`);
      setReviews(res.data.reviews || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-gray-400 text-sm">Loading reviews...</div>;

  if (reviews.length === 0) {
    return (
      <div className="text-center py-8 text-gray-400">
        <p>No reviews yet. Be the first!</p>
      </div>
    );
  }

  const avgRating = (reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <div>
      {/* Summary */}
      <div className="flex items-center gap-4 mb-6 p-4 bg-[#EEF2FF] rounded-xl">
        <div className="text-center">
          <p className="text-4xl font-bold text-[#130364]">{avgRating}</p>
          <StarDisplay rating={Math.round(avgRating)} />
          <p className="text-xs text-gray-500 mt-1">{reviews.length} review{reviews.length !== 1 ? "s" : ""}</p>
        </div>
        {/* Rating bars */}
        <div className="flex-1">
          {[5, 4, 3, 2, 1].map((s) => {
            const count = reviews.filter(r => r.rating === s).length;
            const pct = reviews.length ? (count / reviews.length) * 100 : 0;
            return (
              <div key={s} className="flex items-center gap-2 mb-1">
                <span className="text-xs text-gray-500 w-3">{s}</span>
                <Star className="w-3 h-3" fill="#C8A84B" stroke="#C8A84B" />
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-[#C8A84B] rounded-full" style={{ width: `${pct}%` }} />
                </div>
                <span className="text-xs text-gray-400 w-4">{count}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Review cards */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.review_id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#130364] flex items-center justify-center text-white font-bold text-sm">
                  {review.student?.full_name?.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase() || "?"}
                </div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">{review.student?.full_name || "Student"}</p>
                  <p className="text-xs text-gray-400">
                    {new Date(review.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                  </p>
                </div>
              </div>
              <StarDisplay rating={review.rating} />
            </div>
            {review.comment && (
              <p className="text-gray-600 text-sm leading-relaxed">{review.comment}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}