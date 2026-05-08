import { useEffect, useState } from "react";
import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000/api";

export default function AdminCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [actionLoading, setActionLoading] = useState(null);

  const token = localStorage.getItem("token");

  // const fetchCourses = () => {
  //   setLoading(true);
  //   axios
  //     .get(`${BASE_URL}/admin/courses`, {
  //       headers: { Authorization: `Bearer ${token}` },
  //     })
  //     .then((res) => setCourses(res.data?.data || res.data || []))
  //     .catch(() => setCourses([]))
  //     .finally(() => setLoading(false));
  // };
  const fetchCourses = () => {
  setLoading(true);

  axios
    .get(`${BASE_URL}/admin/courses`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => {
      console.log("API RESPONSE:", res.data); // 👈 IMPORTANT DEBUG

      // ✅ FIX ALL POSSIBLE STRUCTURES
      if (Array.isArray(res.data)) {
        setCourses(res.data);
      } else if (Array.isArray(res.data.courses)) {
        setCourses(res.data.courses);
      } else if (Array.isArray(res.data.data)) {
        setCourses(res.data.data);
      } else {
        setCourses([]);
      }
    })
    .catch(() => setCourses([]))
    .finally(() => setLoading(false));
};

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleApprove = async (id) => {
    setActionLoading(id + "-approve");
    try {
      await axios.put(
        `${BASE_URL}/admin/courses/${id}/approve`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchCourses();
    } catch {
      alert("Action failed");
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (id) => {
    if (!confirm("Reject this course?")) return;
    setActionLoading(id + "-reject");
    try {
      await axios.put(
        `${BASE_URL}/admin/courses/${id}/reject`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchCourses();
    } catch {
      alert("Action failed");
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Permanently delete this course?")) return;
    setActionLoading(id + "-delete");
    try {
      await axios.delete(`${BASE_URL}/admin/courses/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchCourses();
    } catch {
      alert("Action failed");
    } finally {
      setActionLoading(null);
    }
  };

  const filtered = courses.filter(
    (c) =>
      c.title?.toLowerCase().includes(search.toLowerCase()) ||
      c.instructor?.full_name?.toLowerCase().includes(search.toLowerCase())
  );

  const StatusBadge = ({ status }) => {
    const map = {
      approved: "bg-emerald-100 text-emerald-700",
      pending: "bg-amber-100 text-amber-700",
      rejected: "bg-red-100 text-red-700",
      draft: "bg-slate-100 text-slate-600",
    };
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${map[status] || "bg-slate-100 text-slate-600"}`}>
        {status || "pending"}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-6 border-b border-slate-100">
        <div>
          <h2 className="text-base font-bold text-slate-800">Courses</h2>
          <p className="text-xs text-slate-400 mt-0.5">{filtered.length} total courses</p>
        </div>
        <div className="relative">
          <svg className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 w-60"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 text-xs text-slate-500 uppercase tracking-wider">
              <th className="text-left px-6 py-3 font-semibold">Course</th>
              <th className="text-left px-6 py-3 font-semibold">Instructor</th>
              <th className="text-left px-6 py-3 font-semibold">Category</th>
              <th className="text-left px-6 py-3 font-semibold">Price</th>
              <th className="text-left px-6 py-3 font-semibold">Status</th>
              <th className="text-right px-6 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {loading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i}>
                  {[...Array(6)].map((_, j) => (
                    <td key={j} className="px-6 py-4">
                      <div className="h-4 bg-slate-100 rounded animate-pulse" />
                    </td>
                  ))}
                </tr>
              ))
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-12 text-slate-400">
                  No courses found
                </td>
              </tr>
            ) : (
              filtered.map((course) => (
                <tr key={course.course_id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {course.thumbnail ? (
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          className="w-10 h-10 rounded-xl object-cover flex-shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                          </svg>
                        </div>
                      )}
                      <span className="font-medium text-slate-700 max-w-[200px] truncate">
                        {course.course_title}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    {course.instructor?.full_name || "—"}
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    {course.category?.category_name || "—"}
                  </td>
                  <td className="px-6 py-4 text-slate-700 font-medium">
                    {course.price ? `$${course.price}` : "Free"}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={course.status} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      {course.status !== "approved" && (
                        <button
                          onClick={() => handleApprove(course.course_id)}
                          disabled={actionLoading === course.course_id + "-approve"}
                          className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold rounded-lg transition-colors disabled:opacity-50"
                        >
                          {actionLoading === course.course_id + "-approve" ? "..." : "Approve"}
                        </button>
                      )}
                      {course.status !== "rejected" && (
                        <button
                          onClick={() => handleReject(course.course_id)}
                          disabled={actionLoading === course.course_id + "-reject"}
                          className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold rounded-lg transition-colors disabled:opacity-50"
                        >
                          {actionLoading === course.course_id + "-reject" ? "..." : "Reject"}
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(course.course_id)}
                        disabled={actionLoading === course.course_id + "-delete"}
                        className="px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white text-xs font-semibold rounded-lg transition-colors disabled:opacity-50"
                      >
                        {actionLoading === course.course_id + "-delete" ? "..." : "Delete"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}