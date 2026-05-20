
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import AuthPage from "./pages/auth";
import Dash from "./pages/Dash";
import AuthCallback from "./pages/AuthCallback";

function AppContent() {
  const { user, loading } = useAuth();
  

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full"></div>
    </div>
  );
  
  return (
    <Routes>
      <Route path="/auth-callback" element={<AuthCallback />} />
      <Route path="*" element={user ? <Dash /> : <AuthPage />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}