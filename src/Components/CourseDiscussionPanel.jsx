import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { MessageSquare, Send, Trash2, User } from "lucide-react";

export default function CourseDiscussionPanel({ courseId }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const bottomRef = useRef(null);

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const studentId = localStorage.getItem("student_id");
const instructorId = localStorage.getItem("instructor_id");

const userId =
  role === "student"
    ? studentId
    : role === "instructor"
    ? instructorId
    : null;

const user = JSON.parse(localStorage.getItem("user") || "{}");
//   const user = JSON.parse(localStorage.getItem("user") || "{}");

//   const userId =
//     role === "student"
//       ? user.student_id
//       : role === "instructor"
//       ? user.instructor_id
//       : null;

  useEffect(() => {
    fetchMessages();
  }, [courseId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const fetchMessages = async () => {
    try {
    //   const res = await axios.get(
    //     `http://localhost:8000/api/courses/${courseId}/discussions`
    //   );
    const res = await axios.get(
  `http://localhost:8000/api/courses/${courseId}/discussions`,
  {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json"
    }
  }
);
      // Sort oldest first for chat display
      const sorted = [...(res.data.discussions || [])].sort(
        (a, b) => new Date(a.created_at) - new Date(b.created_at)
      );
      setMessages(sorted);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    if (!newMessage.trim() || !userId) return;
    setSending(true);
    try {
      await axios.post(
        `http://localhost:8000/api/courses/${courseId}/discussions`,
        {
          user_id: userId,
          user_type: role,
          content: newMessage.trim(),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewMessage("");
      fetchMessages();
    } catch (err) {
      alert("Could not send message.");
    } finally {
      setSending(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this message?")) return;
    try {
      await axios.delete(
        `http://localhost:8000/api/discussions/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchMessages();
    } catch {
      alert("Could not delete.");
    }
  };

  const getInitials = (msg) => {
    if (msg.user_type === "student" && msg.student?.full_name)
      return msg.student.full_name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
    if (msg.user_type === "instructor" && msg.instructor?.full_name)
      return msg.instructor.full_name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
    return msg.user_type === "instructor" ? "INS" : "STU";
  };

  const getName = (msg) => {
    if (msg.user_type === "student") return msg.student?.full_name || "Student";
    if (msg.user_type === "instructor") return msg.instructor?.full_name || "Instructor";
    return msg.user_type;
  };

  const isMine = (msg) =>
    msg.user_id === userId && msg.user_type === role;

  if (loading) return (
    <div className="flex items-center justify-center py-10 text-gray-400">
      Loading discussion...
    </div>
  );

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

      {/* Header */}
      <div className="bg-[#130364] px-5 py-4 flex items-center gap-3">
        <MessageSquare className="w-5 h-5 text-[#C7D9DD]" />
        <h3 className="text-white font-semibold text-base">Course Discussion</h3>
        <span className="ml-auto text-xs text-[#C7D9DD]">
          {messages.length} message{messages.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Messages */}
      <div className="h-96 overflow-y-auto px-5 py-4 space-y-4 bg-[#F8F9FC]">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-3">
            <MessageSquare className="w-10 h-10 opacity-30" />
            <p className="text-sm">No messages yet. Start the discussion!</p>
          </div>
        ) : (
          messages.map((msg) => {
            const mine = isMine(msg);
            return (
              <div
                key={msg.id || msg.discussion_id}
                className={`flex gap-3 ${mine ? "flex-row-reverse" : "flex-row"}`}
              >
                {/* Avatar */}
                <div className={`w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold ${
                  msg.user_type === "instructor"
                    ? "bg-[#130364] text-[#C7D9DD]"
                    : "bg-[#C7D9DD] text-[#130364]"
                }`}>
                  {getInitials(msg)}
                </div>

                {/* Bubble */}
                <div className={`max-w-[70%] group`}>
                  <div className={`flex items-center gap-2 mb-1 ${mine ? "justify-end" : "justify-start"}`}>
                    <span className="text-xs text-gray-500 font-medium">
                      {mine ? "You" : getName(msg)}
                    </span>
                    {msg.user_type === "instructor" && (
                      <span className="text-[9px] bg-[#130364] text-white px-1.5 py-0.5 rounded-full font-semibold">
                        Instructor
                      </span>
                    )}
                    <span className="text-[10px] text-gray-400">
                      {new Date(msg.created_at).toLocaleString("en-GB", {
                        day: "numeric", month: "short", hour: "2-digit", minute: "2-digit"
                      })}
                    </span>
                  </div>

                  <div className={`relative px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    mine
                      ? "bg-[#130364] text-white rounded-tr-sm"
                      : msg.user_type === "instructor"
                      ? "bg-white border border-[#130364]/20 text-gray-800 rounded-tl-sm shadow-sm"
                      : "bg-white border border-gray-100 text-gray-800 rounded-tl-sm shadow-sm"
                  }`}>
                    {msg.content}

                    {/* Delete button — only for own messages */}
                    {mine && (
                      <button
                        onClick={() => handleDelete(msg.id || msg.discussion_id)}
                        className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center"
                      >
                        <Trash2 className="w-2.5 h-2.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      {userId ? (
        <div className="px-5 py-4 bg-white border-t border-gray-100 flex gap-3 items-end">
          <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold ${
            role === "instructor" ? "bg-[#130364] text-[#C7D9DD]" : "bg-[#C7D9DD] text-[#130364]"
          }`}>
            {user.full_name?.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase() || <User className="w-3 h-3" />}
          </div>
          <div className="flex-1 relative">
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Write a message... (Enter to send)"
              rows={1}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-[#130364] resize-none"
              style={{ minHeight: "42px", maxHeight: "120px" }}
            />
          </div>
          <button
            onClick={handleSend}
            disabled={sending || !newMessage.trim()}
            className="w-10 h-10 bg-[#130364] text-white rounded-xl flex items-center justify-center hover:opacity-90 transition disabled:opacity-50 flex-shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="px-5 py-3 bg-gray-50 text-center text-sm text-gray-400 border-t">
          Login to participate in the discussion.
        </div>
      )}
    </div>
  );
}