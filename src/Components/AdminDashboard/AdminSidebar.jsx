// import { useState } from "react";
// import { useNavigate, useLocation } from "react-router-dom";

// const navItems = [
//   {
//     id: "overview",
//     label: "Overview",
//     icon: (
//       <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
//         <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7m-9 2v8m4-8v8m5 0H4a1 1 0 01-1-1v-3" />
//       </svg>
//     ),
//   },
//   {
//     id: "instructors",
//     label: "Instructors",
//     icon: (
//       <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
//         <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-5.197-3.787M9 20H4v-2a4 4 0 015.197-3.787M15 11a4 4 0 11-8 0 4 4 0 018 0zm6 2a3 3 0 11-6 0 3 3 0 016 0z" />
//       </svg>
//     ),
//   },
//   {
//     id: "courses",
//     label: "Courses",
//     icon: (
//       <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
//         <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
//       </svg>
//     ),
//   },
// ];

// export default function AdminSidebar({ activeTab, setActiveTab }) {
//   const [collapsed, setCollapsed] = useState(false);
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("role");
//     localStorage.removeItem("user");
//     navigate("/login");
//   };

//   return (
//     <aside
//       className={`flex flex-col h-screen bg-[#0f1724] text-white transition-all duration-300 ${
//         collapsed ? "w-20" : "w-64"
//       } shadow-2xl z-20 fixed left-0 top-0`}
//     >
//       {/* Logo */}
//       <div className="flex items-center justify-between px-5 py-5 border-b border-white/10">
//         {!collapsed && (
//           <div className="flex items-center gap-2">
//             <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center text-white font-bold text-sm">
//               SB
//             </div>
//             <span className="font-bold text-lg tracking-tight text-white">
//               Skill<span className="text-indigo-400">Bridge</span>
//             </span>
//           </div>
//         )}
//         <button
//           onClick={() => setCollapsed(!collapsed)}
//           className="p-1.5 rounded-lg hover:bg-white/10 transition-colors ml-auto"
//         >
//           <svg className="w-5 h-5 text-white/60" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
//             {collapsed ? (
//               <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
//             ) : (
//               <path strokeLinecap="round" strokeLinejoin="round" d="M11 19l-7-7 7-7M19 19l-7-7 7-7" />
//             )}
//           </svg>
//         </button>
//       </div>

//       {/* Admin Badge */}
//       {!collapsed && (
//         <div className="mx-4 mt-4 mb-2 px-3 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
//           <p className="text-xs text-indigo-300 font-semibold uppercase tracking-widest">Admin Panel</p>
//         </div>
//       )}

//       {/* Nav Items */}
//       <nav className="flex-1 px-3 py-2 space-y-1">
//         {navItems.map((item) => {
//           const isActive = activeTab === item.id;
//           return (
//             <button
//               key={item.id}
//               onClick={() => setActiveTab(item.id)}
//               className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
//                 isActive
//                   ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
//                   : "text-white/50 hover:bg-white/8 hover:text-white"
//               }`}
//             >
//               <span className={isActive ? "text-white" : "text-white/40 group-hover:text-white/80"}>
//                 {item.icon}
//               </span>
//               {!collapsed && <span>{item.label}</span>}
//               {!collapsed && isActive && (
//                 <span className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-300" />
//               )}
//             </button>
//           );
//         })}
//       </nav>

//       {/* Logout */}
//       <div className="px-3 pb-5 border-t border-white/10 pt-3">
//         <button
//           onClick={handleLogout}
//           className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all duration-200"
//         >
//           <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h5a2 2 0 012 2v1" />
//           </svg>
//           {!collapsed && <span>Logout</span>}
//         </button>
//       </div>
//     </aside>
//   );
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  LogOut,
  ChevronLeft,
  ChevronRight,
  BarChart2,
} from "lucide-react";

const navItems = [
  {
    id: "overview",
    label: "Overview",
    icon: <LayoutDashboard className="w-5 h-5" />,
  },
  {
    id: "instructors",
    label: "Instructors",
    icon: <Users className="w-5 h-5" />,
  },
  {
    id: "courses",
    label: "Courses",
    icon: <BookOpen className="w-5 h-5" />,
  },
  { id: "students",  
    label: "Students",  
    icon: <Users className="w-5 h-5" /> },
{ id: "analytics", label: "Analytics", icon: <BarChart2 className="w-5 h-5" /> },
];

export default function AdminSidebar({ activeTab, setActiveTab }) {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside
      className={`flex flex-col h-screen bg-[#C7D9DD] text-[#130364] transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      } shadow-sm z-20 fixed left-0 top-0`}
    >
      {/* Logo */}
      <div className="flex items-center justify-between px-5 py-5 border-b border-[#130364]/10">
        {!collapsed && (
          // <div className="flex items-center gap-2">
          //   <div className="w-8 h-8 rounded-lg bg-[#130364] flex items-center justify-center text-white font-bold text-sm">
          //     SB
          //   </div>
          //   <span className="font-bold text-lg tracking-tight text-[#130364]">
          //     Skill<span className="text-[#5B5FEF]">Bridge</span>
          //   </span>
          // </div>
          <div className="flex items-center gap-2">
  <img src="/logo.png" alt="SkillBridge" className="h-8 w-auto object-contain" />
  <span className="font-bold text-lg tracking-tight text-[#5B5FEF]">
    SkillBridge
  </span>
</div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg hover:bg-[#130364]/10 transition-colors ml-auto"
        >
          {collapsed ? (
            <ChevronRight className="w-5 h-5 text-[#130364]/60" />
          ) : (
            <ChevronLeft className="w-5 h-5 text-[#130364]/60" />
          )}
        </button>
      </div>

      {/* Admin Badge */}
      {!collapsed && (
        <div className="mx-4 mt-4 mb-2 px-3 py-2 rounded-xl bg-[#130364]/10 border border-[#130364]/20">
          <p className="text-xs text-[#130364] font-semibold uppercase tracking-widest">
            Admin Panel
          </p>
        </div>
      )}

      {/* Nav Items */}
      <nav className="flex-1 px-3 py-2 space-y-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? "bg-[#130364] text-white shadow-md"
                  : "text-[#130364]/70 hover:bg-[#130364]/10 hover:text-[#130364]"
              }`}
            >
              <span className={isActive ? "text-white" : "text-[#130364]/60 group-hover:text-[#130364]"}>
                {item.icon}
              </span>
              {!collapsed && <span>{item.label}</span>}
              {!collapsed && isActive && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white/60" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 pb-5 border-t border-[#130364]/10 pt-3">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-all duration-200"
        >
          <LogOut className="w-5 h-5" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}