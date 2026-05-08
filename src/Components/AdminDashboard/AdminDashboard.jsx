// import { useEffect, useState } from "react";
// import API from "../../services/api";

// function AdminDashboard() {
//   const [stats, setStats] = useState(null);

//   useEffect(() => {
//     fetchStats();
//   }, []);

//   const fetchStats = async () => {
//     try {
//       const res = await API.get("/admin/dashboard");
//       setStats(res.data);
//     } catch (err) {
//       console.error("Error loading dashboard");
//     }
//   };

//   if (!stats) return <div>Loading...</div>;

//   return (
//     <div className="p-10">
//       <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

//       <div className="grid grid-cols-3 gap-6">
//         <div className="bg-white p-6 rounded shadow">
//           👨‍🎓 Students: {stats.total_students}
//         </div>

//         <div className="bg-white p-6 rounded shadow">
//           🧑‍🏫 Instructors: {stats.total_instructors}
//         </div>

//         <div className="bg-white p-6 rounded shadow">
//           📚 Courses: {stats.total_courses}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default AdminDashboard;

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import AdminNavbar from "./AdminNavbar";
import AdminStats from "./AdminStats";
import AdminInstructors from "./AdminInstructors";
import AdminCourses from "./AdminCourses";
import AdminStudents from "./AdminStudents";
import AdminAnalytics from "./AdminAnalytics";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const navigate = useNavigate();

  // Guard: only admin can access
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role  = localStorage.getItem("role");
    if (!token || role !== "admin") {
      navigate("/login");
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main content — offset by sidebar width */}
      <div className="flex-1 ml-64 transition-all duration-300 flex flex-col min-h-screen">
        {/* Navbar */}
        <AdminNavbar activeTab={activeTab} />
        

        {/* Page content */}
        <main className="flex-1 p-8 space-y-8">

          {/* ── OVERVIEW TAB ── */}
          {activeTab === "overview" && (
            <div className="space-y-8">
              {/* Welcome banner */}
              <div className="relative overflow-hidden bg-gradient-to-r from-[#0f1724] to-indigo-900 rounded-2xl px-8 py-7 text-white shadow-lg">
                <div className="absolute -right-10 -top-10 w-48 h-48 bg-indigo-500/20 rounded-full blur-2xl" />
                <div className="absolute right-20 bottom-0 w-32 h-32 bg-violet-500/20 rounded-full blur-2xl" />
                <div className="relative z-10">
                  <p className="text-indigo-300 text-sm font-medium mb-1">Welcome back 👋</p>
                  <h2 className="text-2xl font-bold tracking-tight mb-1">
                    {JSON.parse(localStorage.getItem("user") || "{}")?.full_name || "Admin"}
                  </h2>
                  <p className="text-white/50 text-sm">
                    Here's what's happening on your platform today.
                  </p>
                </div>
              </div>

              {/* Stats */}
              <AdminStats />

              {/* Quick actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <button
                  onClick={() => setActiveTab("instructors")}
                  className="group flex items-center gap-4 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all duration-200 text-left"
                >
                  <div className="p-3 rounded-xl bg-violet-50 text-violet-600 group-hover:bg-violet-100 transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-700 text-sm">Manage Instructors</p>
                    <p className="text-xs text-slate-400 mt-0.5">Approve, reject or remove instructors</p>
                  </div>
                  <svg className="w-4 h-4 text-slate-300 ml-auto group-hover:text-indigo-400 transition-colors" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                <button
                  onClick={() => setActiveTab("courses")}
                  className="group flex items-center gap-4 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all duration-200 text-left"
                >
                  <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100 transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0118 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-700 text-sm">Manage Courses</p>
                    <p className="text-xs text-slate-400 mt-0.5">Review and approve submitted courses</p>
                    
                  </div>
                  <svg className="w-4 h-4 text-slate-300 ml-auto group-hover:text-indigo-400 transition-colors" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* ── INSTRUCTORS TAB ── */}
          {activeTab === "instructors" && <AdminInstructors />}

          {/* ── COURSES TAB ── */}
          {activeTab === "courses" && <AdminCourses />}
          
          {activeTab === "students"  && <AdminStudents />}
          {activeTab === "analytics" && <AdminAnalytics />}

        </main>
      </div>
    </div>
  );
}