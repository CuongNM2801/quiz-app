import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchQuizzes } from "../features/quizSlice";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function QuizList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { quizzes } = useSelector((state) => state.quiz);

  useEffect(() => {
    dispatch(fetchQuizzes());
  }, []);

  return (
    <div>
      <Navbar />
      <div className="container mt-4">
        <h2>Quizzes</h2>
        <div className="row">
          {quizzes.map((q) => {
            const hasQuestions = q.questions && q.questions.length > 0;

            return (
              <div className="col-md-4 mb-4" key={q._id}>
                <div className="card h-100 p-3 d-flex flex-column">
                  <h5>{q.title}</h5>

                  <p className="flex-grow-1">
                    {q.description || "No description available"}
                  </p>

                  <button
                    className="btn btn-primary mt-auto"
                    disabled={!hasQuestions}
                    onClick={() => navigate(`/quiz/${q._id}`)}>
                    {hasQuestions ? "Do Quiz" : "No Questions"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
