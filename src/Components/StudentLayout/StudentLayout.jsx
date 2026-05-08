import { useState } from "react";
import Navbar from "./navbar";
import CategoryBar from "./categoryBar";
import StudentDashboard from "../StudentDashboard/StudentSashboard";

const StudentLayout = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [theme, setTheme] = useState("light");

  return (
    <div className={theme === "dark" ? "dark" : ""}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">

        <Navbar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          theme={theme}
          setTheme={setTheme}
        />

        <CategoryBar />

        <main className="max-w-7xl mx-auto px-6 py-8">
          <StudentDashboard searchTerm={searchTerm} />
        </main>

      </div>
    </div>
  );
};

export default StudentLayout;
