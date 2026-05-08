// import { useNavigate } from "react-router-dom";



// const CourseCard = ({ course }) => {
//   const navigate = useNavigate();
//   return (
//     <div
//       className="
//         w-[280px]
//         bg-[#F0F0DB]
//         rounded-2xl
//         overflow-hidden
//         shadow-md
//         transition-all
//         duration-300
//         ease-out
//         hover:-translate-y-1
//         hover:shadow-xl
//         flex flex-col
//         group
//       "
//     >
//       {/* IMAGE */}
//       <div className="relative">
//         <img
//           src={`http://127.0.0.1:8000/courses/${course.image}`}
//           alt={course.course_title}
//           className="
//             w-full
//             h-40
//             object-cover
//             transition-transform
//             duration-500
//             group-hover:scale-105
//           "
//         />

//         {/* CATEGORY BADGE */}
//         <span
//           className="
//             absolute top-3 left-3
//             bg-[#130364]
//             text-white
//             text-xs
//             px-3 py-1
//             rounded-full
//             shadow-sm
//           "
//         >
//           {course.category.category_name}
//         </span>
//       </div>

//       {/* CONTENT */}
//       <div className="p-4 flex flex-col flex-grow">

//         {/* TITLE */}
//         <h4
//           className="
//             text-[#130364]
//             font-semibold
//             text-base
//             mb-1
//             line-clamp-2
//           "
//         >
//           {course.course_title}
//         </h4>

//         {/* DESCRIPTION */}
//         <p className="text-sm text-gray-700 mb-3 line-clamp-3">
//           {course.course_description.substring(0, 90)}...
//         </p>

//         {/* META INFO */}
//         <div className="text-sm text-gray-700 space-y-1 mb-4">
//           <p>
//             <span className="font-medium text-[#130364]">Instructor:</span>{" "}
//             {course.instructor.full_name}
//           </p>
//           <p>
//             <span className="font-medium text-[#130364]">Duration:</span>{" "}
//             {course.duration_hours} hrs
//           </p>
//         </div>

//         {/* ACTION BUTTON */}
//         <button
//           className="
//             mt-auto
//             w-full
//             py-2.5
//             rounded-xl
//             bg-[#130364]
//             text-white
//             font-semibold
//             transition-colors
//             duration-300
//             hover:bg-[#0f024f]
//           " onClick={() => navigate(`/student/course/${course.course_id}`)}>
//           View Course
//         </button>
//       </div>
//     </div>
//   );
// };

// export default CourseCard;

import { useNavigate } from "react-router-dom";

const CourseCard = ({ course }) => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        width: "260px",
        minWidth: "260px",
        maxWidth: "260px",
        flexShrink: 0,
        backgroundColor: "#F0F0DB",
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        transition: "all 0.3s ease",
        display: "flex",
        flexDirection: "column",
      }}
      className="group hover:-translate-y-1 hover:shadow-xl"
    >
      {/* IMAGE */}
      <div className="relative">
        <img
          src={`http://127.0.0.1:8000/courses/${course.image}`}
          alt={course.course_title}
          className="w-full h-36 object-cover transition-transform duration-500 group-hover:scale-105 pointer-events-none"
        />
        <span className="absolute top-2 left-2 bg-[#130364] text-white text-[10px] px-2.5 py-1 rounded-full shadow-sm">
          {course.category?.category_name}
        </span>
      </div>

      {/* CONTENT */}
      <div className="p-4 flex flex-col flex-grow">
        <h4 className="text-[#130364] font-semibold text-sm mb-1 line-clamp-2 leading-snug">
          {course.course_title}
        </h4>
        <p className="text-xs text-gray-600 mb-3 line-clamp-2 leading-relaxed">
          {course.course_description?.substring(0, 60)}...
        </p>

        {/* META */}
        <div className="flex flex-col gap-1.5 text-xs text-gray-700 mb-3">
          <div className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-[#130364] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5.121 17.804A4 4 0 018 16h8a4 4 0 012.879 1.804M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="truncate">{course.instructor?.full_name || "—"}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-[#130364] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3M12 2a10 10 0 100 20 10 10 0 000-20z" />
            </svg>
            <span>{course.duration_hours} hrs</span>
          </div>
        </div>

        <button
          onClick={() => navigate(`/student/course/${course.course_id}`)}
          className="mt-auto w-full py-2.5 rounded-xl bg-[#130364] text-white text-sm font-semibold transition-all hover:bg-[#0f024f] active:scale-95"
        >
          View Course
        </button>
      </div>
    </div>
  );
};

export default CourseCard;