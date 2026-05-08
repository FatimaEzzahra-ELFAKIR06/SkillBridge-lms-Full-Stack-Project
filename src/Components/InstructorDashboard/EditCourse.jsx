// // src/Components/InstructorDashboard/EditCourse.jsx
// import { useState, useEffect } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import axios from "axios";

// function EditCourse() {
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [form, setForm] = useState({
//     course_title: "",
//     course_description: "",
//     category_id: "",
//     duration_hours: "",
//     languages: ""
//   });

//   // FETCH COURSE AND CATEGORIES ON LOAD
//   useEffect(() => {
//     fetchCourse();
//     fetchCategories();
//   }, [id]);

//   const fetchCourse = async () => {
//     try {
//       const response = await axios.get(
//         `http://localhost:8000/api/courses/${id}`,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("auth_token")}`
//           }
//         }
//       );
//       const course = response.data.course;
//       setForm({
//         course_title: course.course_title,
//         course_description: course.course_description,
//         category_id: course.category_id,
//         duration_hours: course.duration_hours || "",
//         languages: course.languages || ""
//       });
//     } catch (error) {
//       alert("Failed to load course");
//       navigate("/instructor/dashboard");
//     } finally {
//       setLoading(false);
//     }
//   };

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
//       await axios.put(
//         `http://localhost:8000/api/courses/${id}`,
//         form,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
//             Accept: "application/json"
//           }
//         }
//       );

//       alert("Course updated successfully!");
//       navigate("/instructor/dashboard");
//     } catch (error) {
//       console.error("Error:", error.response?.data);
//       alert("Failed to update course");
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) return <div className="loading">Loading course...</div>;

//   return (
//     <div className="form-container">
//       <div className="form-card">
//         <h2>✏️ Edit Course</h2>

//         <form onSubmit={handleSubmit}>
//           <div className="form-group">
//             <label>Course Title *</label>
//             <input
//               type="text"
//               name="course_title"
//               value={form.course_title}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label>Description *</label>
//             <textarea
//               name="course_description"
//               value={form.course_description}
//               onChange={handleChange}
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
//             />
//           </div>

//           <div className="form-buttons">
//             <button type="submit" className="btn btn-submit" disabled={loading}>
//               {loading ? "Updating..." : "Update Course"}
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

// export default EditCourse;
// src/Components/InstructorDashboard/EditCourse.jsx

import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function EditCourse() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [currentImage, setCurrentImage] = useState(null);

  const [form, setForm] = useState({
    course_title: "",
    course_description: "",
    category_id: "",
    duration_hours: "",
    languages: ""
  });

  // FETCH COURSE AND CATEGORIES ON LOAD
  useEffect(() => {
    fetchCourse();
    fetchCategories();
  }, [id]);

  const fetchCourse = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8000/api/courses/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("auth_token")}`
          }
        }
      );
      const course = response.data.course;
      setForm({
        course_title: course.course_title,
        course_description: course.course_description,
        category_id: course.category_id,
        duration_hours: course.duration_hours || "",
        languages: course.languages || ""
      });
      // Store current image if exists
      if (course.image) {
        setCurrentImage(course.image);
        setImagePreview(`http://localhost:8000/courses/${course.image}`);
      }
    } catch (error) {
      alert("Failed to load course");
      navigate("/instructor/dashboard");
    } finally {
      setLoading(false);
    }
  };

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

  // HANDLE NEW IMAGE FILE CHANGE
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

  // REMOVE IMAGE
  const handleRemoveImage = () => {
    setImage(null);
    setImagePreview(null);
    setCurrentImage(null);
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
      data.append("duration_hours", form.duration_hours || null);
      data.append("languages", form.languages);

      // Add new image if selected
      if (image) {
        data.append("image", image);
      }

      data.append("_method", "PUT");

await axios.post(
  `http://localhost:8000/api/courses/${id}`,
  data,

        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
            Accept: "application/json",
            "Content-Type": "multipart/form-data"
          }
        }
      );

      alert("Course updated successfully!");
      navigate("/instructor/dashboard");
    } catch (error) {
      console.error("Error:", error.response?.data);
      alert("Failed to update course: " + (error.response?.data?.message || "Unknown error"));
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading course...</div>;

  return (
    <div className="form-container">
      <div className="form-card">
        <h2>✏️ Edit Course</h2>

        <form onSubmit={handleSubmit} encType="multipart/form-data">
          <div className="form-group">
            <label>Course Title *</label>
            <input
              type="text"
              name="course_title"
              value={form.course_title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              name="course_description"
              value={form.course_description}
              onChange={handleChange}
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
            />
          </div>

          {/* IMAGE UPLOAD */}
          <div className="form-group">
            <label>Course Image</label>
            
            {/* CURRENT IMAGE */}
            {imagePreview && (
              <div className="image-preview">
                <img src={imagePreview} alt="Course" style={{ maxWidth: "200px", marginBottom: "10px" }} />
                {image && (
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="btn btn-small"
                    style={{ marginLeft: "10px", background: "#dc3545" }}
                  >
                    Remove Image
                  </button>
                )}
              </div>
            )}

            {/* FILE INPUT */}
            <input
              type="file"
              onChange={handleImageChange}
              accept="image/jpeg,image/jpg,image/png"
            />
            <small>Accepted formats: JPG, JPEG, PNG (Max 5MB)</small>
          </div>

          <div className="form-buttons">
            <button type="submit" className="btn btn-submit" disabled={loading}>
              {loading ? "Updating..." : "Update Course"}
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

export default EditCourse;