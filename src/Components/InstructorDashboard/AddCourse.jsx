// // src/Components/InstructorDashboard/AddCourse.jsx
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { useEffect } from "react";

// function AddCourse() {
//   const navigate = useNavigate();
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const [form, setForm] = useState({
//     course_title: "",
//     course_description: "",
//     category_id: "",
//     duration_hours: "",
//     languages: ""
//   });

//   const instructorId = localStorage.getItem("instructor_id") || 1;

//   // FETCH CATEGORIES ON LOAD
//   useEffect(() => {
//     fetchCategories();
//   }, []);

//   const fetchCategories = async () => {
//     try {
//       const response = await axios.get("http://localhost:8000/api/categories");
//       setCategories(response.data.categories || []);
//     } catch (error) {
//       alert("Failed to load categories");
//     }
//   };

//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const courseData = {
//         ...form,
//         instructor_id: instructorId,
//         status: "pending"
//       };

//       const response = await axios.post(
//         "http://localhost:8000/api/courses",
//         courseData,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
//             Accept: "application/json"
//           }
//         }
//       );

//       alert("Course created successfully!");
//       navigate("/instructor/dashboard");
//     } catch (error) {
//       console.error("Error:", error.response?.data);
//       alert("Failed to create course");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="form-container">
//       <div className="form-card">
//         <h2>➕ Create New Course</h2>

//         <form onSubmit={handleSubmit}>
//           <div className="form-group">
//             <label>Course Title *</label>
//             <input
//               type="text"
//               name="course_title"
//               value={form.course_title}
//               onChange={handleChange}
//               placeholder="Enter course title"
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label>Description *</label>
//             <textarea
//               name="course_description"
//               value={form.course_description}
//               onChange={handleChange}
//               placeholder="Enter course description"
//               rows="5"
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label>Category *</label>
//             <select
//               name="category_id"
//               value={form.category_id}
//               onChange={handleChange}
//               required
//             >
//               <option value="">Select Category</option>
//               {categories.map((cat) => (
//                 <option key={cat.category_id} value={cat.category_id}>
//                   {cat.category_name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="form-group">
//             <label>Duration (Hours)</label>
//             <input
//               type="number"
//               name="duration_hours"
//               value={form.duration_hours}
//               onChange={handleChange}
//               placeholder="e.g., 10"
//               min="0"
//             />
//           </div>

//           <div className="form-group">
//             <label>Languages</label>
//             <input
//               type="text"
//               name="languages"
//               value={form.languages}
//               onChange={handleChange}
//               placeholder="e.g., English, French, Arabic"
//             />
//           </div>

//           <div className="form-buttons">
//             <button type="submit" className="btn btn-submit" disabled={loading}>
//               {loading ? "Creating..." : "Create Course"}
//             </button>
//             <button
//               type="button"
//               onClick={() => navigate("/instructor/dashboard")}
//               className="btn btn-cancel"
//             >
//               Cancel
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default AddCourse;
// src/Components/InstructorDashboard/AddCourse.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";

function AddCourse() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const [form, setForm] = useState({
    course_title: "",
    course_description: "",
    category_id: "",
    duration_hours: "",
    languages: ""
  });

  const instructorId = localStorage.getItem("instructor_id") || 1;

  // FETCH CATEGORIES ON LOAD
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/categories");
      setCategories(response.data.categories || []);
    } catch (error) {
      alert("Failed to load categories");
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // HANDLE IMAGE FILE CHANGE
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Create FormData to handle file upload
      const data = new FormData();
      data.append("course_title", form.course_title);
      data.append("course_description", form.course_description);
      data.append("category_id", form.category_id);
      data.append("instructor_id", instructorId);
      data.append("duration_hours", form.duration_hours || null);
      data.append("languages", form.languages);
      data.append("status", "pending");

      // REQUIRED: Add image if selected
      if (image) {
        data.append("image", image);
      }

      const response = await axios.post(
        "http://localhost:8000/api/courses",
        data,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
            Accept: "application/json",
            "Content-Type": "multipart/form-data"
          }
        }
      );

      alert("Course created successfully!");
      navigate("/instructor/dashboard");
    } catch (error) {
      console.error("Error:", error.response?.data);
      alert("Failed to create course: " + (error.response?.data?.message || "Unknown error"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2>➕ Create New Course</h2>

        <form onSubmit={handleSubmit} encType="multipart/form-data">
          <div className="form-group">
            <label>Course Title *</label>
            <input
              type="text"
              name="course_title"
              value={form.course_title}
              onChange={handleChange}
              placeholder="Enter course title"
              required
            />
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              name="course_description"
              value={form.course_description}
              onChange={handleChange}
              placeholder="Enter course description"
              rows="5"
              required
            />
          </div>

          <div className="form-group">
            <label>Category *</label>
            <select
              name="category_id"
              value={form.category_id}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat.category_id} value={cat.category_id}>
                  {cat.category_name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Duration (Hours)</label>
            <input
              type="number"
              name="duration_hours"
              value={form.duration_hours}
              onChange={handleChange}
              placeholder="e.g., 10"
              min="0"
            />
          </div>

          <div className="form-group">
            <label>Languages</label>
            <input
              type="text"
              name="languages"
              value={form.languages}
              onChange={handleChange}
              placeholder="e.g., English, French, Arabic"
            />
          </div>

          {/* IMAGE UPLOAD */}
          <div className="form-group">
            <label>Course Image</label>
            <input
              type="file"
              onChange={handleImageChange}
              accept="image/jpeg,image/jpg,image/png"
            />
            <small>Accepted formats: JPG, JPEG, PNG (Max 5MB)</small>
            
            {/* IMAGE PREVIEW */}
            {imagePreview && (
              <div className="image-preview">
                <img src={imagePreview} alt="Course preview" style={{ maxWidth: "200px", marginTop: "10px" }} />
              </div>
            )}
          </div>

          <div className="form-buttons">
            <button type="submit" className="btn btn-submit" disabled={loading}>
              {loading ? "Creating..." : "Create Course"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/instructor/dashboard")}
              className="btn btn-cancel"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddCourse;
