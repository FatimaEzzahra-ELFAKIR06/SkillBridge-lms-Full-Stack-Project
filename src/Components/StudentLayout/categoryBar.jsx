// import { useNavigate } from "react-router-dom";
// const categories = [
//   { name: "Web Development", slug: "web-development" },
//   { name: "Mobile Development", slug: "mobile-development" },
//   { name: "Cloud Computing", slug: "cloud-computing" },
//   { name: "Data Science", slug: "data-science" },
//   { name: "UX/UI Design", slug: "ux-ui-design" },
//   { name: "Digital Marketing", slug: "digital-marketing" },
//   { name: "Business & Entrepreneurship", slug: "business-entrepreneurship" },
//   { name: "Cyber Security", slug: "cyber-security" },
//   { name: "Personal Development", slug: "personal-development" },
//   { name: "Languages", slug: "languages" },
//   { name: "Health & Fitness", slug: "health-fitness" },
//   { name: "Music", slug: "music" }
// ];


// const CategoryBar = () => {
//   const navigate = useNavigate();

//   return (
//     <div className="w-full bg-white dark:bg-gray-800 border-b hidden lg:block">
//       <div className="max-w-7xl mx-auto px-6 py-3">
//         <div className="flex justify-center gap-8 text-sm">
//           {categories.map((cat) => (
//             <span
//               key={cat.slug}
//               onClick={() => navigate(`/category/${cat.slug}`)}
//               className="cursor-pointer text-gray-600 dark:text-gray-300 hover:text-purple-600 transition"
//             >
//               {cat.name}
//             </span>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CategoryBar;

import { useNavigate } from "react-router-dom";

const categories = [
  { name: "Web Development",          slug: "web-development",          color: "#3b82f6" },
  { name: "Mobile Development",       slug: "mobile-development",       color: "#8b5cf6" },
  { name: "Cloud Computing",          slug: "cloud-computing",          color: "#06b6d4" },
  { name: "Data Science",             slug: "data-science",             color: "#10b981" },
  { name: "UX/UI Design",             slug: "ux-ui-design",             color: "#f59e0b" },
  { name: "Digital Marketing",        slug: "digital-marketing",        color: "#ef4444" },
  { name: "Business & Entrepreneurship", slug: "business-entrepreneurship", color: "#130364" },
  { name: "Cyber Security",           slug: "cyber-security",           color: "#dc2626" },
  { name: "Personal Development",     slug: "personal-development",     color: "#7c3aed" },
  { name: "Languages",                slug: "languages",                color: "#059669" },
  { name: "Health & Fitness",         slug: "health-fitness",           color: "#db2777" },
  { name: "Music",                    slug: "music",                    color: "#d97706" },
];

const CategoryBar = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full bg-white border-b hidden lg:block shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-3">
        <div className="flex justify-center gap-6 text-sm overflow-x-auto">
          {categories.map((cat) => (
            <span
              key={cat.slug}
              onClick={() => navigate(`/category/${cat.slug}`)}
              className="cursor-pointer whitespace-nowrap font-medium transition-all duration-200 px-2 py-0.5 rounded-full hover:opacity-80"
              style={{
                color: cat.color,
                borderBottom: `2px solid transparent`,
              }}
              onMouseEnter={(e) => {
                e.target.style.borderBottomColor = cat.color;
                e.target.style.backgroundColor = cat.color + "12";
              }}
              onMouseLeave={(e) => {
                e.target.style.borderBottomColor = "transparent";
                e.target.style.backgroundColor = "transparent";
              }}
            >
              {cat.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryBar;