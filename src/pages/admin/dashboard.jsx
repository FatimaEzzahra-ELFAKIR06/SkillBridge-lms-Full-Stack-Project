"use client"
import { useState, useEffect } from "react"
import { Users, BookOpen, LogOut, Menu, X, Home, GraduationCap, Zap, AlertCircle } from "lucide-react"

// interface DashboardStats {
//   students_count: number
//   instructors_count: number
//   admins_count: number
//   courses_count: number
//   enrollments_count: number
// }

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      setLoading(true)
      const response = await fetch("http://127.0.0.1:8000/api/dashboard/stats", {
        method: "GET",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        credentials: "include",
      })

      if (!response.ok) {
        throw new Error("Failed to fetch stats")
      }

      const data = await response.json()
      setStats(data)
    } catch (err) {
      setError("Unable to load dashboard stats. Make sure Laravel is running.")
      console.error("Stats fetch error:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      await fetch("http://127.0.0.1:8000/api/auth/logout", {
        method: "POST",
        credentials: "include",
      })
      window.location.href = "/login"
    } catch (err) {
      console.error("Logout error:", err)
    }
  }

  const userStats = [
    {
      role: "Students",
      count: stats?.students_count || 0,
      icon: GraduationCap,
      bgColor: "bg-blue-500",
    },
    {
      role: "Instructors",
      count: stats?.instructors_count || 0,
      icon: Users,
      bgColor: "bg-purple-500",
    },
    {
      role: "Courses",
      count: stats?.courses_count || 0,
      icon: BookOpen,
      bgColor: "bg-green-500",
    },
  ]

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-[#050E3C] via-[#1B3C53] to-[#234C6A] overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#234C6A] rounded-full opacity-20 blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#1B3C53] rounded-full opacity-20 blur-3xl -z-10"></div>

      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors lg:hidden text-white"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-lg backdrop-blur-md">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white">EduPlatform</h1>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg transition-colors border border-red-500/30"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <div className="flex h-[calc(100vh-73px)]">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } fixed lg:static left-0 top-[73px] lg:top-0 w-64 bg-white/5 backdrop-blur-md border-r border-white/20 transition-transform duration-300 z-30 overflow-y-auto`}
        >
          <nav className="p-4 space-y-2">
            <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-white/20 text-white font-medium">
              <Home className="w-5 h-5" />
              Dashboard
            </div>
            <a
              href="#"
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/70 font-medium hover:bg-white/10 transition-colors"
            >
              <Users className="w-5 h-5" />
              Users Management
            </a>
            <a
              href="#"
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/70 font-medium hover:bg-white/10 transition-colors"
            >
              <BookOpen className="w-5 h-5" />
              Courses
            </a>
            <a
              href="#"
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/70 font-medium hover:bg-white/10 transition-colors"
            >
              <Zap className="w-5 h-5" />
              Instructors
            </a>
            <a
              href="#"
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/70 font-medium hover:bg-white/10 transition-colors"
            >
              <GraduationCap className="w-5 h-5" />
              Enrollments
            </a>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Welcome back, Admin</h2>
            <p className="text-white/70">Here's your platform overview</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 text-red-300 rounded-lg flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              <span>{error}</span>
            </div>
          )}

          {/* Loading State */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-6 animate-pulse">
                  <div className="h-4 bg-white/20 rounded w-20 mb-4"></div>
                  <div className="h-8 bg-white/20 rounded w-16"></div>
                </div>
              ))}
            </div>
          ) : (
            <>
              {/* Key Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {userStats.map((stat) => {
                  const Icon = stat.icon
                  return (
                    <div
                      key={stat.role}
                      className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-6 hover:bg-white/15 transition-all"
                    >
                      <p className="text-white/70 text-sm font-medium mb-4">{stat.role}</p>
                      <div className="flex items-center justify-between">
                        <div className="text-4xl font-bold text-white">{stat.count}</div>
                        <div className={`${stat.bgColor} p-3 rounded-lg`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Additional Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-6">
                  <h3 className="text-white font-semibold mb-2">Total Enrollments</h3>
                  <p className="text-white/70 text-sm mb-4">Student course enrollments</p>
                  <div className="text-4xl font-bold text-white">{stats?.enrollments_count || 0}</div>
                  <p className="text-white/60 text-xs mt-2">Active enrollments in the system</p>
                </div>

                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-6">
                  <h3 className="text-white font-semibold mb-2">Total Admins</h3>
                  <p className="text-white/70 text-sm mb-4">Platform administrators</p>
                  <div className="text-4xl font-bold text-white">{stats?.admins_count || 0}</div>
                  <p className="text-white/60 text-xs mt-2">System administrators</p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-6">
                <h3 className="text-white font-semibold mb-4">Quick Navigation</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button className="flex items-center justify-center gap-2 px-4 py-3 bg-[#234C6A] hover:bg-[#1B3C53] text-white rounded-lg transition-colors font-semibold">
                    <Users className="w-4 h-4" />
                    Manage Users
                  </button>
                  <button className="flex items-center justify-center gap-2 px-4 py-3 bg-[#234C6A] hover:bg-[#1B3C53] text-white rounded-lg transition-colors font-semibold">
                    <BookOpen className="w-4 h-4" />
                    Manage Courses
                  </button>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  )
}