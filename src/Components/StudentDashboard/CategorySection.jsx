// import CourseCard from "./CourseCard";

// const CategorySection = ({ section, courses }) => {
//   // Filter courses by category name
//   const filtered = courses.filter(
//     (course) =>
//       course.category.category_name === section.category
//   );

//   // If no courses in this category → don't render
//   if (filtered.length === 0) return null;

//   return (
//     <section className="mb-20">
//       {/* TITLE */}
//       <div className="mb-6">
//         <h2 className="text-2xl font-bold text-[#130364]">
//           {section.emoji} {section.category}
//         </h2>
//         <p className="text-gray-600">
//           {section.subtitle}
//         </p>
//       </div>

//       {/* COURSES */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//         {filtered.slice(0, 6).map((course) => (
//           <CourseCard
//             key={course.course_id}
//             course={course}
//           />
//         ))}
//       </div>
//     </section>
//   );
// };

// export default CategorySection;


import CourseCard from "./CourseCard";

const CategorySection = ({ section, courses }) => {
  // Filter courses by category name
  const filtered = courses.filter(
    (course) => course.category.category_name === section.category
  );

  // If no courses in this category → don't render
  if (filtered.length === 0) return null;

  return (
    <section className="mb-16">
      {/* TITLE */}
      <div className="mb-6 px-1">
        <h2 className="text-2xl font-bold text-[#130364]">
          {section.emoji} {section.category}
        </h2>
        <p className="text-gray-600 text-sm">
          {section.subtitle}
        </p>
      </div>

      {/* HORIZONTAL SCROLL ROW */}
      <div
        className="flex gap-5 pb-4 px-1"
        style={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "nowrap",
          overflowX: "auto",
          overflowY: "hidden",
          scrollBehavior: "smooth",
          WebkitOverflowScrolling: "touch",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        <style>{`
          .hide-scroll::-webkit-scrollbar { display: none !important; }
        `}</style>

        {filtered.slice(0, 8).map((course) => (
          <div
            key={course.course_id}
            className="hide-scroll"
            style={{ flexShrink: 0, flexGrow: 0 }}
          >
            <CourseCard course={course} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategorySection;
