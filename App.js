import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./Components/Header";
import Footer from "./Components/Footer";

import ChooseRole from "./pages/ChooseRole";
import Home from "./pages/Home";
import Login from "./pages/login";

import WorkerReg from "./pages/WorkerReg";
import DoctorReg from "./pages/DoctorReg";
import GovernmentReg from "./pages/GovReg";

import DoctorDashboard from "./pages/DocDash";
import AdminDashboard from "./pages/ADashboard";
import GDashboard from "./pages/GDashboard";

import PatientView from "./pages/PatientView";

import WorkerQR from "./pages/WorkerQR";      // ✅ QR page
import WorkerHome from "./pages/WorkerHome";  // ✅ Dashboardzz

function App() {
  return (
    <BrowserRouter>
      
      <Header />
      <div style={{ marginTop: "100px" }}></div>

      <Routes>
        {/* ─── PUBLIC ROUTES ─── */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/choose-role" element={<ChooseRole />} />

        {/* ─── REGISTRATION ─── */}
        <Route path="/worker-register" element={<WorkerReg />} />
        <Route path="/doctor-register" element={<DoctorReg />} />
        <Route path="/govt-register" element={<GovernmentReg />} />

        {/* ─── DASHBOARDS ─── */}
        <Route path="/worker-home" element={<WorkerHome />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/government-dashboard" element={<GDashboard />} />
       <Route path="/doctor-dashboard" element={<DoctorDashboard />} />


        {/* ─── QR & SCANNER ─── */}
        <Route path="/scanner" element={<WorkerQR />} />   {/* ✅ FIXED */}
        <Route path="/worker-qr" element={<WorkerQR />} /> {/* optional */}

        {/* ─── PATIENT VIEW (QR SCAN RESULT) ─── */}
        <Route path="/patient/:id" element={<PatientView />} />

        {/* ─── FALLBACK (IMPORTANT) ─── */}
        <Route path="*" element={<h2 style={{ textAlign: "center", marginTop: "100px" }}>Page Not Found</h2>} />
      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;