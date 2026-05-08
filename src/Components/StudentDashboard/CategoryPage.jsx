import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import CourseCard from "./CourseCard";

const CategoryPage = () => {
  const { slug } = useParams();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get(
          `http://127.0.0.1:8000/api/student/dashboard`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/json"
            }
          }
        );

        const filtered = res.data.courses.filter(course =>
          course.category.category_name
            .toLowerCase()
            .replace(/ & /g, "-")
            .replace(/\s+/g, "-") === slug
        );

        setCourses(filtered);
      } catch (err) {
        console.error("Error loading category courses");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [slug]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      <h1 className="text-3xl font-bold mb-8 capitalize">
        {slug.replace(/-/g, " ")}
      </h1>

      {loading ? (
        <p>Loading courses...</p>
      ) : courses.length === 0 ? (
        <p>No courses found in this category.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map(course => (
            <CourseCard key={course.course_id} course={course} />
          ))}
        </div>
      )}

    </div>
  );
};

export default CategoryPage;