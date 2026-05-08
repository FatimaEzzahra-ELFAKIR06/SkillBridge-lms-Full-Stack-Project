import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function FinalQuizManagement() {

  const { courseId } = useParams();

  const [quizTitle, setQuizTitle] = useState("");
  const [quiz, setQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [questionText, setQuestionText] = useState("");

  const authToken = localStorage.getItem("auth_token");

  useEffect(() => {
    fetchFinalQuiz();
  }, [courseId]);


const fetchFinalQuiz = async () => {

  try {

    const res = await axios.get(
      `http://localhost:8000/api/course/${courseId}/final-quiz`,
      {
        headers: { Authorization: `Bearer ${authToken}` }
      }
    );

    if (res.data.quiz) {
      setQuiz(res.data.quiz);
      setQuestions(res.data.quiz.questions || []);
    } else {
      setQuiz(null);
      setQuestions([]);
    }

  } catch (err) {

    console.error("Final quiz not found yet");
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
          type: "final",
          course_id: courseId
        },
        {
          headers: { Authorization: `Bearer ${authToken}` }
        }
      );

      setQuiz(res.data);
      setQuestions([]);

    } catch {
      alert("Failed to create final quiz");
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

    <div className="p-10 bg-white min-h-screen">

      <h2
        className="text-3xl font-bold mb-8"
        style={{color:"#3b4a4d"}}
      >
        🎓 Final Quiz Management
      </h2>



      {!quiz && (

        <div
          className="p-6 rounded-lg shadow"
          style={{background:"#C7D9DD"}}
        >

          <h3 className="text-lg mb-4 font-semibold">
            Create Final Quiz
          </h3>

          <input
            type="text"
            placeholder="Final Quiz Title"
            value={quizTitle}
            onChange={(e)=>setQuizTitle(e.target.value)}
            className="border px-4 py-2 rounded mr-3 w-80"
          />

          <button
            onClick={createQuiz}
            className="px-5 py-2 rounded font-semibold"
            style={{background:"#C2E2FA"}}
          >
            Create Quiz
          </button>

        </div>

      )}



      {quiz && (

        <div>

          <div
            className="p-6 rounded-lg mb-8"
            style={{background:"#C2E2FA"}}
          >
            <h3 className="text-xl font-semibold">
              {quiz.title}
            </h3>
          </div>



          <div
            className="p-6 rounded-lg shadow mb-6"
            style={{background:"#C7D9DD"}}
          >

            <input
              type="text"
              placeholder="New Question"
              value={questionText}
              onChange={(e)=>setQuestionText(e.target.value)}
              className="border px-4 py-2 rounded mr-4 w-96"
            />

            <button
              onClick={addQuestion}
              className="px-4 py-2 rounded font-semibold"
              style={{background:"#C2E2FA"}}
            >
              Add Question
            </button>

          </div>



          {questions.map((q)=>(
            <div
              key={q.question_id}
              className="mb-6 p-6 bg-white rounded shadow"
              style={{border:"1px solid #C7D9DD"}}
            >

              <p className="font-semibold mb-3">
                {q.question_text}
              </p>

              <AnswerManager
                questionId={q.question_id}
                existingAnswers={q.answers || []}
              />

            </div>
          ))}

        </div>

      )}

    </div>

  );

}



function AnswerManager({questionId, existingAnswers=[]}){

  const [answerText,setAnswerText]=useState("");
  const [isCorrect,setIsCorrect]=useState(false);
  const [answers,setAnswers]=useState(existingAnswers);

  const authToken=localStorage.getItem("auth_token");


  const addAnswer=async()=>{

    if(!answerText.trim()) return;

    try{

      await axios.post(
        `http://localhost:8000/api/question/${questionId}/answers`,
        {
          answers:[
            {text:answerText,is_correct:isCorrect}
          ]
        },
        {
          headers:{Authorization:`Bearer ${authToken}`}
        }
      );

      setAnswers(prev=>[
        ...prev,
        {answer_text:answerText,is_correct:isCorrect}
      ]);

      setAnswerText("");
      setIsCorrect(false);

    }catch{
      alert("Failed to add answer");
    }

  };


  return(

    <div>

      <div className="flex gap-3 mb-3">

        <input
          type="text"
          placeholder="Answer text"
          value={answerText}
          onChange={(e)=>setAnswerText(e.target.value)}
          className="border px-3 py-2 rounded"
        />

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={isCorrect}
            onChange={(e)=>setIsCorrect(e.target.checked)}
          />
          Correct
        </label>

        <button
          onClick={addAnswer}
          className="px-4 py-2 rounded"
          style={{background:"#C2E2FA"}}
        >
          Add Answer
        </button>

      </div>



      {answers.map((a,i)=>(
        <div key={i} className="text-sm">

          • {a.answer_text}
          {a.is_correct && " ✅"}

        </div>
      ))}

    </div>

  );

}


export default FinalQuizManagement;