import "./navbar.css";

// interface NavbarProps {
//   title: string;
//   total: number;
//   active: number;
// }

function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="navbar-title">Night</h1>
      <div className="navbar-stats">
        <span>Total: Hello</span>
        <span>Active: Hiii</span>
        <span>Inactive: Good</span>
      </div>
    </nav>
  );
}

export default Navbar;
