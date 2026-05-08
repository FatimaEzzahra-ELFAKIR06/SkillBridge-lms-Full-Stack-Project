import { BrowserRouter, Routes, Route } from "react-router-dom";
import Logino from "./Components/Login";
// Instructor Components
import InstructorDashboard from './Components/InstructorDashboard/InstructorDashboard';
import AddCourse from './Components/InstructorDashboard/AddCourse';
import EditCourse from './Components/InstructorDashboard/EditCourse';
import LessonManagement from "./Components/InstructorDashboard/LessonManagement";
import SectionManagement from "./Components/InstructorDashboard/SectionManagement";
import InstructorCourses from "./Components/InstructorDashboard/InstructorCourses";
import InstructorCourseDetails from "./Components/InstructorDashboard/InstructorCourseDetails";
import InstructorCourseContent from "./Components/InstructorDashboard/InstructorCourseContent";
import InstructorEnrollments from "./Components/InstructorDashboard/InstructorEnrollments";
import StudentCourseDetails from "./Components/StudentDashboard/CourseDetails";
import StudentCoursePlayer from "./Components/StudentDashboard/StudentCoursePlayer";
import InstructorStudents from "./Components/InstructorDashboard/InstructorStudents";
import InstructorStudentProfile from "./Components/InstructorDashboard/InstructorStudentProfile";
import CoursePerformance from "./Components/InstructorDashboard/CoursePerformance";
import StudentProgress from "./Components/InstructorDashboard/StudentProgress";
import SectionDiscussion from "./Components/InstructorDashboard/SectionDiscussion";
import CourseDiscussion from "./Components/InstructorDashboard/CourseDiscussion";
import InstructorSettings from "./Components/InstructorDashboard/InstructorSettings";
import InstructorMessages from "./Components/InstructorDashboard/InstructorMessages";
import InstructorNotifications from "./Components/InstructorDashboard/InstructorNotifications";
import QuizManagement from "./Components/InstructorDashboard/QuizManagement";
import QuizPage from "./Components/StudentDashboard/QuizPage";
import FinalQuizManagement from "./Components/InstructorDashboard/CreateFinalQuiz";
// import CategoryBar from "./Components/StudentLayout/categoryBar";
import CategoryPage from "./Components/StudentDashboard/CategoryPage";

import StudentMessages from "./Components/StudentDashboard/StudentMessages";
import StudentSettings from "./Components/StudentDashboard/StudentSettings";

import HomePage from "./Components/Homepage";
import RegisterPage from "./Components/RegisterPage";

// import AdminDashboard from "./pages/AdminDashboard";
import StudentDashboard from "./Components/StudentDashboard/StudentSashboard";
import StudentLayout from "./Components/StudentLayout/StudentLayout";
import MyLearning from "./pages/MyLearning";

import AdminDashboard from "./Components/AdminDashboard/AdminDashboard";

import CertificatePage from "./Components/StudentDashboard/CertificatePage";



import { useEffect, useState } from "react";

function App() {
  

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<HomePage />} />
        <Route path="/register" element={<RegisterPage />} />


        <Route path="/login" element={<Logino />} />

        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        {/* <Route path="/admin/dashboard" element={<AdminDashboard />} /> */}
        {/* Instructor Dashboard Routes */}
        <Route path="/instructor/dashboard" element={<InstructorDashboard />} />
        <Route path="/instructor/course/add" element={<AddCourse />} />
        <Route path="/instructor/course/edit/:id" element={<EditCourse />} />


        <Route path="/instructor/course/:courseId/sections" element={<SectionManagement />} />
        <Route path="/instructor/section/:sectionId/lessons" element={<LessonManagement />} />

        <Route path="/student/dashboard" element={<StudentLayout><StudentDashboard /></StudentLayout>}/>
        <Route path="/student/my-learning" element={<MyLearning />} />
        {/* the sidebar */}
        <Route path="/instructor/courses" element={<InstructorCourses />} />
        <Route path="/instructor/course/:courseId/details" element={<InstructorCourseDetails />}/>
        <Route path="/instructor/course/:courseId/content" element={<InstructorCourseContent />}/>

        {/* enrollment */}
        <Route path="/instructor/enrollments" element={<InstructorEnrollments />} />
        <Route path="/student/course/:courseId" element={<StudentCourseDetails />}/>
        <Route path="/student/course/:courseId/learn" element={<StudentCoursePlayer />}/>

        {/* get student for instructor  */}
        <Route path="/instructor/students" element={<InstructorStudents />}/>
        <Route path="/instructor/student/:studentId" element={<InstructorStudentProfile />}/>

        {/* course perfomance  */}
        <Route path="/instructor/analytics/course-performance" element={<CoursePerformance />}/>
        {/* student analytics */}
        <Route path="/instructor/analytics/student-progress" element={<StudentProgress />}/>
        {/* discussion */}
        <Route path="/instructor/section/:sectionId/discussion" element={<SectionDiscussion />}/>
        <Route path="/instructor/course/:courseId/discussion" element={<CourseDiscussion />}/>



        <Route path="/instructor/settings" element={<InstructorSettings />} />
        <Route path="/instructor/messages" element={<InstructorMessages />} />
        <Route path="/instructor/notifications" element={<InstructorNotifications />} />



        <Route path="/student/messages" element={<StudentMessages />} />
        <Route path="/student/settings" element={<StudentSettings />} />

        // categories-bar
        <Route path="/category/:slug" element={<CategoryPage />} />

        //quizzzzeees
        <Route path="/instructor/section/:sectionId/quiz" element={<QuizManagement />} />
        <Route path="/student/quiz/:quizId" element={<QuizPage />} />
        <Route path="/instructor/course/:courseId/create-final-quiz" element={<FinalQuizManagement />}/>


        <Route path="/student/certificate" element={<CertificatePage />} />
        {/* <Route 
  path="/instructor/course/:courseId/lessons" 
  element={<LessonManagement />} 
/> */}




      </Routes>
    </BrowserRouter>
  );
}

export default App;

// export default function App() {
//   return (
//     <div className="w-full h-screen bg-blue-500 flex items-center justify-center">
//       <h1 className="text-5xl font-bold text-white">✅ Tailwind Colors Work!</h1>
//     </div>
//   )
// }
