// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";
// import ReviewForm from "../ReviewForm";
// import ReviewsList from "../ReviewsList";
// import CourseDiscussionPanel from "../CourseDiscussionPanel"; 



// function StudentCourseDetails() {
//     const navigate = useNavigate();

//   const { courseId } = useParams();
//   const [course, setCourse] = useState(null);
//   const [sectionsCount, setSectionsCount] = useState(0);
//   const [enrolled, setEnrolled] = useState(false);
//   const authToken = localStorage.getItem("token");
//   const studentId = localStorage.getItem("student_id");
//   const [finalAccess, setFinalAccess] = useState(null);
//   // Inside your component:
// const [refreshReviews, setRefreshReviews] = useState(0);





  
// const checkFinalAccess = async () => {

//   try {

//     const authToken = localStorage.getItem("token");

//     const res = await axios.get(
//       `http://localhost:8000/api/course/${courseId}/final-quiz-access`,
//       {
//         headers: {
//           Authorization: `Bearer ${authToken}`,
//           Accept: "application/json"
//         }
//       }
//     );

//     setFinalAccess(res.data);

//   } catch (error) {

//     console.error("Final quiz access error:", error);

//   }

// };
//   useEffect(() => {
//     fetchCourse();
//     checkFinalAccess();
//   }, [courseId]);

//   const fetchCourse = async () => {
//     const response = await axios.get(
//       `http://localhost:8000/api/student/course/${courseId}`
//     );

//     setCourse(response.data.course);
//     setSectionsCount(response.data.sections_count);

//     checkEnrollment(response.data.course);
//   };

//   const checkEnrollment = (courseData) => {
//   const isEnrolled = courseData.enrollments?.some(
//     (e) => e.student_id == studentId
//   );
//   setEnrolled(isEnrolled);
// };

// const handleEnroll = async () => {
//   try {
//     await axios.post("http://localhost:8000/api/student/enroll", {
//       student_id: studentId,
//       course_id: courseId
//     });

//     setEnrolled(true);
//     window.location.href = `/student/course/${courseId}/learn`;

//   } catch (error) {

//     if (error.response?.data?.message === "Already enrolled") {
//       window.location.href = `/student/course/${courseId}/learn`;
//     } else {
//       alert("Enrollment failed");
//     }
//   }
// };




//   if (!course) return <div>Loading...</div>;

//   return (
//     <div className="px-10 py-8 max-w-4xl">

//       {/* CATEGORY BADGE */}
//       <span className="inline-block bg-[#130364] text-white px-4 py-1 rounded-full text-sm mb-4">
//         {course.category?.category_name}
//       </span>

//       <img
//         src={`http://localhost:8000/courses/${course.image}`}
//         alt={course.course_title}
//         className="w-full rounded-2xl mb-6"
//       />

//       <h2 className="text-3xl font-bold mb-4">
//         {course.course_title}
//       </h2>

//       <p className="text-gray-700 mb-6">
//         {course.course_description}
//       </p>

//       {/* META INFO */}
//       <div className="flex gap-6 text-sm text-gray-700 mb-6">

//         <span>👩‍🏫 {course.instructor?.full_name}</span>

//         <span>📚 {course.lessons_count} Lessons</span>

//         <span>🧩 {sectionsCount} Sections</span>

//         <span>⏱ {course.duration_hours} hrs</span>

//       </div>

//       {/* ENROLL BUTTON */}
//       {!enrolled ? (
//   <button
//     onClick={handleEnroll}
//     className="bg-[#130364] text-white px-6 py-3 rounded-xl text-lg"
//   >
//     Enroll Now
//   </button>
// ) : (
//   <button
//     onClick={() => navigate(`/student/course/${courseId}/learn`)}
//     className="bg-green-600 text-white px-6 py-3 rounded-xl text-lg"
//   >
//     Go to Course
//   </button>
// )}
// {finalAccess === null ? (
//   <div className="text-gray-500">Checking quiz progress...</div>

// ) : finalAccess.allowed ? (

//   <button
//     onClick={() => navigate(`/student/quiz/${finalAccess.final_quiz_id}`)}
//     className="bg-purple-600 text-white px-6 py-2 rounded"
//   >
//     Take Final Quiz
//   </button>

// ) : (

//   <div className="bg-gray-100 p-4 rounded">
//     🔒 Final Quiz Locked

//     <p>
//       Pass all quizzes first
//       ({finalAccess.passed}/{finalAccess.total})
//     </p>
//   </div>

// )}


// <div className="mt-10 max-w-3xl mx-auto">
//   <h2 className="text-xl font-semibold text-[#130364] mb-6">Student Reviews</h2>

//   {/* Show form only if enrolled */}
//   {enrolled && (
//     <div className="mb-8">
//       <ReviewForm
//         courseId={courseId}
//         onReviewAdded={() => setRefreshReviews(r => r + 1)}
//       />
//     </div>
//   )}

//   <ReviewsList key={refreshReviews} courseId={courseId} />
// </div>

// <div className="mt-10 max-w-3xl mx-auto">
//   <h2 className="text-xl font-semibold text-[#130364] mb-4">Course Discussion</h2>
//   <CourseDiscussionPanel courseId={courseId} />
// </div>


//     </div>
//   );
  
// }

// export default StudentCourseDetails;


// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";
// import ReviewForm from "../ReviewForm";
// import ReviewsList from "../ReviewsList";
// import CourseDiscussionPanel from "../CourseDiscussionPanel";

// function StudentCourseDetails() {
//   const navigate = useNavigate();
//   const { courseId } = useParams();

//   const [course, setCourse] = useState(null);
//   const [sectionsCount, setSectionsCount] = useState(0);
//   const [enrolled, setEnrolled] = useState(false);
//   const studentId = localStorage.getItem("student_id");
//   const [finalAccess, setFinalAccess] = useState(null);
//   const [refreshReviews, setRefreshReviews] = useState(0);

//   const checkFinalAccess = async () => {
//     try {
//       const authToken = localStorage.getItem("token");

//       const res = await axios.get(
//         `http://localhost:8000/api/course/${courseId}/final-quiz-access`,
//         {
//           headers: {
//             Authorization: `Bearer ${authToken}`,
//             Accept: "application/json",
//           },
//         }
//       );

//       setFinalAccess(res.data);
//     } catch (error) {
//       console.error("Final quiz access error:", error);
//     }
//   };

//   useEffect(() => {
//     fetchCourse();
//     checkFinalAccess();
//   }, [courseId]);

//   const fetchCourse = async () => {
//     const response = await axios.get(
//       `http://localhost:8000/api/student/course/${courseId}`
//     );

//     setCourse(response.data.course);
//     setSectionsCount(response.data.sections_count);

//     checkEnrollment(response.data.course);
//   };

//   const checkEnrollment = (courseData) => {
//     const isEnrolled = courseData.enrollments?.some(
//       (e) => e.student_id == studentId
//     );
//     setEnrolled(isEnrolled);
//   };

//   const handleEnroll = async () => {
//     try {
//       await axios.post("http://localhost:8000/api/student/enroll", {
//         student_id: studentId,
//         course_id: courseId,
//       });

//       setEnrolled(true);
//       window.location.href = `/student/course/${courseId}/learn`;
//     } catch (error) {
//       if (error.response?.data?.message === "Already enrolled") {
//         window.location.href = `/student/course/${courseId}/learn`;
//       } else {
//         alert("Enrollment failed");
//       }
//     }
//   };

//   if (!course) return <div className="p-10">Loading...</div>;

//   return (
//     <div className="px-6 py-10 max-w-6xl mx-auto space-y-10 bg-[#F9FAFB]">

//       {/* HEADER */}
//       <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200 transition hover:shadow-md">

//         <div className="grid md:grid-cols-2 gap-8 items-center bg-[#FFF8EC] rounded-xl p-6">

//           {/* IMAGE */}
//           <div className="overflow-hidden rounded-xl">
//             <img
//               src={`http://localhost:8000/courses/${course.image}`}
//               alt={course.course_title}
//               className="w-full h-[260px] object-cover rounded-xl shadow-sm transform transition duration-300 hover:scale-105"
//             />
//           </div>

//           {/* INFO */}
//           <div className="space-y-4">

//             <span className="inline-block bg-white text-[#130364] px-3 py-1 rounded-full text-xs font-medium shadow-sm">
//               {course.category?.category_name}
//             </span>

//             <h2 className="text-2xl font-bold text-[#130364]">
//               {course.course_title}
//             </h2>

//             <p className="text-gray-600 text-sm leading-relaxed">
//               {course.course_description}
//             </p>

//             {/* META */}
//             <div className="flex flex-wrap gap-4 text-sm text-gray-600">
//               <span>👩‍🏫 {course.instructor?.full_name}</span>
//               <span>📚 {course.lessons_count} Lessons</span>
//               <span>🧩 {sectionsCount} Sections</span>
//               <span>⏱ {course.duration_hours} hrs</span>
//             </div>

//             {/* BUTTONS */}
//             <div className="flex flex-wrap gap-3 pt-3">

//               {!enrolled ? (
//                 <button
//                   onClick={handleEnroll}
//                   className="bg-[#130364] text-white px-5 py-2 rounded-lg text-sm shadow transition transform hover:-translate-y-0.5 hover:shadow-lg hover:opacity-90"
//                 >
//                   Enroll Now
//                 </button>
//               ) : (
//                 <button
//                   onClick={() =>
//                     navigate(`/student/course/${courseId}/learn`)
//                   }
//                   className="bg-white text-[#130364] border border-[#130364] px-5 py-2 rounded-lg text-sm font-medium shadow-sm transition hover:bg-[#130364] hover:text-white"
//                 >
//                   Go to Course
//                 </button>
//               )}

//               {finalAccess === null ? (
//                 <span className="text-sm text-gray-400">
//                   Checking quiz...
//                 </span>
//               ) : finalAccess.allowed ? (
//                 <button
//                   onClick={() =>
//                     navigate(`/student/quiz/${finalAccess.final_quiz_id}`)
//                   }
//                   className="bg-purple-500 text-white px-5 py-2 rounded-lg text-sm shadow transition transform hover:-translate-y-0.5 hover:shadow-lg hover:bg-purple-600"
//                 >
//                   Final Quiz
//                 </button>
//               ) : (
//                 <span className="text-xs bg-white px-3 py-2 rounded-lg text-gray-500 shadow-sm">
//                   🔒 {finalAccess.passed}/{finalAccess.total} quizzes passed
//                 </span>
//               )}
//             </div>
//           </div>

//         </div>
//       </div>

//       {/* REVIEWS */}
//       <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200 transition hover:shadow-md">
//         <h2 className="text-lg font-semibold text-[#130364] mb-6">
//           Student Reviews
//         </h2>

//         {enrolled && (
//           <div className="mb-6 bg-[#FFF8EC] p-4 rounded-xl shadow-sm transition hover:shadow-md">
//             <ReviewForm
//               courseId={courseId}
//               onReviewAdded={() => setRefreshReviews((r) => r + 1)}
//             />
//           </div>
//         )}

//         <div className="bg-[#FFF8EC] p-4 rounded-xl shadow-sm transition hover:shadow-md">
//           <ReviewsList key={refreshReviews} courseId={courseId} />
//         </div>
//       </div>

//       {/* DISCUSSION */}
//       <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200 transition hover:shadow-md">
//         <h2 className="text-lg font-semibold text-[#130364] mb-4">
//           Course Discussion
//         </h2>

//         <div className="bg-[#FFF8EC] rounded-xl shadow-sm transition hover:shadow-md">
//           <CourseDiscussionPanel courseId={courseId} />
//         </div>
//       </div>

//     </div>
//   );
// }

// export default StudentCourseDetails;

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import ReviewForm from "../ReviewForm";
import ReviewsList from "../ReviewsList";
import CourseDiscussionPanel from "../CourseDiscussionPanel";

function StudentCourseDetails() {
  const navigate = useNavigate();
  const { courseId } = useParams();

  const [course, setCourse] = useState(null);
  const [sectionsCount, setSectionsCount] = useState(0);
  const [enrolled, setEnrolled] = useState(false);
  const studentId = localStorage.getItem("student_id");
  const [finalAccess, setFinalAccess] = useState(null);
  const [refreshReviews, setRefreshReviews] = useState(0);

  // ✅ FINAL QUIZ ACCESS
  const checkFinalAccess = async () => {
    try {
      const authToken = localStorage.getItem("token");

      const res = await axios.get(
        `http://localhost:8000/api/course/${courseId}/final-quiz-access`,
        {
          headers: {
            Authorization: `Bearer ${authToken}`,
            Accept: "application/json",
          },
        }
      );

      setFinalAccess(res.data);
    } catch (error) {
      console.error("Final quiz access error:", error);
    }
  };

  useEffect(() => {
    fetchCourse();
    checkFinalAccess();
  }, [courseId]);

  // ✅ FETCH COURSE
  const fetchCourse = async () => {
    const response = await axios.get(
      `http://localhost:8000/api/student/course/${courseId}`
    );

    setCourse(response.data.course);
    setSectionsCount(response.data.sections_count);

    checkEnrollment(response.data.course);
  };

  // ✅ CHECK ENROLLMENT
  const checkEnrollment = (courseData) => {
    const isEnrolled = courseData.enrollments?.some(
      (e) => e.student_id == studentId
    );
    setEnrolled(isEnrolled);
  };

  // ✅ ENROLL
  const handleEnroll = async () => {
    try {
      await axios.post("http://localhost:8000/api/student/enroll", {
        student_id: studentId,
        course_id: courseId,
      });

      setEnrolled(true);
      window.location.href = `/student/course/${courseId}/learn`;
    } catch (error) {
      if (error.response?.data?.message === "Already enrolled") {
        window.location.href = `/student/course/${courseId}/learn`;
      } else {
        alert("Enrollment failed");
      }
    }
  };

  if (!course) return <div className="p-10">Loading...</div>;

  return (
    <div className="px-6 py-10 max-w-6xl mx-auto space-y-10 bg-[#F9FAFB]">

      {/* HEADER */}
      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200 transition hover:shadow-md">

        <div className="grid md:grid-cols-2 gap-8 items-center bg-[#FFF8EC] rounded-xl p-6">

          {/* IMAGE */}
          <div className="overflow-hidden rounded-xl">
            <img
              src={`http://localhost:8000/courses/${course.image}`}
              alt={course.course_title}
              className="w-full h-[260px] object-cover rounded-xl shadow-sm transform transition duration-300 hover:scale-105"
            />
          </div>

          {/* INFO */}
          <div className="space-y-4">

            <span className="inline-block bg-white text-[#130364] px-3 py-1 rounded-full text-xs font-medium shadow-sm">
              {course.category?.category_name}
            </span>

            <h2 className="text-2xl font-bold text-[#130364]">
              {course.course_title}
            </h2>

            <p className="text-gray-600 text-sm leading-relaxed">
              {course.course_description}
            </p>

            {/* META */}
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <span>👩‍🏫 {course.instructor?.full_name}</span>
              <span>📚 {course.lessons_count} Lessons</span>
              <span>🧩 {sectionsCount} Sections</span>
              <span>⏱ {course.duration_hours} hrs</span>
            </div>

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-3 pt-3">

              {/* ENROLL */}
              {!enrolled ? (
                <button
                  onClick={handleEnroll}
                  className="bg-[#130364] text-white px-5 py-2 rounded-lg text-sm shadow transition transform hover:-translate-y-0.5 hover:shadow-lg hover:opacity-90"
                >
                  Enroll Now
                </button>
              ) : (
                <button
                  onClick={() =>
                    navigate(`/student/course/${courseId}/learn`)
                  }
                  className="bg-white text-[#130364] border border-[#130364] px-5 py-2 rounded-lg text-sm font-medium shadow-sm transition hover:bg-[#130364] hover:text-white"
                >
                  Go to Course
                </button>
              )}

              {/* FINAL QUIZ */}
              {finalAccess === null ? (
                <span className="text-sm text-gray-400">
                  Checking quiz...
                </span>
              ) : finalAccess.allowed ? (
                <button
                  onClick={() =>
                    navigate(`/student/quiz/${finalAccess.final_quiz_id}`)
                  }
                  className="bg-purple-500 text-white px-5 py-2 rounded-lg text-sm shadow transition transform hover:-translate-y-0.5 hover:shadow-lg hover:bg-purple-600"
                >
                  Take Final Quiz
                </button>
              ) : (
                <div className="text-xs bg-white px-3 py-2 rounded-lg text-gray-500 shadow-sm">
                  🔒 Final Quiz Locked ({finalAccess.passed}/{finalAccess.total})
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* REVIEWS */}
      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200 transition hover:shadow-md">
        <h2 className="text-lg font-semibold text-[#130364] mb-6">
          Student Reviews
        </h2>

        {enrolled && (
          <div className="mb-6 bg-[#FFF8EC] p-4 rounded-xl shadow-sm transition hover:shadow-md">
            <ReviewForm
              courseId={courseId}
              onReviewAdded={() => setRefreshReviews((r) => r + 1)}
            />
          </div>
        )}

        <div className="bg-[#FFF8EC] p-4 rounded-xl shadow-sm transition hover:shadow-md">
          <ReviewsList key={refreshReviews} courseId={courseId} />
        </div>
      </div>

      {/* DISCUSSION */}
      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200 transition hover:shadow-md">
        <h2 className="text-lg font-semibold text-[#130364] mb-4">
          Course Discussion
        </h2>

        <div className="bg-[#FFF8EC] rounded-xl shadow-sm transition hover:shadow-md">
          <CourseDiscussionPanel courseId={courseId} />
        </div>
      </div>

    </div>
  );
}

export default StudentCourseDetails;