import { useState } from "react";
import instance from "../api/axiosConfig";

export default function QuizModal({ quiz, onClose, onSuccess }) {
  const [title, setTitle] = useState(quiz?.title || "");
  const [description, setDescription] = useState(quiz?.description || "");
  const [questions, setQuestions] = useState(quiz?.questions || []);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { text: "", options: ["", "", "", ""], correctAnswerIndex: 0 },
    ]);
  };

  const updateQuestion = (index, field, value) => {
    const newQ = [...questions];
    newQ[index][field] = value;
    setQuestions(newQ);
  };

  const updateOption = (qIndex, optIndex, value) => {
    const newQ = [...questions];
    newQ[qIndex].options[optIndex] = value;
    setQuestions(newQ);
  };

  const handleSubmit = async () => {
    try {
      let quizId = quiz?._id;

      // 🟢 CREATE
      if (!quiz) {
        const res = await instance.post("/quizzes", {
          title,
          description,
        });

        quizId = res.data.quiz._id;

        // 👉 add questions sau khi tạo quiz
        if (questions.length > 0) {
          await instance.post(`/quizzes/${quizId}/questions`, questions);
        }
      }

      // 🟡 UPDATE
      else {
        // update quiz info
        await instance.put(`/quizzes/${quizId}`, {
          title,
          description,
        });

        // chia question ra: cũ vs mới
        const newQuestions = questions.filter((q) => !q._id);
        const existingQuestions = questions.filter((q) => q._id);

        // update question cũ
        await Promise.all(
          existingQuestions.map((q) => instance.put(`/questions/${q._id}`, q)),
        );

        // add question mới
        if (newQuestions.length > 0) {
          await instance.post(`/quizzes/${quizId}/questions`, newQuestions);
        }
      }

      onSuccess();
      onClose();
    } catch (err) {
      console.log(err);
      alert("Something went wrong");
    }
  };

  const handleDeleteQuestion = async (index, question) => {
    try {
      // 🟡 Nếu question đã có trong DB
      if (question._id) {
        await instance.delete(`/questions/${question._id}`);
      }

      // 🔴 Xóa khỏi UI
      const newQuestions = [...questions];
      newQuestions.splice(index, 1);
      setQuestions(newQuestions);
    } catch (err) {
      console.log(err);
      alert("Delete failed");
    }
  };

  return (
    <div className="modal d-block bg-dark bg-opacity-50">
      <div className="modal-dialog modal-lg ">
        <div className="modal-content p-3">
          <h4>{quiz ? "Edit Quiz" : "Add Quiz"}</h4>

          {/* TITLE */}
          <input
            className="form-control mb-2"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          {/* DESCRIPTION */}
          <textarea
            className="form-control mb-3"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          {/* QUESTIONS */}
          {questions.map((q, i) => (
            <div key={i} className="border p-2 mb-3">
              {/* HEADER QUESTION */}
              <div className="d-flex justify-content-between align-items-center mb-2">
                <strong>Question {i + 1}</strong>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDeleteQuestion(i, q)}>
                  Delete
                </button>
              </div>

              <input
                className="form-control mb-2"
                placeholder="Question"
                value={q.text}
                onChange={(e) => updateQuestion(i, "text", e.target.value)}
              />

              {q.options.map((opt, idx) => (
                <input
                  key={idx}
                  className="form-control mb-1"
                  placeholder={`Option ${idx + 1}`}
                  value={opt}
                  onChange={(e) => updateOption(i, idx, e.target.value)}
                />
              ))}

              <select
                className="form-select mt-2"
                value={q.correctAnswerIndex}
                onChange={(e) =>
                  updateQuestion(
                    i,
                    "correctAnswerIndex",
                    Number(e.target.value),
                  )
                }>
                {q.options.map((_, idx) => (
                  <option key={idx} value={idx}>
                    Correct: {String.fromCharCode(65 + idx)}
                  </option>
                ))}
              </select>
            </div>
          ))}

          <button className="btn btn-secondary mb-3" onClick={addQuestion}>
            + Add Question
          </button>

          {/* ACTION */}
          <div className="d-flex justify-content-end gap-2">
            <button className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button className="btn btn-primary" onClick={handleSubmit}>
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
