import { Routes, Route } from "react-router-dom";
import PrivateRoute from "./PrivateRoute";

import ParticipantDashboard from '../pages/dashboard/ParticipantDashboard';
// import Profile from "../pages/dashboard/Pr
// import Settings from "../pages/dashboard/Settings";

export default function DashboardRoutes() {
  return (
    <Routes>
      <Route
        path="/participant"
        element={
          <PrivateRoute>
            <ParticipantDashboard />
          </PrivateRoute>
        }
      />
      {/* <Route
        path="/profile"
        element={
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <PrivateRoute>
            <Settings />
          </PrivateRoute>
        }
      /> */}
    </Routes>
  );
}
