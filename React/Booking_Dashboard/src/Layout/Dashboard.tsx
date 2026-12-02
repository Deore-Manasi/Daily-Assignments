import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";
import Footer from "../Components/Footer";
import "./Dashboard.css";

function DashboardLayout() {
  return (
    <div className="dashboard-layout">
      {/* Top Navigation */}
      <Navbar />

      {/* Dashboard Body */}
      <div className="dashboard-body">
        {/* Sidebar Navigation */}
        <Sidebar />

        {/* Dynamic Page Content */}
        <main className="main-content">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default DashboardLayout;
