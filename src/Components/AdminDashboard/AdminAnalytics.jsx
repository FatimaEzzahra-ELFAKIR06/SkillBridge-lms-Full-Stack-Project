import { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  ResponsiveContainer, Legend, PieChart, Pie, Cell, LineChart, Line
} from "recharts";
import { BarChart2, TrendingUp, BookOpen, Users } from "lucide-react";

const COLORS = ["#130364", "#C8A84B", "#dc2626"];

export default function AdminAnalytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => { fetchAnalytics(); }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/admin/analytics", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center py-20 text-[#130364]">
      Loading analytics...
    </div>
  );

  if (!data) return null;

  const statusPieData = [
    { name: "Published", value: data.courses_by_status?.published || 0 },
    { name: "Pending",   value: data.courses_by_status?.pending   || 0 },
    { name: "Rejected",  value: data.courses_by_status?.rejected  || 0 },
  ];

  return (
    <div className="p-8">

      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <BarChart2 className="w-6 h-6 text-[#130364]" />
        <h2 className="text-2xl font-bold text-[#130364]">Platform Analytics</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Enrollments per Course */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 lg:col-span-2">
          <div className="flex items-center gap-2 mb-5">
            <Users className="w-5 h-5 text-[#130364]" />
            <h3 className="font-semibold text-gray-800">Enrollments per Course</h3>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={data.enrollments_per_course} barSize={36}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="enrollments" fill="#130364" name="Enrollments" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top 5 Courses */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-5">
            <TrendingUp className="w-5 h-5 text-[#130364]" />
            <h3 className="font-semibold text-gray-800">Top 5 Courses</h3>
          </div>
          <div className="space-y-3">
            {(data.top_courses || []).map((course, i) => (
              <div key={course.course_id} className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-[#130364] text-white text-xs flex items-center justify-center font-bold flex-shrink-0">
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">
                    {course.course_title}
                  </p>
                  <div className="w-full bg-gray-100 rounded-full h-1.5 mt-1">
                    <div
                      className="bg-[#130364] h-1.5 rounded-full"
                      style={{
                        width: `${Math.min(100, (course.enrollments_count / Math.max(...(data.top_courses?.map(c => c.enrollments_count) || [1]))) * 100)}%`
                      }}
                    />
                  </div>
                </div>
                <span className="text-sm font-bold text-[#130364] flex-shrink-0">
                  {course.enrollments_count}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Courses by Status — Pie */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-5">
            <BookOpen className="w-5 h-5 text-[#130364]" />
            <h3 className="font-semibold text-gray-800">Courses by Status</h3>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={statusPieData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={4}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {statusPieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-2">
            {statusPieData.map(({ name }, i) => (
              <div key={name} className="flex items-center gap-1.5 text-xs text-gray-500">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                {name}
              </div>
            ))}
          </div>
        </div>

        {/* Students registered per month */}
        {data.students_per_month?.length > 0 && (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 lg:col-span-2">
            <div className="flex items-center gap-2 mb-5">
              <Users className="w-5 h-5 text-[#130364]" />
              <h3 className="font-semibold text-gray-800">New Student Registrations (Last 6 Months)</h3>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={data.students_per_month}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="#130364"
                  strokeWidth={2.5}
                  dot={{ fill: "#130364", r: 4 }}
                  name="New Students"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

      </div>
    </div>
  );
}