import { Navigate, useNavigate } from "react-router";

export default function AdminCheck({ children }) {
  const redirect=useNavigate();
  const save_token = JSON.parse(localStorage.getItem("adminInfo"));
  if (!save_token) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}
