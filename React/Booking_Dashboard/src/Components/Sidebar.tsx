import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-heading">MAIN MENU</div>

      <nav className="sidebar-navigation">
        <NavLink
          to="/patients"
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          <span>👥</span>
          <span>Patient Management</span>
        </NavLink>

        <NavLink
          to="/appointments"
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          <span>📅</span>
          <span>Appointment Booking</span>
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
