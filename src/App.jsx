import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import QuizList from "./pages/QuizList";
import QuizDetail from "./pages/QuizDetail";
import AdminDashboard from "./pages/AdminDashboard";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { loadUserFromCookie } from "./features/authSlice";
import Register from "./pages/Register";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(loadUserFromCookie());
  }, [dispatch]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <QuizList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/quiz/:id"
          element={
            <ProtectedRoute>
              <QuizDetail />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
