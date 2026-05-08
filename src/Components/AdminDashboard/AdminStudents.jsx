import { useEffect, useState } from "react";
import axios from "axios";
import { Users, Trash2, Search, GraduationCap, BookOpen } from "lucide-react";

export default function AdminStudents() {
  const [students, setStudents] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => { fetchStudents(); }, []);

  useEffect(() => {
    const t = search.toLowerCase();
    setFiltered(
      students.filter(
        (s) =>
          s.full_name?.toLowerCase().includes(t) ||
          s.email?.toLowerCase().includes(t)
      )
    );
  }, [search, students]);

  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/admin/students", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const list = res.data.students || res.data || [];
      setStudents(list);
      setFiltered(list);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Permanently delete this student?")) return;
    try {
      await axios.delete(`http://localhost:8000/api/admin/students/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchStudents();
    } catch {
      alert("Could not delete student.");
    }
  };

  const getInitials = (name) =>
    name?.split(" ").map((n) => n[0]).join("").substring(0, 2).toUpperCase() || "?";

  if (loading) return (
    <div className="flex items-center justify-center py-20 text-[#130364]">
      Loading students...
    </div>
  );

  return (
    <div className="p-8">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Users className="w-6 h-6 text-[#130364]" />
          <h2 className="text-2xl font-bold text-[#130364]">
            Students ({students.length})
          </h2>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#130364] w-64"
          />
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "Total Students", value: students.length, icon: <Users className="w-5 h-5" />, color: "#130364" },
          { label: "Total Enrollments", value: students.reduce((a, s) => a + (s.enrollments_count || 0), 0), icon: <GraduationCap className="w-5 h-5" />, color: "#059669" },
          { label: "Avg Courses/Student", value: students.length ? (students.reduce((a, s) => a + (s.enrollments_count || 0), 0) / students.length).toFixed(1) : 0, icon: <BookOpen className="w-5 h-5" />, color: "#7c3aed" },
        ].map(({ label, value, icon, color }, i) => (
          <div key={i} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ backgroundColor: color + "18", color }}>
              {icon}
            </div>
            <div>
              <p className="text-2xl font-bold text-[#130364]">{value}</p>
              <p className="text-xs text-gray-500">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-[#130364] text-white">
              <th className="text-left px-5 py-3 text-sm font-semibold">Student</th>
              <th className="text-left px-5 py-3 text-sm font-semibold">Email</th>
              <th className="text-center px-5 py-3 text-sm font-semibold">Enrollments</th>
              <th className="text-left px-5 py-3 text-sm font-semibold">Joined</th>
              <th className="text-center px-5 py-3 text-sm font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-12 text-gray-400">
                  No students found.
                </td>
              </tr>
            ) : (
              filtered.map((student, i) => (
                <tr
                  key={student.student_id}
                  className={`border-t border-gray-50 hover:bg-[#EEF2FF] transition ${i % 2 === 0 ? "bg-white" : "bg-[#F8F9FC]"}`}
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-[#130364] text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                        {getInitials(student.full_name)}
                      </div>
                      <span className="font-medium text-gray-800 text-sm">
                        {student.full_name}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-sm text-gray-500">{student.email}</td>
                  <td className="px-5 py-3 text-center">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#EEF2FF] text-[#130364] rounded-full text-xs font-semibold">
                      <BookOpen className="w-3 h-3" />
                      {student.enrollments_count || 0}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-sm text-gray-400">
                    {new Date(student.created_at).toLocaleDateString("en-GB", {
                      day: "numeric", month: "short", year: "numeric"
                    })}
                  </td>
                  <td className="px-5 py-3 text-center">
                    <button
                      onClick={() => handleDelete(student.student_id)}
                      className="w-8 h-8 bg-red-50 text-red-500 rounded-lg flex items-center justify-center hover:bg-red-100 transition mx-auto"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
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