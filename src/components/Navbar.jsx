import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom'
import { logout } from '../features/authSlice';

export default function Navbar() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-light bg-white shadow-sm px-3 mb-4">
      {/* Left: App name */}
      <span
        className="navbar-brand fw-bold"
        style={{ cursor: "pointer" }}
        onClick={() => navigate("/")}
      >
        Simple Quiz App
      </span>

      {/* Right: user + logout */}
      <div className="d-flex align-items-center gap-3">
        <span className="fw-semibold">
          👤 {user?.username || "Guest"}
        </span>

        <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  )
}
