import "./App.css";

import PatientsPage from "./Pages/PatientsPage";

import { Route, Routes, Navigate } from "react-router-dom";
import AppointmentsPage from "./Pages/AppointmentsPage";
import DashboardLayout from "./Layout/Dashboard";

function App() {
  return (
    <Routes>
      {/* Common Dashboard Layout */}
      <Route path="/" element={<DashboardLayout />}>
        {/* Default Page */}
        <Route index element={<Navigate to="/patients" replace />} />

        {/* Patients Page */}
        <Route path="patients" element={<PatientsPage />} />

        {/* Appointments Page */}
        <Route path="appointments" element={<AppointmentsPage />} />
      </Route>
    </Routes>
  );
}

export default App;
