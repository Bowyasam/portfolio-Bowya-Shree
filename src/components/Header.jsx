import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const loc = useLocation();

  return (
    <header className="site-header">
      <div className="header-inner">
        
        <div className="brand">
          <h1>V. Bowyashree</h1>
          <div className="tagline">
            Crafting digital experiences that connect and inspire.
          </div>
        </div>

        <nav className="nav">
          <Link to="/" className={loc.pathname === "/" ? "active" : ""}>
            Home
          </Link>

          <Link to="/about" className={loc.pathname === "/about" ? "active" : ""}>
            About
          </Link>

          <Link to="/skills" className={loc.pathname === "/skills" ? "active" : ""}>
            Skills
          </Link>

          <Link to="/projects" className={loc.pathname === "/projects" ? "active" : ""}>
            Projects
          </Link>

          <Link to="/contact" className={loc.pathname === "/contact" ? "active" : ""}>
            Contact
          </Link>
        </nav>

      </div>
    </header>
  );
}
