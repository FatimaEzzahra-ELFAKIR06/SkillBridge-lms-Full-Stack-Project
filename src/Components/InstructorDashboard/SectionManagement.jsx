// // src/Components/InstructorDashboard/SectionManagement.jsx
// import { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import axios from "axios";
// import "../../styles/sectionManagement.css";

// function SectionManagement() {
//   const navigate = useNavigate();
//   const { courseId } = useParams();

//   const [lesson, setLesson] = useState(null);
//   const [sections, setSections] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showForm, setShowForm] = useState(false);
//   const [editingSection, setEditingSection] = useState(null);

//   const [form, setForm] = useState({
//     section_title: ""
//   });

//   const authToken = localStorage.getItem("auth_token");

//   // FETCH LESSON AND SECTIONS ON LOAD
//   useEffect(() => {
//     fetchLesson();
//     fetchSections();
//   }, [lessonId]);

//   const fetchLesson = async () => {
//     try {
//       const response = await axios.get(
//         `http://localhost:8000/api/lessons/${lessonId}`,
//         {
//           headers: {
//             Authorization: `Bearer ${authToken}`
//           }
//         }
//       );
//       setLesson(response.data.lesson);
//     } catch (error) {
//       alert("Failed to load lesson");
//       navigate("/instructor/dashboard");
//     }
//   };

//   const fetchSections = async () => {
//   try {
//     setLoading(true);
//     const response = await axios.get(
//       `http://localhost:8000/api/lessons/${lessonId}/sections`,
//       {
//         headers: {
//           Authorization: `Bearer ${authToken}`
//         }
//       }
//     );
//     setSections(response.data.sections || []);
//   } catch (error) {
//     console.error("Error fetching sections:", error);
//     alert("Failed to load sections");
//   } finally {
//     setLoading(false);
//   }
// };


//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value
//     });
//   };

//   const resetForm = () => {
//     setForm({
//       section_title: ""
//     });
//     setEditingSection(null);
//     setShowForm(false);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!form.section_title.trim()) {
//       alert("Please enter a section title");
//       return;
//     }

//     try {
//       if (editingSection) {
//         // UPDATE SECTION
//         await axios.put(
//           `http://localhost:8000/api/sections/${editingSection.section_id}`,
//           form,
//           {
//             headers: {
//               Authorization: `Bearer ${authToken}`,
//               Accept: "application/json"
//             }
//           }
//         );
//         alert("Section updated successfully!");
//       } else {
//         // CREATE SECTION
//         await axios.post(
//           `http://localhost:8000/api/lessons/${lessonId}/sections`,
//           form,
//           {
//             headers: {
//               Authorization: `Bearer ${authToken}`,
//               Accept: "application/json"
//             }
//           }
//         );
//         alert("Section created successfully!");
//       }
//       resetForm();
//       fetchSections();
//     } catch (error) {
//       console.error("Error:", error.response?.data);
//       alert("Failed to save section");
//     }
//   };

//   const handleEdit = (section) => {
//     setEditingSection(section);
//     setForm({
//       section_title: section.section_title
//     });
//     setShowForm(true);
//   };

//   const handleDelete = async (sectionId) => {
//     if (window.confirm("Are you sure you want to delete this section?")) {
//       try {
//         await axios.delete(
//           `http://localhost:8000/api/sections/${sectionId}`,
//           {
//             headers: {
//               Authorization: `Bearer ${authToken}`
//             }
//           }
//         );
//         alert("Section deleted successfully!");
//         fetchSections();
//       } catch (error) {
//         alert("Failed to delete section");
//       }
//     }
//   };

//   if (loading) return <div className="loading">Loading sections...</div>;

//   return (
//     <div className="section-management">
//       {/* HEADER */}
//       <div className="header">
//         <div>
//           <button
//             onClick={() => navigate("/instructor/dashboard")}
//             className="btn btn-back"
//           >
//             ← Back to Courses
//           </button>
//           <h1>📑 Manage Sections</h1>
//           {lesson && (
//             <h2 className="lesson-name">Lesson: {lesson.lesson_title}</h2>
//           )}
//         </div>
//         <button
//           onClick={() => {
//             resetForm();
//             setShowForm(true);
//           }}
//           className="btn btn-primary"
//         >
//           + New Section
//         </button>
//       </div>

//       {/* ADD/EDIT SECTION FORM */}
//       {showForm && (
//         <div className="form-container">
//           <div className="form-card">
//             <h3>{editingSection ? "✏️ Edit Section" : "➕ Add New Section"}</h3>

//             <form onSubmit={handleSubmit}>
//               <div className="form-group">
//                 <label>Section Title *</label>
//                 <input
//                   type="text"
//                   name="section_title"
//                   value={form.section_title}
//                   onChange={handleChange}
//                   placeholder="Enter section title"
//                   required
//                 />
//               </div>

//               <div className="form-buttons">
//                 <button type="submit" className="btn btn-submit">
//                   {editingSection ? "Update Section" : "Create Section"}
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

//       {/* SECTIONS LIST */}
//       <div className="sections-container">
//         <h2 className="section-title">📑 Sections ({sections.length})</h2>

//         {sections.length > 0 ? (
//           <div className="sections-list">
//             {sections.map((section, index) => (
//               <div key={section.section_id} className="section-card">
//                 <div className="section-number">
//                   <span className="badge">{index + 1}</span>
//                 </div>

//                 <div className="section-info">
//                   <h3>{section.section_title}</h3>
//                   <small>Created: {new Date(section.created_at).toLocaleDateString()}</small>
//                 </div>

//                 <div className="section-actions">
//                   <button
//                     onClick={() => handleEdit(section)}
//                     className="btn btn-edit"
//                   >
//                     ✏️ Edit
//                   </button>
//                   <button
//                     onClick={() => handleDelete(section.section_id)}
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
//             <h3>No sections yet</h3>
//             <p>Create your first section to organize your lesson!</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default SectionManagement;

// src/Components/InstructorDashboard/SectionManagement.jsx

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "../../styles/sectionManagement.css";

function SectionManagement() {
  const navigate = useNavigate();
  const { courseId } = useParams();

  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingSection, setEditingSection] = useState(null);

  const [form, setForm] = useState({
    section_title: ""
  });

  const authToken = localStorage.getItem("auth_token");

  useEffect(() => {
    fetchSections();
  }, [courseId]);

  const fetchSections = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `http://localhost:8000/api/courses/${courseId}/sections`,
        {
          headers: {
            Authorization: `Bearer ${authToken}`
          }
        }
      );

      setSections(response.data.sections || []);
    } catch (error) {
      console.error(error);
      alert("Failed to load sections");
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
    setForm({ section_title: "" });
    setEditingSection(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.section_title.trim()) {
      alert("Please enter a section title");
      return;
    }

    try {
      if (editingSection) {
        await axios.put(
          `http://localhost:8000/api/sections/${editingSection.section_id}`,
          form,
          {
            headers: {
              Authorization: `Bearer ${authToken}`
            }
          }
        );
      } else {
        await axios.post(
          `http://localhost:8000/api/courses/${courseId}/sections`,
          form,
          {
            headers: {
              Authorization: `Bearer ${authToken}`
            }
          }
        );
      }

      resetForm();
      fetchSections();
    } catch (error) {
      console.error(error);
      alert("Failed to save section");
    }
  };

  const handleDelete = async (sectionId) => {
    if (window.confirm("Delete this section?")) {
      await axios.delete(
        `http://localhost:8000/api/sections/${sectionId}`,
        {
          headers: {
            Authorization: `Bearer ${authToken}`
          }
        }
      );
      fetchSections();
    }
  };

  if (loading) return <div>Loading sections...</div>;

  return (
    <div className="section-management">
      <div className="header">
        <button
          onClick={() => navigate("/instructor/dashboard")}
          className="btn btn-back"
        >
          ← Back to Courses
        </button>

        <h1>📑 Manage Sections</h1>

        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="btn btn-primary"
        >
          + New Section
        </button>
      </div>

      {showForm && (
  <form onSubmit={handleSubmit} className="flex gap-3 mt-4">
    <input
      type="text"
      name="section_title"
      value={form.section_title}
      onChange={handleChange}
      placeholder="Enter section title"
      className="flex-1 px-4 py-2 border rounded-lg"
      required
    />
    <button
      type="submit"
      className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
    >
      {editingSection ? "Update Section" : "Create Section"}
    </button>
  </form>
)}

      {/* {sections.map((section) => (
        <div key={section.section_id}>
          <h3>{section.section_title}</h3>

          <button
            onClick={() =>
              navigate(`/instructor/section/${section.section_id}/lessons`)
            }
          >
            Manage Lessons
          </button>

          <button onClick={() => handleDelete(section.section_id)}>
            Delete
          </button>
        </div>
      ))} */}

      {sections.map((section) => (
  <div
    key={section.section_id}
    className="bg-white rounded-xl shadow-md p-6 flex justify-between items-center mb-4"
  >
    <div>
      <h3 className="text-lg font-semibold text-gray-800">
        {section.section_title}
      </h3>
    </div>

    <div className="flex gap-3">
      <button
        onClick={() =>
          navigate(`/instructor/section/${section.section_id}/lessons`)
        }
        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
      >
        📖 Manage Lessons
      </button>

      <button onClick={() => navigate(`/instructor/section/${section.section_id}/quiz`) }
       className="px-4 py-2 bg-purple-600 text-white rounded-lg">📝 Manage Quiz</button>
      <button
        onClick={() => handleDelete(section.section_id)}
        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
      >
        🗑 Delete
      </button>
    
    </div>
  </div>
))}
    </div>
  );
}

export default SectionManagement;
