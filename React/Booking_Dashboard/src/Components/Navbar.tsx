import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar-logo">
        <div className="logo-icon">+</div>
        <div className="logo-text">
          <h2>WILLGOOD</h2>
          <span>Healthcare Management</span>
        </div>
      </div>

      {/* Right Section */}
      <div className="navbar-right">
        <div className="navbar-search">
          <span>⌕</span>
          <input type="text" placeholder="Search patients, appointments..." />
        </div>

        <button className="notification-btn" aria-label="Notifications">
          🔔<span className="notification-dot"></span>
        </button>

        <div className="navbar-profile">
          <div className="profile-avatar">AD</div>
          <div className="profile-info">
            <h4>Admin User</h4>
            <span>Administrator</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
