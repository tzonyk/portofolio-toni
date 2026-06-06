import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar-wrapper">
      <nav className="navbar">

        <div className="nav-title">
          Portofolio
        </div>

        <ul className="nav-menu">

          <li>
            <NavLink 
              to="/" 
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink 
              to="/experience" 
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              Experience
            </NavLink>
          </li>

          <li>
            <NavLink 
              to="/project" 
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              Project
            </NavLink>
          </li>

          <li>
            <NavLink 
              to="/about" 
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              About
            </NavLink>
          </li>

        </ul>

      </nav>
    </div>
  );
}

export default Navbar;