import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function QuizManagement() {
  const { sectionId } = useParams();

  const [quizTitle, setQuizTitle] = useState("");
  const [quiz, setQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [questionText, setQuestionText] = useState("");
  const [authToken] = useState(localStorage.getItem("auth_token"));

  useEffect(() => {
    fetchQuiz();
  }, [sectionId]);

  const fetchQuiz = async () => {
  try {
    const res = await axios.get(
      `http://localhost:8000/api/section/${sectionId}/quiz`,
      {
        headers: { Authorization: `Bearer ${authToken}` }
      }
    );

    if (res.data.quiz) {
      setQuiz(res.data.quiz);
      setQuestions(res.data.quiz.questions || []);
      console.log("QUIZ DATA:", res.data.quiz);
    } else {
      setQuiz(null);
      setQuestions([]);
    }

  } catch (err) {
    console.error(err);
    setQuiz(null);
    setQuestions([]);
  }
};

  const createQuiz = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8000/api/quiz",
        {
          title: quizTitle,
          type: "section",
          section_id: sectionId
        },
        {
          headers: { Authorization: `Bearer ${authToken}` }
        }
      );

      setQuiz(res.data.quiz);
setQuestions(res.data.quiz.questions || []);
    } catch (err) {
      alert("Failed to create quiz");
    }
  };

  const addQuestion = async () => {
    if (!questionText.trim()) return;

    try {
      const res = await axios.post(
        `http://localhost:8000/api/quiz/${quiz.quiz_id}/question`,
        {
          question_text: questionText,
          question_type: "qcm"
        },
        {
          headers: { Authorization: `Bearer ${authToken}` }
        }
      );

      setQuestions([...questions, res.data]);
      setQuestionText("");
    } catch {
      alert("Failed to add question");
    }
  };

  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold mb-6">📝 Section Quiz</h2>

      {!quiz && (
        <div className="mb-6">
          <input
            type="text"
            placeholder="Quiz title"
            value={quizTitle}
            onChange={(e) => setQuizTitle(e.target.value)}
            className="border px-4 py-2 mr-4"
          />
          <button
            onClick={createQuiz}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Create Quiz
          </button>
        </div>
      )}

      {quiz && (
        <div>
          <h3 className="text-lg font-semibold mb-4">
            {quiz.title}
          </h3>

          <div className="mb-4">
            <input
              type="text"
              placeholder="New Question"
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              className="border px-4 py-2 mr-4"
            />
            <button
              onClick={addQuestion}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Add Question
            </button>
          </div>

          {questions.map((q) => (
  <div key={q.question_id} className="mb-6 p-4 bg-white rounded shadow">

    <p className="font-semibold mb-3">
      {q.question_text}
    </p>

    {/* <AnswerManager questionId={q.question_id} /> */}
    <AnswerManager
  questionId={q.question_id}
  existingAnswers={q.answers || []}/>

  </div>
))}
        </div>
      )}
    </div>
  );
}
function AnswerManager({ questionId, existingAnswers = [] }) {

  const [answerText, setAnswerText] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);
  const [answers, setAnswers] = useState([]);

  const authToken = localStorage.getItem("auth_token");

  useEffect(() => {
    setAnswers(existingAnswers || []);
  }, [existingAnswers]);

  const addAnswer = async () => {
    if (!answerText.trim()) return;

    try {
      await axios.post(
        `http://localhost:8000/api/question/${questionId}/answers`,
        {
          answers: [
            { text: answerText, is_correct: isCorrect }
          ]
        },
        {
          headers: { Authorization: `Bearer ${authToken}` }
        }
      );

      setAnswers(prev => [
        ...prev,
        { answer_text: answerText, is_correct: isCorrect }
      ]);

      setAnswerText("");
      setIsCorrect(false);

    } catch {
      alert("Failed to add answer");
    }
  };

  return (
    <div>

      <div className="flex gap-3 mb-3">
        <input
          type="text"
          placeholder="Answer text"
          value={answerText}
          onChange={(e) => setAnswerText(e.target.value)}
          className="border px-3 py-2 rounded"
        />

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={isCorrect}
            onChange={(e) => setIsCorrect(e.target.checked)}
          />
          Correct
        </label>

        <button
          onClick={addAnswer}
          className="bg-blue-600 text-white px-3 py-2 rounded"
        >
          Add Answer
        </button>
      </div>

      {(answers || []).map((a) => (
        <div key={a.answer_id || Math.random()} className="text-sm">
          • {a.answer_text} {a.is_correct ? "✅" : ""}
        </div>
      ))}

    </div>
  );
}
export default QuizManagement;