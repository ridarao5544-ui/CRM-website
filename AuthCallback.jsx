import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AuthCallback() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { loginWithToken } = useAuth();


useEffect(() => {
  const token = searchParams.get("token");
  if (!token) { navigate("/"); return; }

  
  localStorage.setItem("token", token);

 
  fetch("http://localhost:5000/api/auth/me", {
    headers: { Authorization: `Bearer ${token}` }
  })
    .then(r => r.json())
    .then(data => {
          console.log("auth/me response:", data);
      if (data.success) {
        loginWithToken(token, data.data);
        localStorage.setItem("user", JSON.stringify(data.data));
        setTimeout(() => navigate("/"), 100);
      } else {
 
        localStorage.removeItem("token");
        navigate("/");
      }
    })
    .catch(() => {
      localStorage.removeItem("token");
      navigate("/");
    });
}, []);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-3"></div>
        <p className="text-gray-500">Verifying... please wait</p>
      </div>
    </div>
  );
}