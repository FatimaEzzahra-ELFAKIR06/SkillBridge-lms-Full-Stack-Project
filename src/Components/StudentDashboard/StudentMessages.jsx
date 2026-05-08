import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../StudentLayout/navbar";

function StudentMessages() {
  const [messages, setMessages] = useState([]);
  const studentId = localStorage.getItem("student_id");
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get(`http://localhost:8000/api/student/${studentId}/discussion-notifications`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then((res) => setMessages(res.data || []))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F9FC]">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-10">
        <h2 className="text-2xl font-semibold mb-6">💬 Messages</h2>

        {messages.length === 0 ? (
          <p>No messages yet.</p>
        ) : (
          messages.map((msg) => (
            <div key={msg.discussion_id} className="bg-white p-6 rounded-xl shadow mb-4">
              <p className="font-semibold">Instructor</p>
              <p className="text-sm text-gray-500">
                {new Date(msg.created_at).toLocaleString()}
              </p>
              <p className="mt-2">{msg.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default StudentMessages;