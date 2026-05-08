import { useEffect, useState } from "react";
import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000/api";

export default function AdminInstructors() {
  const [instructors, setInstructors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [actionLoading, setActionLoading] = useState(null);

  const token = localStorage.getItem("token");

  const fetchInstructors = () => {
    setLoading(true);
    axios
      .get(`${BASE_URL}/admin/instructors`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
  console.log("INSTRUCTORS API:", res.data); // debug

  if (Array.isArray(res.data)) {
    setInstructors(res.data);
  } else if (Array.isArray(res.data.instructors)) {
    setInstructors(res.data.instructors);
  } else if (Array.isArray(res.data.data)) {
    setInstructors(res.data.data);
  } else {
    setInstructors([]);
  }
})
      .catch(() => setInstructors([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchInstructors();
  }, []);

  const handleApprove = async (id) => {
    setActionLoading(id + "-approve");
    try {
      await axios.put(
        `${BASE_URL}/admin/instructors/${id}/approve`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchInstructors();
    } catch (e) {
      alert("Action failed");
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (id) => {
    if (!confirm("Are you sure you want to reject this instructor?")) return;
    setActionLoading(id + "-reject");
    try {
      await axios.put(
        `${BASE_URL}/admin/instructors/${id}/reject`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchInstructors();
    } catch (e) {
      alert("Action failed");
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Permanently delete this instructor?")) return;
    setActionLoading(id + "-delete");
    try {
      await axios.delete(`${BASE_URL}/admin/instructors/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchInstructors();
    } catch (e) {
      alert("Action failed");
    } finally {
      setActionLoading(null);
    }
  };

  // const filtered = instructors.filter(
  //   (i) =>
  //     i.full_name?.toLowerCase().includes(search.toLowerCase()) ||
  //     i.email?.toLowerCase().includes(search.toLowerCase())
  // );
  const filtered = Array.isArray(instructors)
  ? instructors.filter(
      (i) =>
        i.full_name?.toLowerCase().includes(search.toLowerCase()) ||
        i.email?.toLowerCase().includes(search.toLowerCase())
    )
  : [];

  const StatusBadge = ({ status }) => {
    const map = {
      approved: "bg-emerald-100 text-emerald-700",
      pending: "bg-amber-100 text-amber-700",
      rejected: "bg-red-100 text-red-700",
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
          <h2 className="text-base font-bold text-slate-800">Instructors</h2>
          <p className="text-xs text-slate-400 mt-0.5">{filtered.length} total instructors</p>
        </div>
        <div className="relative">
          <svg className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search instructors..."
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
              <th className="text-left px-6 py-3 font-semibold">Instructor</th>
              <th className="text-left px-6 py-3 font-semibold">Email</th>
              <th className="text-left px-6 py-3 font-semibold">Phone</th>
              <th className="text-left px-6 py-3 font-semibold">Status</th>
              <th className="text-right px-6 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {loading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i}>
                  {[...Array(5)].map((_, j) => (
                    <td key={j} className="px-6 py-4">
                      <div className="h-4 bg-slate-100 rounded animate-pulse" />
                    </td>
                  ))}
                </tr>
              ))
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-12 text-slate-400">
                  No instructors found
                </td>
              </tr>
            ) : (
              filtered.map((instructor) => (
                <tr key={instructor.instructor_id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center font-bold text-sm flex-shrink-0">
                        {instructor.full_name?.charAt(0)?.toUpperCase() || "?"}
                      </div>
                      <span className="font-medium text-slate-700">{instructor.full_name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-500">{instructor.email}</td>
                  <td className="px-6 py-4 text-slate-500">{instructor.phone_nb || "—"}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={instructor.status} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      {instructor.status !== "approved" && (
                        <button
                          onClick={() => handleApprove(instructor.instructor_id)}
                          disabled={actionLoading === instructor.instructor_id + "-approve"}
                          className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold rounded-lg transition-colors disabled:opacity-50"
                        >
                          {actionLoading === instructor.instructor_id + "-approve" ? "..." : "Approve"}
                        </button>
                      )}
                      {instructor.status !== "rejected" && (
                        <button
                          onClick={() => handleReject(instructor.instructor_id)}
                          disabled={actionLoading === instructor.instructor_id + "-reject"}
                          className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold rounded-lg transition-colors disabled:opacity-50"
                        >
                          {actionLoading === instructor.instructor_id + "-reject" ? "..." : "Reject"}
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(instructor.instructor_id)}
                        disabled={actionLoading === instructor.instructor_id + "-delete"}
                        className="px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white text-xs font-semibold rounded-lg transition-colors disabled:opacity-50"
                      >
                        {actionLoading === instructor.instructor_id + "-delete" ? "..." : "Delete"}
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