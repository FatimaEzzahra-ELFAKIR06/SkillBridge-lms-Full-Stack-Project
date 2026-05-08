import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import InstructorSidebar from "../InstructorLayout/InstructorSidebar";
import InstructorNavbar from "./InstructorNavbar";

function InstructorMessages() {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [discussions, setDiscussions] = useState([]);
  const [loading, setLoading] = useState(true);

  const instructorId = localStorage.getItem("instructor_id");
  const authToken = localStorage.getItem("auth_token");

  useEffect(() => {
    fetchDiscussions();
  }, []);

  const fetchDiscussions = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8000/api/instructor/${instructorId}/discussion-notifications`,
        {
          headers: { Authorization: `Bearer ${authToken}` }
        }
      );

      setDiscussions(res.data || []);
    } catch (error) {
      console.error("Failed to load discussions");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-10">Loading messages...</div>;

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

          <h2 className="text-3xl font-bold mb-8">
            💬 All Messages
          </h2>

          {discussions.length === 0 ? (
            <div className="bg-white p-6 rounded-xl shadow-md">
              <p className="text-gray-500">No messages yet.</p>
            </div>
          ) : (
            discussions.map((notif) => (
              <div
                key={notif.discussion_id}
                className="bg-white p-6 rounded-xl shadow-md mb-4 cursor-pointer hover:bg-gray-50"
                onClick={() => {
                  if (notif.section_id) {
                    navigate(`/instructor/section/${notif.section_id}/discussion`);
                  } else {
                    navigate(`/instructor/course/${notif.course_id}/discussion`);
                  }
                }}
              >
                <p className="font-semibold">
                  {notif.student?.full_name || "Student"}
                </p>

                <p className="text-sm text-gray-600">
                  {notif.section
                    ? `Section: ${notif.section.section_title}`
                    : `Course: ${notif.course?.course_title}`}
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  {new Date(notif.created_at).toLocaleString()}
                </p>
              </div>
            ))
          )}

        </div>
      </div>
    </div>
  );
}

export default InstructorMessages;