// import { getInitials } from "../../utils/user";

// const WelcomeBanner = () => {
//   // ✅ READ REAL USER
//   const user = JSON.parse(localStorage.getItem("user"));
//   const fullName = user?.full_name || "Student";

//   return (
//     <div className="mb-10">

//       {/* TOP LINE */}
//       <div className="flex items-center gap-4 mb-6">
//         <div className="w-12 h-12 bg-black text-white rounded-full
//                         flex items-center justify-center text-lg font-semibold">
//           {getInitials(fullName)}
//         </div>

//         <div>
//           <h2 className="text-xl font-semibold">
//             Welcome back, {fullName}
//           </h2>
//           <button className="text-sm text-purple-600 hover:underline">
//             Add occupation and interests
//           </button>
//         </div>

       
//       </div>
//        <h3 className="text-xl font-semibold mt-10 mb-4">💬 Recent Discussions</h3>

//       {/* MAIN BANNER */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center
//                       bg-gray-100 rounded-xl p-6">

//         {/* LEFT: QUOTE */}
//         <div className="bg-white rounded-xl p-6 shadow-sm max-w-md">
//           <h3 className="text-2xl font-bold mb-3">
//             Learning that goes beyond knowledge
//           </h3>
//           <p className="text-gray-600">
//             Skills that shape your present and build your future.
//             Start learning with purpose.
//           </p>
//         </div>

//         {/* RIGHT: IMAGE */}
//         <div className="flex justify-center">
//           <img
//             src="/learning.png"
//             alt="Learning illustration"
//             className="max-h-64 object-contain"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WelcomeBanner;

import { getInitials } from "../../utils/user";
import { useState } from "react";

const WelcomeBanner = ({ recentMessages = [] }) => {
  // READ REAL USER
  const user = JSON.parse(localStorage.getItem("user"));
  const fullName = user?.full_name || "Student";
  const [profileOpen, setProfileOpen] = useState(false);
  const [occupation, setOccupation] = useState("");
  const [interests, setInterests] = useState([]);
  const preferences = JSON.parse(localStorage.getItem("studentPreferences") || "{}");

  return (


    
    <div className="mb-10">

      {/* TOP LINE */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 bg-black text-white rounded-full
                        flex items-center justify-center text-lg font-semibold">
          {getInitials(fullName)}
        </div>

        <div>
          {/* <h2 className="text-xl font-semibold">
            Welcome back, {fullName}
          </h2>
          <button onClick={() => setProfileOpen(true)}
          className="text-sm text-purple-600 hover:underline">
          Add occupation and interests
          </button> */}
          <h2 className="text-xl font-semibold">Welcome back, {fullName}</h2>
{preferences.occupation && ( <p className="text-sm text-gray-500">{preferences.occupation}</p>)}

<button onClick={() => setProfileOpen(true)}
          className="text-sm text-purple-600 hover:underline">
          Add occupation and interests
          </button>

{preferences.interests?.length > 0 && (
  <p className="text-xs text-black-600 mt-1">
    <b>Interested in:</b> {preferences.interests.join(", ")}
  </p>
)}
        </div>
      </div>

      {/* MAIN GRID: LEFT BANNER + RIGHT DISCUSSIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

        {/* LEFT SIDE (Banner) */}
        <div className="lg:col-span-2 bg-gray-100 rounded-xl p-6">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">

            {/* TEXT CARD */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-2xl font-bold mb-3">
                Learning that goes beyond knowledge
              </h3>
              <p className="text-gray-600">
                Skills that shape your present and build your future.
                Start learning with purpose.
              </p>
            </div>

            {/* IMAGE */}
            <div className="flex justify-center">
              <img
                src="/learning.png"
                alt="Learning illustration"
                className="max-h-64 object-contain"
              />
            </div>

          </div>
        </div>

        {/* RIGHT SIDE (Recent Discussions Panel) */}
        {/* RIGHT SIDE (Recent Discussions Panel) */}
<div className="bg-white rounded-xl p-6 shadow-sm">

  <div className="flex items-center justify-between mb-4">
    <h3 className="text-lg font-semibold">
      💬 Recent Discussions
    </h3>

    <button
      onClick={() => window.location.href = "/student/messages"}
      className="text-sm px-3 py-1 rounded-md bg-sky-100 text-sky-600 hover:bg-sky-200 transition"
    >
      View All
    </button>
  </div>

  {recentMessages.length === 0 ? (
    <p className="text-sm text-gray-500">
      No recent messages.
    </p>
  ) : (
    <div className="space-y-4">
      {recentMessages.map((msg) => (
        <div
          key={msg.discussion_id}
          className="border-b pb-3 last:border-none cursor-pointer hover:bg-gray-50 rounded-md p-2 transition"
          onClick={() => {
            if (msg.section_id) {
              window.location.href = `/student/section/${msg.section_id}/discussion`;
            } else {
              window.location.href = `/student/course/${msg.course_id}`;
            }
          }}
        >
          <p className="text-sm font-semibold">
            Instructor replied
          </p>
          <p className="text-xs text-gray-500 truncate">
            {msg.content}
          </p>
          <p className="text-xs text-gray-400 mt-1">
            {new Date(msg.created_at).toLocaleDateString()}
          </p>
        </div>
      ))}
    </div>
  )}

</div>

      </div>

    {profileOpen && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-lg">

      <h3 className="text-lg font-semibold mb-4">
        Personalize Your Experience
      </h3>

      {/* Occupation */}
      <div className="mb-4">
        <label className="block text-sm mb-2">
          Occupation
        </label>
        <input
          type="text"
          value={occupation}
          onChange={(e) => setOccupation(e.target.value)}
          placeholder="e.g. Web Developer"
          className="w-full border rounded-md px-4 py-2"
        />
      </div>

      {/* Interests */}
      <div className="mb-4">
        <label className="block text-sm mb-2">
          Interests
        </label>

        <div className="flex flex-wrap gap-2">
          {[
            "Web Development",
            "Data Science",
            "Design",
            "Marketing",
            "Business"
          ].map((item) => (
            <button
              key={item}
              onClick={() =>
                setInterests((prev) =>
                  prev.includes(item)
                    ? prev.filter((i) => i !== item)
                    : [...prev, item]
                )
              }
              className={`px-3 py-1 rounded-full text-sm border ${
                interests.includes(item)
                  ? "bg-purple-600 text-white"
                  : "bg-gray-100"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3">
        <button
          onClick={() => setProfileOpen(false)}
          className="px-4 py-2 border rounded-md"
        >
          Cancel
        </button>

        <button
          onClick={() => {
            localStorage.setItem(
              "studentPreferences",
              JSON.stringify({ occupation, interests })
            );
            setProfileOpen(false);
          }}
          className="px-4 py-2 bg-purple-600 text-white rounded-md"
        >
          Save
        </button>
      </div>

    </div>
  </div>
)}

    </div>
  );
};

export default WelcomeBanner;
