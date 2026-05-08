import { useRef, useEffect } from "react";
import CourseCard from "./CourseCard";

export default function CoursesRow({ courses = [] }) {
  const scrollRef = useRef(null);

  // DRAG SCROLLING
  useEffect(() => {
    const slider = scrollRef.current;
    if (!slider) return;

    let isDown = false;
    let startX;
    let scrollLeft;

    const handleMouseDown = (e) => {
      isDown = true;
      slider.style.cursor = "grabbing";
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
    };

    const handleMouseLeave = () => {
      isDown = false;
      slider.style.cursor = "grab";
    };

    const handleMouseUp = () => {
      isDown = false;
      slider.style.cursor = "grab";
    };

    const handleMouseMove = (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 1.5;
      slider.scrollLeft = scrollLeft - walk;
    };

    slider.addEventListener("mousedown", handleMouseDown);
    slider.addEventListener("mouseleave", handleMouseLeave);
    slider.addEventListener("mouseup", handleMouseUp);
    slider.addEventListener("mousemove", handleMouseMove);

    return () => {
      slider.removeEventListener("mousedown", handleMouseDown);
      slider.removeEventListener("mouseleave", handleMouseLeave);
      slider.removeEventListener("mouseup", handleMouseUp);
      slider.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  if (!courses || courses.length === 0) {
    return (
      <div className="w-full mt-6 px-4">
        <p className="text-gray-500 text-sm">No courses available.</p>
      </div>
    );
  }

  return (
    <div className="w-full mt-6 relative">
      {/* Scrollable container - NO WRAPPING */}
      <div
        ref={scrollRef}
        className="flex gap-5 pb-4 px-1"
        style={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "nowrap",
          overflowX: "auto",
          overflowY: "hidden",
          scrollBehavior: "smooth",
          WebkitOverflowScrolling: "touch",
          cursor: "grab",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          // CRITICAL: prevent container from shrinking
          minWidth: "100%",
        }}
      >
        {/* HIDE SCROLLBAR for Webkit */}
        <style>{`
          .hide-scrollbar::-webkit-scrollbar {
            display: none !important;
          }
        `}</style>

        {courses.map((course) => (
          <div
            key={course.course_id}
            className="hide-scrollbar"
            style={{
              flexShrink: 0,
              flexGrow: 0,
              flexBasis: "auto",
            }}
          >
            <CourseCard course={course} />
          </div>
        ))}
      </div>
    </div>
  );
}