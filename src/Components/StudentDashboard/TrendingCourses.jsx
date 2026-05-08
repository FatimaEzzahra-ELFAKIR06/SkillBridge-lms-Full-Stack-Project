// import CourseCard from "./CourseCard";

// const TrendingCourses = ({ courses }) => {
//   if (!courses || courses.length === 0) return null;

//   // 🔥 For now: take the first 6 as "most demanded"
//   const trending = courses.slice(0, 6);

//   return (
//     <section className="mb-16">
//       {/* TITLE */}
//       <div className="mb-6">
//         <h2 className="text-2xl font-bold text-[#130364]">
//              Your Next Step into SkillBridge
//         </h2>
//         <p className="text-gray-600">
//           Most demanded courses right now
//         </p>
//       </div>

//       {/* COURSES GRID */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//         {trending.map((course) => (
//           <CourseCard key={course.course_id} course={course} />
//         ))}
//       </div>
//     </section>
//   );
// };

// export default TrendingCourses;

import CourseCard from "./CourseCard";

const TrendingCourses = ({ courses }) => {
  if (!courses || courses.length === 0) return null;

  const trending = courses.slice(0, 8);

  return (
    <section className="mb-16 px-4 sm:px-6 lg:px-8">
      {/* TITLE */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[#130364]">
          Your Next Step into SkillBridge
        </h2>
        <p className="text-gray-600 text-sm">
          Most demanded courses right now
        </p>
      </div>

      {/* RESPONSIVE GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {trending.map((course) => (
          <CourseCard key={course.course_id} course={course} />
        ))}
      </div>
    </section>
  );
};

export default TrendingCourses;
