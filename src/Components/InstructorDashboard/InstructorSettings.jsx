// import { useState, useEffect } from "react";
// import axios from "axios";

// function InstructorSettings() {
//   const instructorId = localStorage.getItem("instructor_id");

//   const [formData, setFormData] = useState({
//     full_name: "",
//     bio: "",
//     expertise: "",
//     language: "English",
//     avatar: null
//   });

//   useEffect(() => {
//     axios.get(`http://localhost:8000/api/instructor/profile/${instructorId}`)
//       .then(res => {
//         setFormData(res.data);
//       });
//   }, []);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleFileChange = (e) => {
//     setFormData({
//       ...formData,
//       avatar: e.target.files[0]
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const data = new FormData();
//     data.append("full_name", formData.full_name);
//     data.append("bio", formData.bio);
//     data.append("expertise", formData.expertise);
//     data.append("language", formData.language);
//     if (formData.avatar) {
//       data.append("avatar", formData.avatar);
//     }

//     await axios.post(
//       `http://localhost:8000/api/instructor/profile/${instructorId}`,
//       data
//     );

//     alert("Profile updated successfully");
//   };

//   const handleLogout = () => {
//     localStorage.clear();
//     window.location.href = "/login";
//   };

//   return (
//     <div className="settings-container">
//       <h2>Instructor Settings</h2>

//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           name="full_name"
//           placeholder="Full Name"
//           value={formData.full_name}
//           onChange={handleChange}
//         />

//         <textarea
//           name="bio"
//           placeholder="Bio"
//           value={formData.bio}
//           onChange={handleChange}
//         />

//         <input
//           type="text"
//           name="expertise"
//           placeholder="Expertise"
//           value={formData.expertise}
//           onChange={handleChange}
//         />

//         <select
//           name="language"
//           value={formData.language}
//           onChange={handleChange}
//         >
//           <option>English</option>
//           <option>French</option>
//           <option>Arabic</option>
//         </select>

//         <input type="file" onChange={handleFileChange} />

//         <button type="submit">Save Changes</button>
//       </form>

//       <button className="logout-btn" onClick={handleLogout}>
//         Logout
//       </button>
//     </div>
//   );
// }

// export default InstructorSettings;
import { useState, useEffect } from "react";
import axios from "axios";
import "../../styles/InstructorSettings.css";

function InstructorSettings() {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const instructorId = localStorage.getItem("instructor_id");
  const token = localStorage.getItem("auth_token");

  const [formData, setFormData] = useState({
    full_name: "",
    bio: "",
    expertise: "",
    avatar: null
  });

  const [preview, setPreview] = useState(null);
  const [activeTab, setActiveTab] = useState("profile");

  // 🔹 Fetch instructor data
  useEffect(() => {
    axios.get(
      `http://localhost:8000/api/instructor/profile/${instructorId}`,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    )
    .then(res => {
      setFormData({
        ...res.data,
        avatar: null
      });

      if (
          res.data.avatar &&
          res.data.avatar.startsWith("avatars/")
        ) {
          setPreview(
            `http://localhost:8000/storage/${res.data.avatar}`
          );
        }
    });
  }, []);

  // 🔹 Handle input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, avatar: file });
    setPreview(URL.createObjectURL(file));
  };

  // 🔹 Save to DB
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("full_name", formData.full_name);
    data.append("bio", formData.bio);
    data.append("expertise", formData.expertise);
   

    if (formData.avatar) {
      data.append("avatar", formData.avatar);
    }

    const res = await axios.post(
      `http://localhost:8000/api/instructor/profile/${instructorId}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data"
        }
      }
    );

    // 🔹 Update localStorage instantly
    localStorage.setItem("user", JSON.stringify(res.data.instructor));

    alert("Profile updated successfully ✅");
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  // 🔹 Dynamic initials
  const getInitials = () => {
    if (!formData.full_name) return "";
    return formData.full_name
      .split(" ")
      .map(name => name[0])
      .join("")
      .toUpperCase();
  };

  return (
    <div className="settings-wrapper">

      {/* LEFT SIDEBAR */}
      <div className="settings-sidebar">
        <div className="profile-mini">

          {preview ? (
            <img src={preview} className="avatar-img" />
          ) : (
            <div className="avatar-circle">
              {getInitials()}
            </div>
          )}

          <h4>{formData.full_name}</h4>
        </div>

        <ul>
          <li
            className={activeTab === "profile" ? "active" : ""}
            onClick={() => setActiveTab("profile")}
          >
            Profile
          </li>

          <li
            className={activeTab === "photo" ? "active" : ""}
            onClick={() => setActiveTab("photo")}
          >
            Photo
          </li>

          <li onClick={() => window.location.href = "/instructor/dashboard"}>
              ⬅ Back to Dashboard
            </li>

          <li className="logout" onClick={handleLogout}>
            Logout
          </li>
        </ul>
      </div>

      {/* RIGHT SIDE */}
      <div className="settings-content">

        {activeTab === "profile" && (
          <div className="settings-card">
            <h2>Profile Information</h2>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Bio</label>
                <textarea
                  name="bio"
                  value={formData.bio || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Expertise</label>
                <input
                  type="text"
                  name="expertise"
                  value={formData.expertise || ""}
                  onChange={handleChange}
                />
              </div>

              {/* <div className="form-group">
                <label>Language</label>
                <select
                  name="language"
                  value={formData.language || "English"}
                  onChange={handleChange}
                >
                  <option>English</option>
                  <option>French</option>
                  <option>Arabic</option>
                </select>
              </div> */}

              <button className="save-btn">
                Save Changes
              </button>
            </form>
          </div>
        )}

        {activeTab === "photo" && (
  <div className="settings-card">
    <h2>Profile Photo</h2>

    <div className="photo-preview">
      {preview ? (
        <img src={preview} className="big-avatar-img" />
      ) : (
        <div className="big-avatar">
          {getInitials()}
        </div>
      )}
    </div>

    <form onSubmit={handleSubmit}>
      <input type="file" onChange={handleFileChange} />

      <button type="submit" className="save-btn">
        Save Photo
      </button>
    </form>
  </div>
)}

      </div>
    </div>
  );
}

export default InstructorSettings;