

import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, User, Settings, LogOut, ChevronDown } from "lucide-react";
import API from "../../services/api";

export default function AdminNavbar({ activeTab }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [notifOpen, setNotifOpen]       = useState(false);
  const [profileOpen, setProfileOpen]   = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [readIds, setReadIds]           = useState(
    () => JSON.parse(localStorage.getItem("adminReadNotifs") || "[]")
  );

  const notifRef   = useRef(null);
  const profileRef = useRef(null);

  const tabLabels = {
    overview:     "Overview",
    instructors:  "Manage Instructors",
    courses:      "Manage Courses",
  };

  // Fetch notifications on mount and every 30 seconds
  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await API.get("/admin/notifications");
      setNotifications(res.data || []);
    } catch (err) {
      console.error("Failed to load notifications", err);
    }
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target))
        setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target))
        setProfileOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const markAsRead = (id) => {
    const updated = [...new Set([...readIds, id])];
    setReadIds(updated);
    localStorage.setItem("adminReadNotifs", JSON.stringify(updated));
  };

  const markAllRead = () => {
    const allIds = notifications.map((n) => n.id);
    const updated = [...new Set([...readIds, ...allIds])];
    setReadIds(updated);
    localStorage.setItem("adminReadNotifs", JSON.stringify(updated));
  };

  const unreadCount = notifications.filter((n) => !readIds.includes(n.id)).length;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const formatTime = (dateStr) => {
    const date = new Date(dateStr);
    const now  = new Date();
    const diff = Math.floor((now - date) / 60000); // minutes
    if (diff < 1)  return "Just now";
    if (diff < 60) return `${diff}m ago`;
    if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <header className="h-16 bg-[#C7D9DD] border-b border-[#130364]/10 flex items-center justify-between px-8 sticky top-0 z-10 shadow-sm">
      {/* Left: Page title */}
      <div>
        <h1 className="text-lg font-bold text-[#130364] tracking-tight">
          {tabLabels[activeTab] || "Dashboard"}
        </h1>
        <p className="text-xs text-[#130364]/50">SkillBridge Admin Panel</p>
      </div>

      {/* Right: Controls */}
      <div className="flex items-center gap-3">

        {/* Notification Bell */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
            className="relative p-2 rounded-xl hover:bg-[#130364]/10 transition-colors"
          >
            <Bell className="w-5 h-5 text-[#130364]" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-96 bg-white rounded-2xl shadow-xl border border-slate-100 z-50 overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                <span className="font-semibold text-slate-700 text-sm">Notifications</span>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllRead}
                    className="text-xs text-indigo-500 hover:text-indigo-700 font-medium"
                  >
                    Mark all as read
                  </button>
                )}
              </div>

              {/* List */}
              <div className="max-h-80 overflow-y-auto divide-y divide-slate-50">
                {notifications.length === 0 ? (
                  <div className="px-4 py-8 text-center">
                    <Bell className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="text-sm text-slate-400">No notifications yet</p>
                  </div>
                ) : (
                  notifications.map((notif) => {
                    const isRead = readIds.includes(notif.id);
                    return (
                      <div
                        key={notif.id}
                        onClick={() => {
                          markAsRead(notif.id);
                          setNotifOpen(false);
                          if (notif.link) navigate(notif.link);
                        }}
                        className={`px-4 py-3 cursor-pointer hover:bg-slate-50 transition-colors flex gap-3 ${
                          !isRead ? "bg-indigo-50/50" : ""
                        }`}
                      >
                        {/* Icon dot */}
                        <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${!isRead ? "bg-indigo-500" : "bg-transparent"}`} />
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm ${!isRead ? "font-semibold text-slate-800" : "text-slate-600"}`}>
                            {notif.message}
                          </p>
                          {notif.created_at && (
                            <p className="text-xs text-slate-400 mt-0.5">{formatTime(notif.created_at)}</p>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="w-px h-8 bg-[#130364]/20" />

        {/* Profile */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
            className="flex items-center gap-2.5 hover:bg-[#130364]/10 px-2 py-1.5 rounded-xl transition-colors"
          >
            <div className="w-9 h-9 rounded-xl bg-[#130364] flex items-center justify-center text-white font-bold text-sm shadow">
              {user?.full_name?.charAt(0)?.toUpperCase() || "A"}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-semibold text-[#130364] leading-tight">
                {user?.full_name || "Admin"}
              </p>
              <p className="text-xs text-[#130364]/50">Administrator</p>
            </div>
            <ChevronDown className={`w-4 h-4 text-[#130364]/50 transition-transform ${profileOpen ? "rotate-180" : ""}`} />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 z-50 overflow-hidden">
              {/* User info */}
              <div className="px-4 py-4 bg-slate-50 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#130364] flex items-center justify-center text-white font-bold">
                    {user?.full_name?.charAt(0)?.toUpperCase() || "A"}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{user?.full_name || "Admin"}</p>
                    <p className="text-xs text-slate-400">{user?.email || "admin@skillbridge.com"}</p>
                  </div>
                </div>
              </div>

              {/* Menu items */}
              <div className="py-2">
                <button
                  onClick={() => { navigate("/admin/profile"); setProfileOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <User className="w-4 h-4 text-slate-400" />
                  My Profile
                </button>
                <button
                  onClick={() => { navigate("/admin/settings"); setProfileOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <Settings className="w-4 h-4 text-slate-400" />
                  Settings
                </button>

                <hr className="my-1 border-slate-100" />

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}