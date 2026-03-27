import { useEffect, useState } from "react";
import instance from "../api/axiosConfig";
import Navbar from "../components/Navbar";
import QuizModal from "../components/QuizModal";

export default function AdminDashboard() {
  const [quizzes, setQuizzes] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedQuiz, setSelectedQuiz] = useState(null);

  const fetchQuizzes = async () => {
    const res = await instance.get("/quizzes");
    setQuizzes(res.data);
  };

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this quiz?")) return;
    await instance.delete(`/quizzes/${id}`);
    fetchQuizzes();
  };

  return (
    <div>
      <Navbar />
      <div className="container mt-4">

        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2>Admin Dashboard</h2>
          <button
            className="btn btn-success"
            onClick={() => {
              setSelectedQuiz(null);
              setShowModal(true);
            }}
          >
            + Add Quiz
          </button>
        </div>

        {/* GRID */}
        <div className="row">
          {quizzes.map((q) => (
            <div className="col-md-4 p-1" key={q._id}>
              <div className="card p-3 mb-3 h-100 d-flex flex-column justify-content-between">
                <div>
                  <h5>{q.title}</h5>
                  <p>{q.description || "No description"}</p>
                </div>

                <div className="mt-3 d-flex gap-2">
                  <button
                    className="btn btn-warning w-50"
                    onClick={() => {
                      setSelectedQuiz(q);
                      setShowModal(true);
                    }}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger w-50"
                    onClick={() => handleDelete(q._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* MODAL */}
        {showModal && (
          <QuizModal
            quiz={selectedQuiz}
            onClose={() => setShowModal(false)}
            onSuccess={fetchQuizzes}
          />
        )}
      </div>
    </div>
  );
}