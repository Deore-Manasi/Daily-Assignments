import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Brand Section */}
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="footer-logo-icon">+</span>
            <h2>CareSync</h2>
          </div>

          <p>
            Simplifying healthcare management through better patient information
            and appointment management.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/patients">Patients</a>
          <a href="/appointments">Appointments</a>
        </div>

        {/* Support */}
        <div className="footer-support">
          <h3>Support</h3>
          <p>Healthcare Management Portal</p>
          <p>Patient & Appointment Services</p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} CareSync. All rights reserved.</p>

        <p className="footer-tagline">
          Made for Better Healthcare
          <span> ♥ </span>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
