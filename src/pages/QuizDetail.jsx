import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";
import Navbar from "../components/Navbar";

export default function QuizDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { quizzes } = useSelector((state) => state.quiz);

  const quiz = quizzes.find((q) => q._id === id);

  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = () => {
    let correct = 0;

    quiz.questions.forEach((q, index) => {
      if (answers[index] === q.correctAnswerIndex) {
        correct++;
      }
    });

    setScore(correct);
    setShowModal(true);
  };

  const handleRetry = () => {
    setAnswers({});
    setScore(null);
    setShowModal(false);
  };

  if (!quiz) return <div>Quiz not found</div>;

  return (
    <div>
      <Navbar />
      <div className="container mt-4">
        <h2>{quiz.title}</h2>
        <button className="btn mb-3" onClick={() => navigate("/")}>
          ← Back
        </button>

        <div className="progress mb-3">
          <div
            className="progress-bar"
            style={{
              width: `${(Object.keys(answers).length / quiz.questions.length) * 100}%`,
            }}
          />
        </div>

        {quiz.questions.map((q, i) => (
          <div key={i} className="mb-3">
            <h5>
              <strong>{i + 1}. </strong>
              {q.text}
            </h5>
            {q.options.map((opt, idx) => (
              <div key={idx}>
                <input
                  type="radio"
                  name={`question-${i}`}
                  checked={answers[i] === idx}
                  onChange={() => setAnswers({ ...answers, [i]: idx })}
                />
                {String.fromCharCode(65 + idx)}. {opt}
              </div>
            ))}
          </div>
        ))}

        <button className="btn btn-primary" onClick={handleSubmit}>
          Submit
        </button>

        {score !== null && <h3>Score: {score}</h3>}
      </div>
      {showModal && (
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Quiz Result</h5>
              </div>

              <div className="modal-body text-center">
                <h4>
                  You scored {score} / {quiz.questions.length}
                </h4>
              </div>

              <div className="modal-footer d-flex justify-content-between">
                <button className="btn btn-warning" onClick={handleRetry}>
                  Retry
                </button>

                <button
                  className="btn btn-success"
                  onClick={() => navigate("/")}>
                  Back to Quiz List
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* backdrop */}
      {showModal && <div className="modal-backdrop fade show"></div>}
    </div>
  );
}
