// // src/Components/InstructorDashboard/LessonManagement.jsx
// import { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import axios from "axios";
// import "../../styles/lessonManagement.css";

// function LessonManagement() {
//   const navigate = useNavigate();
//   const { courseId } = useParams();
//   const [course, setCourse] = useState(null);
//   const [lessons, setLessons] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showForm, setShowForm] = useState(false);
//   const [editingLesson, setEditingLesson] = useState(null);

//   const [form, setForm] = useState({
//     lesson_title: "",
//     type: "text",
//     text_content: "",
//     pdf_url: "",
//     video_url: ""
//   });

//   const authToken = localStorage.getItem("auth_token");

//   // FETCH COURSE AND LESSONS ON LOAD
//   useEffect(() => {
//     fetchCourse();
//     fetchLessons();
//   }, [courseId]);

//   const fetchCourse = async () => {
//     try {
//       const response = await axios.get(
//         `http://localhost:8000/api/courses/${courseId}`,
//         {
//           headers: {
//             Authorization: `Bearer ${authToken}`
//           }
//         }
//       );
//       setCourse(response.data.course);
//     } catch (error) {
//       alert("Failed to load course");
//       navigate("/instructor/dashboard");
//     }
//   };

//   const fetchLessons = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.get(
//         `http://localhost:8000/api/courses/${courseId}/lessons`,
//         {
//           headers: {
//             Authorization: `Bearer ${authToken}`
//           }
//         }
//       );
//       setSections(response.data.sections || []);
//     } catch (error) {
//       console.error("Error fetching lessons:", error);
//       alert("Failed to load lessons");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value
//     });
//   };

//   const resetForm = () => {
//     setForm({
//       lesson_title: "",
//       type: "text",
//       text_content: "",
//       pdf_url: "",
//       video_url: ""
//     });
//     setEditingLesson(null);
//     setShowForm(false);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!form.lesson_title.trim()) {
//       alert("Please enter a lesson title");
//       return;
//     }

//     try {
//       if (editingLesson) {
//         // UPDATE LESSON
//         await axios.put(
//           `http://localhost:8000/api/lessons/${editingLesson.lesson_id}`,
//           form,
//           {
//             headers: {
//               Authorization: `Bearer ${authToken}`,
//               Accept: "application/json"
//             }
//           }
//         );
//         alert("Lesson updated successfully!");
//       } else {
//         // CREATE LESSON
//         await axios.post(
//           `http://localhost:8000/api/courses/${courseId}/lessons`,
//           form,
//           {
//             headers: {
//               Authorization: `Bearer ${authToken}`,
//               Accept: "application/json"
//             }
//           }
//         );
//         alert("Lesson created successfully!");
//       }
//       resetForm();
//       fetchLessons();
//     } catch (error) {
//       console.error("Error:", error.response?.data);
//       alert("Failed to save lesson");
//     }
//   };

//   const handleEdit = (lesson) => {
//     setEditingLesson(lesson);
//     setForm({
//       lesson_title: lesson.lesson_title,
//       type: lesson.type,
//       text_content: lesson.text_content || "",
//       pdf_url: lesson.pdf_url || "",
//       video_url: lesson.video_url || ""
//     });
//     setShowForm(true);
//   };

//   const handleDelete = async (lessonId) => {
//     if (window.confirm("Are you sure you want to delete this lesson?")) {
//       try {
//         await axios.delete(
//           `http://localhost:8000/api/lessons/${lessonId}`,
//           {
//             headers: {
//               Authorization: `Bearer ${authToken}`
//             }
//           }
//         );
//         alert("Lesson deleted successfully!");
//         fetchLessons();
//       } catch (error) {
//         alert("Failed to delete lesson");
//       }
//     }
//   };

//   if (loading) return <div className="loading">Loading lessons...</div>;

//   return (
//     <div className="lesson-management">
//       {/* HEADER */}
//       <div className="header">
//         <div>
//           <button
//             onClick={() => navigate("/instructor/dashboard")}
//             className="btn btn-back"
//           >
//             ← Back to Courses
//           </button>
//           <h1>📖 Manage Lessons</h1>
//           {course && <h2 className="course-name">Course: {course.course_title}</h2>}
//         </div>
//         <button
//           onClick={() => {
//             resetForm();
//             setShowForm(true);
//           }}
//           className="btn btn-primary"
//         >
//           + New Lesson
//         </button>
//       </div>

//       {/* ADD/EDIT LESSON FORM */}
//       {showForm && (
//         <div className="form-container">
//           <div className="form-card">
//             <h3>{editingLesson ? "✏️ Edit Lesson" : "➕ Add New Lesson"}</h3>

//             <form onSubmit={handleSubmit}>
//               <div className="form-group">
//                 <label>Lesson Title *</label>
//                 <input
//                   type="text"
//                   name="lesson_title"
//                   value={form.lesson_title}
//                   onChange={handleChange}
//                   placeholder="Enter lesson title"
//                   required
//                 />
//               </div>

//               <div className="form-group">
//                 <label>Content Type *</label>
//                 <select
//                   name="type"
//                   value={form.type}
//                   onChange={handleChange}
//                   required
//                 >
//                   <option value="text">📝 Text Content</option>
//                   <option value="pdf">📄 PDF</option>
//                   <option value="video">🎥 Video</option>
//                 </select>
//               </div>

//               {/* TEXT CONTENT */}
//               {form.type === "text" && (
//                 <div className="form-group">
//                   <label>Text Content</label>
//                   <textarea
//                     name="text_content"
//                     value={form.text_content}
//                     onChange={handleChange}
//                     placeholder="Enter lesson content..."
//                     rows="8"
//                   />
//                 </div>
//               )}

//               {/* PDF URL */}
//               {form.type === "pdf" && (
//                 <div className="form-group">
//                   <label>PDF URL</label>
//                   <input
//                     type="url"
//                     name="pdf_url"
//                     value={form.pdf_url}
//                     onChange={handleChange}
//                     placeholder="https://example.com/lesson.pdf"
//                   />
//                 </div>
//               )}

//               {/* VIDEO URL */}
//               {form.type === "video" && (
//                 <div className="form-group">
//                   <label>Video URL</label>
//                   <input
//                     type="url"
//                     name="video_url"
//                     value={form.video_url}
//                     onChange={handleChange}
//                     placeholder="https://youtube.com/watch?v=..."
//                   />
//                   <small>Supports YouTube, Vimeo, and other video platforms</small>
//                 </div>
//               )}

//               <div className="form-buttons">
//                 <button type="submit" className="btn btn-submit">
//                   {editingLesson ? "Update Lesson" : "Create Lesson"}
//                 </button>
//                 <button
//                   type="button"
//                   onClick={resetForm}
//                   className="btn btn-cancel"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* LESSONS LIST */}
//       <div className="lessons-container">
//         <h2 className="section-title">📚 Lessons ({lessons.length})</h2>

//         {lessons.length > 0 ? (
//           <div className="lessons-list">
//             {lessons.map((lesson) => (
//               <div key={lesson.lesson_id} className="lesson-card">
//                 <div className="lesson-header">
//                   <div>
//                     <h3>{lesson.lesson_title}</h3>
//                     <span className="lesson-type">
//                       {lesson.type === "text" && "📝 Text"}
//                       {lesson.type === "pdf" && "📄 PDF"}
//                       {lesson.type === "video" && "🎥 Video"}
//                     </span>
//                   </div>
//                 </div>

//                 <div className="lesson-content-preview">
//                   {lesson.type === "text" && lesson.text_content && (
//                     <p>{lesson.text_content.substring(0, 150)}...</p>
//                   )}
//                   {lesson.type === "pdf" && lesson.pdf_url && (
//                     <p>📄 <a href={lesson.pdf_url} target="_blank" rel="noopener noreferrer">View PDF</a></p>
//                   )}
//                   {lesson.type === "video" && lesson.video_url && (
//                     <p>🎥 <a href={lesson.video_url} target="_blank" rel="noopener noreferrer">Watch Video</a></p>
//                   )}
//                 </div>

//                 <div className="lesson-actions">
//                   <button
//                     onClick={() => navigate(`/instructor/lesson/${lesson.lesson_id}/sections`)}
//                     className="btn btn-sections"
//                   >
//                     📑 Sections
//                   </button>
//                   <button
//                     onClick={() => handleEdit(lesson)}
//                     className="btn btn-edit"
//                   >
//                     ✏️ Edit
//                   </button>
//                   <button
//                     onClick={() => handleDelete(lesson.lesson_id)}
//                     className="btn btn-delete"
//                   >
//                     🗑️ Delete
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <div className="empty-state">
//             <h3>No lessons yet</h3>
//             <p>Create your first lesson to get started!</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default LessonManagement;
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "../../styles/lessonManagement.css";

function LessonManagement() {
  const navigate = useNavigate();
  const { sectionId } = useParams();

  const [section, setSection] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingLesson, setEditingLesson] = useState(null);

  const [form, setForm] = useState({
    lesson_title: "",
    type: "text",
    text_content: "",
    pdf_url: "",
    video_url: ""
  });

  const authToken = localStorage.getItem("auth_token");

  useEffect(() => {
    if (sectionId) {
      fetchSection();
      fetchLessons();
    }
  }, [sectionId]);

  const fetchSection = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8000/api/sections/${sectionId}`,
        {
          headers: { Authorization: `Bearer ${authToken}` }
        }
      );
      setSection(response.data.section);
    } catch (error) {
      alert("Failed to load section");
      navigate("/instructor/dashboard");
    }
  };

  const fetchLessons = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `http://localhost:8000/api/sections/${sectionId}/lessons`,
        {
          headers: { Authorization: `Bearer ${authToken}` }
        }
      );

      setLessons(response.data.lessons || []);
    } catch (error) {
      console.error("Error fetching lessons:", error);
      alert("Failed to load lessons");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const resetForm = () => {
    setForm({
      lesson_title: "",
      type: "text",
      text_content: "",
      pdf_url: "",
      video_url: ""
    });
    setEditingLesson(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.lesson_title.trim()) {
      alert("Please enter a lesson title");
      return;
    }

    try {
      if (editingLesson) {
        await axios.put(
          `http://localhost:8000/api/lessons/${editingLesson.lesson_id}`,
          form,
          {
            headers: {
              Authorization: `Bearer ${authToken}`,
              Accept: "application/json"
            }
          }
        );
        alert("Lesson updated successfully!");
      } else {
        await axios.post(
          `http://localhost:8000/api/sections/${sectionId}/lessons`,
          form,
          {
            headers: {
              Authorization: `Bearer ${authToken}`,
              Accept: "application/json"
            }
          }
        );
        alert("Lesson created successfully!");
      }

      resetForm();
      fetchLessons();

    } catch (error) {
      console.error("Error:", error.response?.data);
      alert("Failed to save lesson");
    }
  };

  const handleEdit = (lesson) => {
    setEditingLesson(lesson);
    setForm({
      lesson_title: lesson.lesson_title,
      type: lesson.type,
      text_content: lesson.text_content || "",
      pdf_url: lesson.pdf_url || "",
      video_url: lesson.video_url || ""
    });
    setShowForm(true);
  };

  const handleDelete = async (lessonId) => {
    if (window.confirm("Are you sure you want to delete this lesson?")) {
      try {
        await axios.delete(
          `http://localhost:8000/api/lessons/${lessonId}`,
          {
            headers: { Authorization: `Bearer ${authToken}` }
          }
        );
        alert("Lesson deleted successfully!");
        fetchLessons();
      } catch (error) {
        alert("Failed to delete lesson");
      }
    }
  };

  if (loading) return <div className="loading">Loading lessons...</div>;

  return (
    <div className="lesson-management">
      <div className="header">
        <div>
          <button
            onClick={() => navigate(-1)}
            className="btn btn-back"
          >
            ← Back
          </button>
          <h1>📖 Manage Lessons</h1>
          {section && (
            <h2 className="course-name">
              Section: {section.section_title}
            </h2>
          )}
        </div>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="btn btn-primary"
        >
          + New Lesson
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <div className="form-card">
            <h3>{editingLesson ? "✏️ Edit Lesson" : "➕ Add New Lesson"}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Lesson Title *</label>
                <input
                  type="text"
                  name="lesson_title"
                  value={form.lesson_title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Content Type *</label>
                <select
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  required
                >
                  <option value="text">📝 Text Content</option>
                  <option value="pdf">📄 PDF</option>
                  <option value="video">🎥 Video</option>
                </select>
              </div>

              {form.type === "text" && (
                <textarea
                  name="text_content"
                  value={form.text_content}
                  onChange={handleChange}
                />
              )}

              {form.type === "pdf" && (
                <input
                  type="url"
                  name="pdf_url"
                  value={form.pdf_url}
                  onChange={handleChange}
                />
              )}

              {form.type === "video" && (
                <input
                  type="url"
                  name="video_url"
                  value={form.video_url}
                  onChange={handleChange}
                />
              )}

              <div className="form-buttons">
                <button type="submit" className="btn btn-submit">
                  {editingLesson ? "Update Lesson" : "Create Lesson"}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="btn btn-cancel"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="lessons-container">
        <h2 className="section-title">📚 Lessons ({lessons.length})</h2>

        {lessons.map((lesson) => (
  <div
    key={lesson.lesson_id}
    className="bg-white rounded-xl shadow-md p-6 flex justify-between items-center"
  >
    <div>
      <h3 className="text-lg font-semibold text-gray-800">
        {lesson.lesson_title}
      </h3>

      <p className="text-sm text-gray-500 mt-1">
        {lesson.type === "text" && "📝 Text"}
        {lesson.type === "pdf" && "📄 PDF"}
        {lesson.type === "video" && "🎥 Video"}
      </p>
    </div>

    <div className="flex gap-3">
      <button
        onClick={() => handleEdit(lesson)}
        className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
      >
        ✏️ Edit
      </button>

      <button
        onClick={() => handleDelete(lesson.lesson_id)}
        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
      >
        🗑 Delete
      </button>
    </div>
  </div>
))}

      </div>
    </div>
  );
}

export default LessonManagement;
