import React from "react";
import "./Navbar.css";

function Navbar({ total, active, inactive }) {
  return (
    <nav className="navbar">
      <h1 className="navbar-title">PATIENT DASHBOARD</h1>
      <div className="navbar-stats">
        <span>Total: {total}</span>
        <span>Active: {active}</span>
        <span>Inactive: {inactive}</span>
      </div>
    </nav>
  );
}

export default Navbar;
