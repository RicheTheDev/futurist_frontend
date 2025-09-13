import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "../contexts/AuthContext";

import PublicRoutes from "./PublicRoutes";
import AuthRoutes from "./AuthRoutes";
import DashboardRoutes from "./DashboardRoutes";

export default function AppRoutes() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Pages publiques (Landing, About, Contact, etc.) */}
          <Route path="/*" element={<PublicRoutes />} />

          {/* Routes liées à l’auth */}
          <Route path="/auth/*" element={<AuthRoutes />} />

          {/* Routes privées (dashboard après login) */}
          <Route path="/dashboard/*" element={<DashboardRoutes />} />

          {/* Redirection fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
