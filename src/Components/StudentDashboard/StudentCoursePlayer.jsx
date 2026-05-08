// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";

// function StudentCoursePlayer() {
//   const { courseId } = useParams();
//   const [course, setCourse] = useState(null);
//   const [activeLesson, setActiveLesson] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchCourse();
//   }, []);

//   const fetchCourse = async () => {
//     const response = await axios.get(
//       `http://localhost:8000/api/student/course/${courseId}`
//     );

//     setCourse(response.data.course);

//     // Automatically open first lesson
//     if (response.data.course.sections.length > 0) {
//       const firstSection = response.data.course.sections[0];
//       if (firstSection.lessons.length > 0) {
//         setActiveLesson(firstSection.lessons[0]);
//       }
//     }
//   };

//   if (!course) return <div>Loading...</div>;

//   return (
//     <div className="flex h-screen">

//       {/* LEFT SIDE - Sections + Lessons */}
//       <div className="w-1/4 bg-gray-100 p-4 overflow-y-auto">

//         {course.sections.map((section) => (
//           <div key={section.section_id} className="mb-6">

//             <h3 className="font-bold mb-2">
//               {section.section_title}
//             </h3>
//             {section.quiz && (
//   <button
//     onClick={() => navigate(`/student/quiz/${section.quiz.quiz_id}`)}
//     className="bg-purple-600 text-white px-4 py-2 rounded mt-4"
//   >
//     📝 Take Quiz
//   </button>
// )}

//             {section.lessons.map((lesson) => (
//               <div
//                 key={lesson.lesson_id}
//                 onClick={() => setActiveLesson(lesson)}
//                 className={`p-2 rounded cursor-pointer ${
//                   activeLesson?.lesson_id === lesson.lesson_id
//                     ? "bg-[#130364] text-white"
//                     : "hover:bg-gray-200"
//                 }`}
//               >
//                 {lesson.lesson_title}
//               </div>
//             ))}

//           </div>
//         ))}

//       </div>

//       {/* RIGHT SIDE - Content */}
//       <div className="flex-1 p-8 overflow-y-auto">

//         {activeLesson ? (
//           <>
//             <h2 className="text-2xl font-bold mb-4">
//               {activeLesson.lesson_title}
//             </h2>

//             {activeLesson.type === "text" && (
//               <p>{activeLesson.text_content}</p>
//             )}

//             {activeLesson.type === "video" && (
//               <iframe
//                 src={activeLesson.video_url}
//                 className="w-full h-[400px]"
//                 title="Video"
//                 allowFullScreen
//               />
//             )}

//             {activeLesson.type === "pdf" && (
//               <a
//                 href={activeLesson.pdf_url}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="text-blue-600 underline"
//               >
//                 View PDF
//               </a>
//             )}
//           </>
//         ) : (
//           <p>Select a lesson to start learning.</p>
//         )}

//       </div>

//     </div>
//   );
// }

// export default StudentCoursePlayer;

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function StudentCoursePlayer() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [activeLesson, setActiveLesson] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCourse();
  }, []);

  const fetchCourse = async () => {
    const response = await axios.get(
      `http://localhost:8000/api/student/course/${courseId}`
    );

    setCourse(response.data.course);

    if (response.data.course.sections.length > 0) {
      const firstSection = response.data.course.sections[0];
      if (firstSection.lessons.length > 0) {
        setActiveLesson(firstSection.lessons[0]);
      }
    }
  };

  // NEXT LESSON
  const goToNextLesson = () => {
    for (let section of course.sections) {
      for (let i = 0; i < section.lessons.length; i++) {
        if (section.lessons[i].lesson_id === activeLesson.lesson_id) {
          if (section.lessons[i + 1]) {
            setActiveLesson(section.lessons[i + 1]);
            return;
          }
        }
      }
    }
  };

  // YOUTUBE EMBED
  const getYouTubeEmbed = (url) => {
    if (!url) return "";
    const videoId = url.split("v=")[1]?.split("&")[0];
    return `https://www.youtube.com/embed/${videoId}`;
  };

  if (!course) return <div className="p-10">Loading...</div>;

  return (
    <div className="flex h-screen bg-[#F9FAFB]">

      {/* SIDEBAR */}
      <div className="w-1/4 bg-white border-r p-5 overflow-y-auto shadow-sm">

        {course.sections.map((section) => (
          <div key={section.section_id} className="mb-6">

            <h3 className="font-semibold text-[#16476A] mb-3">
              {section.section_title}
            </h3>

            {section.lessons.map((lesson) => (
              <div
                key={lesson.lesson_id}
                onClick={() => setActiveLesson(lesson)}
                className={`p-3 rounded-lg cursor-pointer text-sm transition-all duration-200 ${
                  activeLesson?.lesson_id === lesson.lesson_id
                    ? "bg-[#16476A] text-white shadow"
                    : "hover:bg-[#E5EEE4] hover:translate-x-1"
                }`}
              >
                {lesson.lesson_title}
              </div>
            ))}

            {/* QUIZ */}
            {section.quiz && (
              <button
                onClick={() =>
                  navigate(`/student/quiz/${section.quiz.quiz_id}`)
                }
                className="mt-3 w-full bg-[#4C8CE4] text-white py-2 rounded-lg text-sm hover:bg-[#3b73c0] transition transform hover:-translate-y-0.5 shadow hover:shadow-md"
              >
                📝 Take Quiz
              </button>
            )}
          </div>
        ))}
      </div>

      {/* CONTENT */}
      <div className="flex-1 p-10 overflow-y-auto">

        {activeLesson ? (
          <div className="max-w-4xl mx-auto space-y-6">

            {/* TITLE */}
            <div className="bg-[#16476A] text-white px-6 py-4 rounded-xl shadow-md transition hover:shadow-lg">
              <h2 className="text-xl font-semibold">
                {activeLesson.lesson_title}
              </h2>
            </div>

            {/* TEXT */}
            {activeLesson.type === "text" && (
              <div className="bg-[#FFFCFB] p-6 rounded-xl shadow-sm leading-relaxed text-gray-700 transition hover:shadow-md">
                {activeLesson.text_content}
              </div>
            )}

            {/* VIDEO */}
            {activeLesson.type === "video" && (
              <div className="bg-[#FFFCFB] p-4 rounded-xl shadow-sm transition hover:shadow-md">
                <iframe
                  src={getYouTubeEmbed(activeLesson.video_url)}
                  className="w-full h-[400px] rounded-lg"
                  title="Video"
                  allowFullScreen
                />
              </div>
            )}

            {/* PDF */}
            {activeLesson.type === "pdf" && (
              <div className="bg-[#FFFCFB] p-6 rounded-xl shadow-sm text-center transition hover:shadow-md">
                <p className="mb-4 text-gray-600">
                  📄 This lesson contains a PDF file
                </p>

                <a
                  href={activeLesson.pdf_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[#16476A] text-white px-5 py-2 rounded-lg hover:bg-[#0f2f47] transition transform hover:-translate-y-0.5"
                >
                  Open PDF
                </a>
              </div>
            )}

            {/* NEXT BUTTON */}
            <div className="flex justify-end pt-4">
              <button
                onClick={goToNextLesson}
                className="bg-[#16476A] text-white px-6 py-2 rounded-lg shadow hover:shadow-lg transition transform hover:-translate-y-0.5 hover:bg-[#0f2f47]"
              >
                Mark as Done & Next →
              </button>
            </div>

          </div>
        ) : (
          <p className="text-gray-500">Select a lesson to start learning.</p>
        )}

      </div>
    </div>
  );
}

export default StudentCoursePlayer;