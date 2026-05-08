import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getInitials } from "../../utils/user";
import axios from "axios";
const Navbar = ({ searchTerm, setSearchTerm, theme, setTheme }) => {
  const [readMessages, setReadMessages] = useState(
  JSON.parse(localStorage.getItem("readMessages") || "[]")
);
  // const [menuOpen, setMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [teachOpen, setTeachOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [messages, setMessages] = useState([]);
const [msgOpen, setMsgOpen] = useState(false);

  const { t, i18n } = useTranslation();

  
  const user = JSON.parse(localStorage.getItem("user"));
  const fullName = user?.full_name || "Student";
  const email = user?.email || "";

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem("lang", lng);
    document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";
  };

  //
  useEffect(() => {
  const fetchMessages = async () => {
    try {
      const studentId = localStorage.getItem("student_id");
      const token = localStorage.getItem("auth_token");

      const res = await axios.get(
        `http://localhost:8000/api/student/${studentId}/discussion-notifications`,{
          headers: { Authorization: `Bearer ${token}` }});

      setMessages(res.data || []);} catch (err) {
      console.error("Failed to load messages");}};
fetchMessages();}, []);
///
useEffect(() => {
  const fetchNotifications = async () => {
    try {
      const studentId = localStorage.getItem("student_id");
      const token = localStorage.getItem("auth_token");

      const res = await axios.get(
        `http://localhost:8000/api/student/${studentId}/notifications`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setNotifications(res.data || []);
    } catch (err) {
      console.error("Failed to load notifications");
    }
  };

  fetchNotifications();
}, []);

  return (
    <header className="w-full bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto h-16 px-6 flex items-center justify-between">

        {/* LOGO */}
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="SkillBridge" className="h-10 w-auto object-contain" />
          <span
  onClick={() => window.location.href = "/student/dashboard"}
  className="text-xl font-bold text-purple-600 hidden sm:block cursor-pointer hover:opacity-80 transition"
>
  SkillBridge
</span>
        </div>

        {/* SEARCH */}
        <div className="hidden lg:flex flex-1 justify-center px-8">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t("navbar.search")}
            className="w-full max-w-md px-5 py-2.5 rounded-full border
                       border-gray-300 dark:border-gray-600
                       bg-white dark:bg-gray-700
                       text-gray-900 dark:text-gray-100"
          />
        </div>

        {/* ACTIONS */}
        <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-700 dark:text-gray-200">

          {/* THEME */}
          <button
            onClick={() => {
              const newTheme = theme === "light" ? "dark" : "light";
              setTheme(newTheme);
              localStorage.setItem("theme", newTheme);
            }}
            className="text-xl"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          {/* TEACH */}
          <button onClick={() => setTeachOpen(true)} className="hover:text-purple-600">
            {t("navbar.teach")}
          </button>

          {teachOpen && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md">
                <h2 className="text-xl font-semibold mb-2">
                  {t("navbar.teachTitle")}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
                  {t("navbar.teachDesc")}
                </p>
                <div className="flex justify-end gap-3">
                  <button onClick={() => setTeachOpen(false)} className="px-4 py-2 border rounded-md">
                    {t("common.cancel")}
                  </button>
                  <button className="px-4 py-2 bg-purple-600 text-white rounded-md">
                    {t("common.learnMore")}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* MY LEARNING */}
          <button onClick={() => window.location.href = "/student/my-learning"} className="hover:text-purple-600">
            {t("navbar.learning")}
          </button>

          {/* NOTIFICATIONS */}
          <div className="relative">
            <button onClick={() => setNotifOpen(!notifOpen)} className="text-xl">🔔</button>
            {notifOpen && (
  <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-gray-800 border rounded-lg p-4 z-50 max-h-[400px] overflow-y-auto">

    <div className="flex justify-between mb-3">
      <span className="font-semibold">
        {t("navbar.notifications")}
      </span>
    </div>

    {notifications.length === 0 ? (
      <p className="text-sm text-gray-500">
        No notifications.
      </p>
    ) : (
      notifications.map((notif, index) => (
        <div
          key={index}
          className="p-3 mb-2 hover:bg-gray-100 rounded-lg cursor-pointer transition"
          onClick={() =>
            window.location.href = `/student/course/${notif.course_id}`
          }
        >
          <p className="text-sm font-medium">
            {notif.message}
          </p>

          <p className="text-xs text-gray-400 mt-1">
            {new Date(notif.created_at).toLocaleDateString()}
          </p>
        </div>
      ))
    )}
  </div>
)}
          </div>

          {/* ///messages */}
          <div className="relative">
  <button
    onClick={() => {
  setMsgOpen(!msgOpen);

  const allIds = messages.map(m => m.discussion_id);
  localStorage.setItem("readMessages", JSON.stringify(allIds));
  setReadMessages(allIds);
}}
    className="text-xl relative"
  >
    💬

    {messages.filter(msg => !readMessages.includes(msg.discussion_id)).length > 0 && (
      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
        {messages.length}
      </span>
    )}
  </button>

  {msgOpen && (
    <div className="absolute right-0 mt-3 w-80 bg-white shadow-lg rounded-lg p-4 z-50 max-h-[400px] overflow-y-auto">
      {messages.length === 0 ? (
        <p className="text-sm text-gray-500">No messages</p>
      ) : (
        messages.map((msg) => (
          <div
            key={msg.discussion_id}
            className="p-3 mb-2 hover:bg-gray-100 rounded-lg cursor-pointer"
            onClick={() => {
              if (msg.section_id) {
                window.location.href = `/student/section/${msg.section_id}/discussion`;
              } else {
                window.location.href = `/student/course/${msg.course_id}`;
              }
            }}
          >
            <p className="text-sm font-semibold">
              Instructor replied
            </p>
            <p className="text-xs text-gray-500 truncate">
              {msg.content}
            </p>
          </div>
        ))
      )}
    </div>
  )}
</div>

          {/* PROFILE — ✅ FIXED */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="w-9 h-9 bg-black text-white rounded-full flex items-center justify-center font-semibold"
            >
              {getInitials(fullName)}
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-3 w-64 bg-white dark:bg-gray-800 border rounded-lg p-4 z-50">
                <p className="font-semibold">{fullName}</p>
                <p className="text-sm text-gray-500">{email}</p>
                <hr className="my-3" />
               <button
  onClick={() => window.location.href = "/student/my-learning"}
  className="block w-full text-left py-2 hover:bg-gray-100 rounded-md px-2"
>
  {t("profile.myLearning")}
</button>

<button
  onClick={() => window.location.href = "/student/settings"}
  className="block w-full text-left py-2 hover:bg-gray-100 rounded-md px-2"
>
  {t("profile.accountSettings")}
</button>

<button
  onClick={() => {
    localStorage.clear();
    window.location.href = "/login";
  }}
  className="block w-full text-left py-2 text-red-500 hover:bg-gray-100 rounded-md px-2"
>
  {t("profile.logout")}
</button>
              </div>
            )}
          </div>

          {/* LANGUAGE */}
          <div className="relative">
            <button onClick={() => setLangOpen(!langOpen)} className="border px-3 py-1 rounded-full">
              🌐 {i18n.language.toUpperCase()}
            </button>

            {langOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 border rounded-lg z-50">
                <button onClick={() => changeLanguage("en")} className="block w-full px-4 py-2">English</button>
                <button onClick={() => changeLanguage("fr")} className="block w-full px-4 py-2">Français</button>
                <button onClick={() => changeLanguage("ar")} className="block w-full px-4 py-2">العربية</button>
                <button onClick={() => changeLanguage("es")} className="block w-full px-4 py-2">Español</button>
                <button onClick={() => changeLanguage("it")} className="block w-full px-4 py-2">Italiano</button>
                <button onClick={() => changeLanguage("tr")} className="block w-full px-4 py-2">Türkçe</button>
                <button onClick={() => changeLanguage("ru")} className="block w-full px-4 py-2">Русский</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
