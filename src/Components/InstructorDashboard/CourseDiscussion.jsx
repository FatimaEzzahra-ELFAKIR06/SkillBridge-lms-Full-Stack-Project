import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import InstructorSidebar from "../InstructorLayout/InstructorSidebar";
import InstructorNavbar from "./InstructorNavbar";

function CourseDiscussion() {
  const { courseId } = useParams();
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [loading, setLoading] = useState(true);

  const authToken = localStorage.getItem("auth_token");
  const instructorId = localStorage.getItem("instructor_id");

  useEffect(() => {
    fetchPosts();
  }, [courseId]);

  const fetchPosts = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8000/api/courses/${courseId}/discussions`,

        {
          headers: { Authorization: `Bearer ${authToken}` }
        }
      );

      setPosts(response.data.discussions || []);
    } catch (error) {
      alert("Failed to load discussion");
    } finally {
      setLoading(false);
    }
  };

  const handlePost = async () => {
    if (!content.trim()) return;

    try {
      await axios.post(
        `http://localhost:8000/api/courses/${courseId}/discussions`,
        {
          content,
          user_type: "instructor",
          user_id: instructorId
        },
        {
          headers: { Authorization: `Bearer ${authToken}` }
        }
      );

      setContent("");
      fetchPosts();
    } catch (error) {
      alert("Failed to post message");
    }
  };

  if (loading) return <div className="p-10">Loading discussion...</div>;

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
            💬 Course Discussion
          </h2>

          {/* Post Box */}
          <div className="bg-white p-6 rounded-xl shadow-md mb-8">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write something to your students..."
              className="w-full border rounded-lg p-3 mb-4"
              rows={4}
            />

            <button
              onClick={handlePost}
              className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700"
            >
              Post Message
            </button>
          </div>

          {/* Posts List */}
          <div className="space-y-6">
            {posts.length === 0 ? (
              <div className="bg-white p-6 rounded-xl shadow-md">
                <p className="text-gray-500">
                  No discussion yet. Start the conversation 👇
                </p>
              </div>
            ) : (
              posts.map((post) => (
                <div
                  key={post.discussion_id}
                  className="bg-white p-6 rounded-xl shadow-md"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold">
                      {post.user_type === "instructor"
                        ? "👩‍🏫 Instructor"
                        : "🎓 Student"}
                    </span>

                    <span className="text-sm text-gray-500">
                      {new Date(post.created_at).toLocaleString()}
                    </span>
                  </div>

                  <p className="text-gray-700">
                    {post.content}
                  </p>
                </div>
              ))
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default CourseDiscussion;
