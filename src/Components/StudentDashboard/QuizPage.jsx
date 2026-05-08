// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";

// function QuizPage() {
//   const { quizId } = useParams();
//   const navigate = useNavigate();

//   const [quiz, setQuiz] = useState(null);
//   const [answers, setAnswers] = useState({});
//   const [result, setResult] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const authToken = localStorage.getItem("token");

//   useEffect(() => {
//     fetchQuiz();
//   }, [quizId]);

//   const fetchQuiz = async () => {
//     try {
//       const res = await axios.get(
//         `http://localhost:8000/api/quiz/${quizId}`,
//         {
//           headers: { Authorization: `Bearer ${authToken}` }
//         }
//       );

//       setQuiz(res.data.quiz);
//     } catch (err) {
//       alert("Failed to load quiz");
//       navigate(-1);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSelect = (questionId, answerId) => {
//     setAnswers({
//       ...answers,
//       [questionId]: answerId
//     });
//   };

//   const handleSubmit = async () => {
//     try {
//       const res = await axios.post(
//         `http://localhost:8000/api/quiz/${quizId}/submit`,
//         {
//           answers
//         },
//         {
//           headers: { Authorization: `Bearer ${authToken}` }
//         }
//       );

//       setResult(res.data);
//     } catch (err) {

//   if (err.response && err.response.status === 403) {

//     alert(
//       err.response.data.message +
//       " (" +
//       err.response.data.passed +
//       "/" +
//       err.response.data.total +
//       " quizzes passed)"
//     );

//     navigate(-1);

//   } else {

//     alert("Submit failed");

//   }

// }
//   };

//   if (loading) return <div className="p-10">Loading quiz...</div>;

//   if (!quiz) return null;

//   return (
//     <div className="p-10 max-w-3xl mx-auto">
//       <h2 className="text-2xl font-bold mb-6">{quiz.title}</h2>

//       {quiz.questions.map((question) => (
//         <div key={question.question_id} className="mb-6 bg-white p-4 rounded shadow">
//           <p className="font-semibold mb-3">{question.question_text}</p>

//           {question.answers.map((answer) => (
//             <div key={answer.answer_id}>
//               <label className="flex gap-2">
//                 <input
//                   type="radio"
//                   name={`question-${question.question_id}`}
//                   onChange={() =>
//                     handleSelect(question.question_id, answer.answer_id)
//                   }
//                 />
//                 {answer.answer_text}
//               </label>
//             </div>
//           ))}
//         </div>
//       ))}

//       {/* {!result && (
//         <button
//           onClick={handleSubmit}
//           className="bg-blue-600 text-white px-6 py-2 rounded"
//         >
//           Submit Quiz
//         </button>
//       )}

//       {result && (
//         <div className="mt-6 bg-green-100 p-4 rounded">
//           <p>Score: {result.score}%</p>
//           <p>{result.passed ? "✅ Passed" : "❌ Failed"}</p>
//           <p>Attempts left: {result.attempts_left}</p>
//         </div>
//       )} */}


//       {!result && (
//   <button
//     onClick={handleSubmit}
//     className="bg-blue-600 text-white px-6 py-2 rounded"
//   >
//     Submit Quiz
//   </button>
// )}

// {result && (
//   <div className="mt-6 bg-green-100 p-6 rounded shadow">

//     <p className="text-lg font-semibold">
//       Score: {result.score}%
//     </p>

//     <p className="mt-2">
//       {result.passed ? "✅ Passed" : "❌ Failed"}
//     </p>

//     <p className="mt-1">
//       Attempts left: {result.attempts_left}
//     </p>

//     <div className="flex gap-4 mt-4">

//       {/* Back Button */}
//       <button
//         onClick={() => navigate(-1)}
//         className="bg-gray-600 text-white px-4 py-2 rounded"
//       >
//         Back
//       </button>

//       {/* Retry Button (only if failed AND attempts remain) */}
//       {!result.passed && result.attempts_left > 0 && (
//         <button
//           onClick={() => window.location.reload()}
//           className="bg-blue-600 text-white px-4 py-2 rounded"
//         >
//           Retry Quiz
//         </button>
//       )}
      

//     </div>
    

//   </div>
// )}
//     </div>
//   );
// }

// export default QuizPage;

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function QuizPage() {
  const { quizId } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  const authToken = localStorage.getItem("token");

  useEffect(() => {
    fetchQuiz();
  }, [quizId]);

  const fetchQuiz = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8000/api/quiz/${quizId}`,
        { headers: { Authorization: `Bearer ${authToken}` } }
      );
      setQuiz(res.data.quiz);
    } catch (err) {
      alert("Failed to load quiz");
      navigate(-1);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (questionId, answerId) => {
    setAnswers({ ...answers, [questionId]: answerId });
  };

  const handleSubmit = async () => {
    try {
      const res = await axios.post(
        `http://localhost:8000/api/quiz/${quizId}/submit`,
        { answers },
        { headers: { Authorization: `Bearer ${authToken}` } }
      );
      setResult(res.data);
    } catch (err) {
      if (err.response && err.response.status === 403) {
        alert(
          err.response.data.message +
          " (" + err.response.data.passed +
          "/" + err.response.data.total + " quizzes passed)"
        );
        navigate("/student/dashboard");
      } else {
        alert("Submit failed");
      }
    }
  };

  if (loading) return <div className="p-10">Loading quiz...</div>;
  if (!quiz) return null;

  return (
    <div className="p-10 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">{quiz.title}</h2>

      {quiz.questions.map((question) => (
        <div key={question.question_id} className="mb-6 bg-white p-4 rounded shadow">
          <p className="font-semibold mb-3">{question.question_text}</p>
          {question.answers.map((answer) => (
            <div key={answer.answer_id}>
              <label className="flex gap-2 cursor-pointer">
                <input
                  type="radio"
                  name={`question-${question.question_id}`}
                  onChange={() => handleSelect(question.question_id, answer.answer_id)}
                />
                {answer.answer_text}
              </label>
            </div>
          ))}
        </div>
      ))}

      {!result && (
        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Submit Quiz
        </button>
      )}

      {result && (
        <div className="mt-6 bg-green-100 p-6 rounded shadow">
          <p className="text-lg font-semibold">Score: {result.score}%</p>
          <p className="mt-2">{result.passed ? "✅ Passed" : "❌ Failed"}</p>
          <p className="mt-1 text-sm text-gray-600">
            Attempts left: {result.attempts_left}
          </p>

          <div className="flex flex-wrap gap-4 mt-4">

            {/* Always goes back to dashboard */}
            <button
              onClick={() => navigate("/student/dashboard")}
              className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
            >
              ← Back to Dashboard
            </button>

            {/* Retry only if failed and attempts remain */}
            {!result.passed && result.attempts_left > 0 && (
              <button
                onClick={() => window.location.reload()}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                🔄 Retry Quiz
              </button>
            )}

            {/* Certificate button — only if passed a final quiz */}
            {result.passed && quiz?.type === "final" && (
              <button
                onClick={() => {
                  const userData = localStorage.getItem("user")
                    ? JSON.parse(localStorage.getItem("user"))
                    : null;

                  navigate("/student/certificate", {
                    state: {
                      studentName: userData?.full_name || "Student",
                      courseName: quiz?.title || "Course",
                      score: result.score,
                      instructor: quiz?.instructor?.full_name || "Instructor",
                    },
                  });
                }}
                style={{
                  background: "linear-gradient(135deg, #130364, #2a0fa8)",
                  color: "#FFD700",
                  border: "none",
                  padding: "10px 22px",
                  borderRadius: 8,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontSize: 14,
                }}
              >
                🎓 Get Your Certificate
              </button>
            )}

          </div>
        </div>
      )}
    </div>
  );
}

export default QuizPage;