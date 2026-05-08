import { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend
} from "recharts";
import InstructorSidebar from "../InstructorLayout/InstructorSidebar";
import InstructorNavbar from "./InstructorNavbar";

function CoursePerformance() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const instructorId = localStorage.getItem("instructor_id");
  const authToken = localStorage.getItem("auth_token");

  useEffect(() => {
    if (instructorId) {
      fetchPerformance();
    }
  }, [instructorId]);

  const fetchPerformance = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `http://localhost:8000/api/instructor/${instructorId}/performance`,
        {
          headers: {
            Authorization: `Bearer ${authToken}`
          }
        }
      );

      setData(response.data.courses || []);

    } catch (error) {
      console.error("Analytics error:", error);
      alert("Failed to load analytics");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-10">
        <h2 className="text-xl font-semibold">Loading analytics...</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FC]">

      <InstructorSidebar
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />

      <div className={`pt-16 ${sidebarCollapsed ? "pl-[80px]" : "pl-[240px]"}`}>

        <InstructorNavbar
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
        />

        <div className="px-10 py-8">

          <h2 className="text-3xl font-bold text-[#130364] mb-8">
            📊 Course Performance
          </h2>

          {data.length === 0 ? (
            <div className="bg-white p-6 rounded-xl shadow-md">
              <p className="text-gray-500">No analytics data available.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

              {/* Students Per Course */}
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-lg font-semibold mb-4">
                  Students per Course
                </h3>

                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="course_title" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar
                      dataKey="enrollments_count"
                      fill="#130364"
                      name="Students"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Lessons Per Course */}
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-lg font-semibold mb-4">
                  Lessons per Course
                </h3>

                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="course_title" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar
                      dataKey="lessons_count"
                      fill="#4F46E5"
                      name="Lessons"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Sections Per Course */}
              <div className="bg-white p-6 rounded-xl shadow-md lg:col-span-2">
                <h3 className="text-lg font-semibold mb-4">
                  Sections per Course
                </h3>

                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="course_title" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar
                      dataKey="sections_count"
                      fill="#10B981"
                      name="Sections"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default CoursePerformance;
