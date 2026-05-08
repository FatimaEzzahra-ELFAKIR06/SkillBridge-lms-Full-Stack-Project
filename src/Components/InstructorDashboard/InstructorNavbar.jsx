// import { useState } from "react";
// import { useTranslation } from "react-i18next";
// import { getInitials } from "../../utils/user";

// const InstructorNavbar = ({ searchTerm, setSearchTerm, theme, setTheme }) => {
//   const [notifOpen, setNotifOpen] = useState(false);
//   const [profileOpen, setProfileOpen] = useState(false);
//   const [langOpen, setLangOpen] = useState(false);

//   const { t, i18n } = useTranslation();


//   const user = JSON.parse(localStorage.getItem("user"));
//   const fullName = user?.full_name || "Instructor";
//   const email = user?.email || "";

//   const changeLanguage = (lng) => {
//     i18n.changeLanguage(lng);
//     localStorage.setItem("lang", lng);
//     document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";
//   };

//   return (
//     <header className="w-full bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
//       <div className="max-w-7xl mx-auto h-16 px-6 flex items-center justify-between">

//         {/* LEFT — LOGO + TITLE */}
//         <div className="flex items-center gap-4">
//           <img
//             src="/logo.png"
//             alt="SkillBridge"
//             className="h-9 w-auto object-contain"
//           />
//           <span className="text-lg font-semibold text-[#130364]">
//             Instructor Dashboard
//           </span>
//         </div>

//         {/* CENTER — SEARCH */}
//         <div className="hidden lg:flex flex-1 justify-center px-8">
//           <input
//             type="text"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             placeholder="Search courses, students, lessons..."
//             className="w-full max-w-md px-5 py-2.5 rounded-full border
//                        border-gray-300 dark:border-gray-600
//                        bg-white dark:bg-gray-700
//                        text-gray-900 dark:text-gray-100"
//           />
//         </div>

//         {/* RIGHT — ACTIONS */}
//         <div className="flex items-center gap-6 text-sm font-medium text-gray-700 dark:text-gray-200">

//           {/* THEME */}
//           <button
//             onClick={() => {
//               const newTheme = theme === "light" ? "dark" : "light";
//               setTheme(newTheme);
//               localStorage.setItem("theme", newTheme);
//             }}
//             className="text-xl"
//           >
//             {theme === "light" ? "🌙" : "☀️"}
//           </button>

//           {/* ➕ NEW COURSE */}
//           <button
//             onClick={() => window.location.href = "/instructor/courses/new"}
//             className="bg-[#130364] text-white px-4 py-2 rounded-lg hover:opacity-90"
//           >
//             + New Course
//           </button>

//           {/* 🔔 NOTIFICATIONS */}
//           <div className="relative">
//             <button
//               onClick={() => setNotifOpen(!notifOpen)}
//               className="text-xl"
//             >
//               🔔
//             </button>

//             {notifOpen && (
//               <div className="absolute right-0 mt-3 w-72 bg-white dark:bg-gray-800 border rounded-lg p-4 z-50">
//                 <div className="flex justify-between mb-3">
//                   <span className="font-semibold">
//                     {t("navbar.notifications")}
//                   </span>
//                   <button className="text-sm text-purple-600">
//                     {t("common.settings")}
//                   </button>
//                 </div>
//                 <p className="text-sm text-gray-500 dark:text-gray-300">
//                   {t("navbar.noNotifications")}
//                 </p>
//               </div>
//             )}
//           </div>

//           {/* 👤 PROFILE */}
//           <div className="relative">
//             <button
//               onClick={() => setProfileOpen(!profileOpen)}
//               className="w-9 h-9 bg-black text-white rounded-full flex items-center justify-center font-semibold"
//             >
//               {getInitials(fullName)}
//             </button>

//             {profileOpen && (
//               <div className="absolute right-0 mt-3 w-64 bg-white dark:bg-gray-800 border rounded-lg p-4 z-50">
//                 <p className="font-semibold">{fullName}</p>
//                 <p className="text-sm text-gray-500">{email}</p>
//                 <hr className="my-3" />
//                 <button className="block w-full text-left py-2">
//                   My Courses
//                 </button>
//                 <button className="block w-full text-left py-2">
//                   Instructor Settings
//                 </button>
//                 <button className="block w-full text-left py-2 text-red-500">
//                   Logout
//                 </button>
//               </div>
//             )}
//           </div>

//           {/* 🌍 LANGUAGE */}
//           <div className="relative">
//             <button
//               onClick={() => setLangOpen(!langOpen)}
//               className="border px-3 py-1 rounded-full"
//             >
//               🌐 {i18n.language.toUpperCase()}
//             </button>

//             {langOpen && (
//               <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 border rounded-lg z-50">
//                 <button onClick={() => changeLanguage("en")} className="block w-full px-4 py-2">English</button>
//                 <button onClick={() => changeLanguage("fr")} className="block w-full px-4 py-2">Français</button>
//                 <button onClick={() => changeLanguage("ar")} className="block w-full px-4 py-2">العربية</button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default InstructorNavbar;

// import { useState } from "react";
// import { useTranslation } from "react-i18next";
// import { getInitials } from "../../utils/user";

// const InstructorNavbar = ({
//   searchTerm,
//   setSearchTerm,
//   theme,
//   setTheme,
//   collapsed,
//   setCollapsed,
// }) => {
//   const [notifOpen, setNotifOpen] = useState(false);
//   const [profileOpen, setProfileOpen] = useState(false);
//   const [langOpen, setLangOpen] = useState(false);

//   const { t, i18n } = useTranslation();

//   const user = JSON.parse(localStorage.getItem("user"));
//   const fullName = user?.full_name || "Instructor";
//   const email = user?.email || "";

//   const changeLanguage = (lng) => {
//     i18n.changeLanguage(lng);
//     localStorage.setItem("lang", lng);
//     document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";
//   };

//   return (
//     <header
//       className={`w-full bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 transition-all duration-300 ${
//         collapsed ? "pl-[80px]" : "pl-[240px]"
//       }`}
//     >
//       <div className="max-w-7xl mx-auto h-16 px-6 flex items-center justify-between">

//         {/* LEFT — HAMBURGER + LOGO + TITLE */}
//         <div className="flex items-center gap-4">

//           {/* ☰ HAMBURGER */}
//           <button
//             onClick={() => setCollapsed(!collapsed)}
//             className="text-2xl mr-2"
//           >
//             ☰
//           </button>

//           <img
//             src="/logo.png"
//             alt="SkillBridge"
//             className="h-9 w-auto object-contain"
//           />

//           <span className="text-lg font-semibold text-[#130364]">
//             Instructor Dashboard
//           </span>
//         </div>

//         {/* CENTER — SEARCH */}
//         <div className="hidden lg:flex flex-1 justify-center px-8">
//           <input
//             type="text"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             placeholder="Search courses, students, lessons..."
//             className="w-full max-w-md px-5 py-2.5 rounded-full border
//                        border-gray-300 dark:border-gray-600
//                        bg-white dark:bg-gray-700
//                        text-gray-900 dark:text-gray-100"
//           />
//         </div>

//         {/* RIGHT — ACTIONS */}
//         <div className="flex items-center gap-6 text-sm font-medium text-gray-700 dark:text-gray-200">

//           {/* THEME */}
//           <button
//             onClick={() => {
//               const newTheme = theme === "light" ? "dark" : "light";
//               setTheme(newTheme);
//               localStorage.setItem("theme", newTheme);
//             }}
//             className="text-xl"
//           >
//             {theme === "light" ? "🌙" : "☀️"}
//           </button>

//           {/* NEW COURSE */}
//           <button
//             onClick={() => window.location.href = "/instructor/courses/new"}
//             className="bg-[#130364] text-white px-4 py-2 rounded-lg hover:opacity-90"
//           >
//             + New Course
//           </button>

//           {/* NOTIFICATIONS */}
//           <div className="relative">
//             <button
//               onClick={() => setNotifOpen(!notifOpen)}
//               className="text-xl"
//             >
//               🔔
//             </button>

//             {notifOpen && (
//               <div className="absolute right-0 mt-3 w-72 bg-white dark:bg-gray-800 border rounded-lg p-4 z-50 shadow-lg">
//                 <div className="flex justify-between mb-3">
//                   <span className="font-semibold">
//                     {t("navbar.notifications")}
//                   </span>
//                   <button className="text-sm text-purple-600">
//                     {t("common.settings")}
//                   </button>
//                 </div>
//                 <p className="text-sm text-gray-500 dark:text-gray-300">
//                   {t("navbar.noNotifications")}
//                 </p>
//               </div>
//             )}
//           </div>

//           {/* PROFILE */}
//           <div className="relative">
//             <button
//               onClick={() => setProfileOpen(!profileOpen)}
//               className="w-9 h-9 bg-black text-white rounded-full flex items-center justify-center font-semibold"
//             >
//               {getInitials(fullName)}
//             </button>
//           </div>

//           {/* LANGUAGE */}
//           <div className="relative">
//             <button
//               onClick={() => setLangOpen(!langOpen)}
//               className="border px-3 py-1 rounded-full"
//             >
//               🌐 {i18n.language.toUpperCase()}
//             </button>

//             {langOpen && (
//               <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 border rounded-lg z-50 shadow-lg">
//                 <button onClick={() => changeLanguage("en")} className="block w-full px-4 py-2 hover:bg-gray-100">English</button>
//                 <button onClick={() => changeLanguage("fr")} className="block w-full px-4 py-2 hover:bg-gray-100">Français</button>
//                 <button onClick={() => changeLanguage("ar")} className="block w-full px-4 py-2 hover:bg-gray-100">العربية</button>
//               </div>
//             )}
//           </div>

//         </div>
//       </div>
//     </header>
//   );
// };

// export default InstructorNavbar;

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getInitials } from "../../utils/user";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const InstructorNavbar = ({
  searchTerm,
  setSearchTerm,
  theme,
  setTheme,
  collapsed,
  setCollapsed,
}) => {

  const [profileOpen, setProfileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [notifOpen, setNotifOpen] = useState(false);
  
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const fullName = user?.full_name || "Instructor";

  useEffect(() => {
  const fetchNotifications = async () => {
    try {
      const instructorId = localStorage.getItem("instructor_id");
      const token = localStorage.getItem("auth_token");

      const res = await axios.get(
        `http://localhost:8000/api/instructor/${instructorId}/discussion-notifications`,
        {
          headers: { Authorization: `Bearer ${token}` }
        });

      setNotifications(res.data || []);} catch (error) {
      console.error("Failed to load notifications");}};

  fetchNotifications();}, []);

  const markAsRead = (id) => {
  const read = JSON.parse(localStorage.getItem("readNotifications") || "[]");

  if (!read.includes(id)) {
    read.push(id);
    localStorage.setItem("readNotifications", JSON.stringify(read));
  }};
  const readNotifications = JSON.parse(localStorage.getItem("readNotifications") || "[]");
  const changeLanguage = (lng) => {
  i18n.changeLanguage(lng);
  localStorage.setItem("lang", lng);
  document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";};
  return (
    <header
      className={`fixed top-0 right-0 h-16 bg-white dark:bg-gray-800 

      border-b border-gray-200 dark:border-gray-700 
      transition-all duration-300
      ${collapsed ? "left-[80px]" : "left-[240px]"}`}
    >
      <div className="h-full px-6 flex items-center justify-between">

        {/* LEFT SECTION */}
        <div className="flex items-center gap-4">

          {/* HAMBURGER VERY CLOSE TO SIDEBAR */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="text-2xl"
          >
            ☰
          </button>

          <img
            src="/logo.png"
            alt="SkillBridge"
            className="h-8"
          />

          <span className="text-lg font-semibold text-[#130364] whitespace-nowrap">
            {t("instructor.dashboard.title")} </span>
          </div>

        {/* CENTER SEARCH */}
        <div className="flex-1 flex justify-center px-4">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t("instructor.navbar.search")}
            className="w-full max-w-[450px] px-5 py-2 rounded-full border
                       border-gray-300 dark:border-gray-600
                       bg-white dark:bg-gray-700
                       text-gray-900 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-[#130364]"
          />
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-5 shrink-0">

          <button
            onClick={() => {
  const newTheme = theme === "light" ? "dark" : "light";

  setTheme(newTheme);
  localStorage.setItem("theme", newTheme);

  if (newTheme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
}}
            className="text-xl"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          {/* <button
            onClick={() => navigate("/instructor/course/add")}
            className="bg-[#130364] text-white px-5 py-2 rounded-lg hover:opacity-90 shrink-0 whitespace-nowrap">
            {t("instructor.navbar.newCourse")}
          </button> */}

          <div className="relative">
  <button
    onClick={() => setNotifOpen(!notifOpen)}
    className="text-xl relative"
  >
    🔔

    {notifications.filter(n => !readNotifications.includes(n.discussion_id)).length > 0 && (
      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
        {notifications.filter(n => !readNotifications.includes(n.discussion_id)).length}
      </span>
    )}
  </button>

  {notifOpen && (
    <div className="absolute right-0 mt-3 w-96 bg-white shadow-lg rounded-lg p-4 z-50 max-h-[400px] overflow-y-auto">
      {notifications.length === 0 ? (
        <p className="text-sm text-gray-500">No notifications</p>
      ) : (
        notifications.map((notif) => {
          const isRead = readNotifications.includes(notif.discussion_id);

          return (
            <div
              key={notif.discussion_id}
              className={`p-3 mb-2 rounded-lg cursor-pointer ${isRead ? "bg-white" : "bg-gray-100"}`}
              onClick={() => {
                markAsRead(notif.discussion_id);

                if (notif.section_id) {
                  navigate(`/instructor/section/${notif.section_id}/discussion`);
                } else {
                  navigate(`/instructor/course/${notif.course_id}/discussion`);
                }
              }}
            >
              <p className="text-sm font-semibold">
                {notif.student?.full_name || "Student"}
              </p>

              <p className="text-sm">
                commented in{" "}
                <span className="font-medium">
                  {notif.section
                    ? `Section: ${notif.section.section_title}`
                    : `Course: ${notif.course?.course_title}`}
                </span>
              </p>

              <p className="text-xs text-gray-500 mt-1 truncate">
                {notif.content}
              </p>

              <p className="text-xs text-gray-400 mt-1">
                {new Date(notif.created_at).toLocaleString()}
              </p>
            </div>
          );
        })
      )}
    </div>
  )}
</div>

          <div className="relative">
  <button
    onClick={() => setProfileOpen(!profileOpen)}
    className="w-9 h-9 min-w-[36px] min-h-[36px] bg-black text-white rounded-full flex items-center justify-center font-semibold"
  >
    {getInitials(fullName)}
  </button>

  {profileOpen && (
    <div className="absolute right-0 mt-3 w-72 bg-white shadow-lg rounded-xl p-4 z-50">
      
      {/* USER INFO */}
      <div className="mb-3">
        <p className="font-semibold text-sm">{user?.full_name}</p>
        <p className="text-xs text-gray-500">{user?.email}</p>
      </div>

      <hr className="mb-3" />

      {/* MENU ITEMS */}
      <button
        onClick={() => navigate("/instructor/courses")}
        className="block w-full text-left py-2 hover:bg-gray-100 rounded-md px-2"
      >
        📚 {t("instructor.navbar.myCourses")}
      </button>

      <button
        onClick={() => navigate("/instructor/settings")}
        className="block w-full text-left py-2 hover:bg-gray-100 rounded-md px-2"
      >
        ⚙ {t("instructor.navbar.accountSettings")}
      </button>

      <button
        onClick={() => navigate("/instructor/notifications")}
        className="block w-full text-left py-2 hover:bg-gray-100 rounded-md px-2"
      >
        🔔 {t("instructor.navbar.notifications")}
      </button>

      <button
        onClick={() => navigate("/instructor/messages")}
        className="block w-full text-left py-2 hover:bg-gray-100 rounded-md px-2">
        💬 {t("instructor.navbar.messages")}
      </button>

      <button
        onClick={() => setLangOpen(!langOpen)}
        className="block w-full text-left py-2 hover:bg-gray-100 rounded-md px-2"
      >
        🌐 Language
      </button>

      <button
        onClick={() => {
          localStorage.removeItem("auth_token");
          localStorage.removeItem("instructor_id");
          navigate("/login");
        }}
        className="block w-full text-left py-2 text-red-500 hover:bg-gray-100 rounded-md px-2"
      >
        🚪 {t("instructor.navbar.logout")}
      </button>

    </div>
  )}
</div>

          <div className="relative">
  <button
    onClick={() => setLangOpen(!langOpen)}
    className="border px-3 py-1 rounded-full text-sm flex items-center gap-1"
  >
    🌐 {i18n.language.toUpperCase()}
  </button>

  {langOpen && (
    <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-lg z-50">
      <button onClick={() => changeLanguage("en")} className="block w-full px-4 py-2 hover:bg-gray-100">English</button>
      <button onClick={() => changeLanguage("fr")} className="block w-full px-4 py-2 hover:bg-gray-100">Français</button>
      <button onClick={() => changeLanguage("ar")} className="block w-full px-4 py-2 hover:bg-gray-100">العربية</button>
      <button onClick={() => changeLanguage("es")} className="block w-full px-4 py-2 hover:bg-gray-100">Español</button>
      <button onClick={() => changeLanguage("it")} className="block w-full px-4 py-2 hover:bg-gray-100">Italiano</button>
      <button onClick={() => changeLanguage("ru")} className="block w-full px-4 py-2 hover:bg-gray-100">Русский</button>
    </div>
  )}
</div>

        </div>
      </div>
    </header>
  );
};

export default InstructorNavbar;
