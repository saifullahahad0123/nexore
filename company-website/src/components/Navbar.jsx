import { Link } from "react-router-dom";
import { Code2 } from "lucide-react";

function Navbar() {

  return (

    <nav className="navbar">

      <Link to="/" className="logo">

        <Code2 size={28} />

        <span>NEXORA</span>

      </Link>

      <div className="nav-links">

        <Link to="/">Home</Link>

        <Link to="/about">About</Link>

        <Link to="/services">Services</Link>

        <Link to="/projects">Projects</Link>

        <Link to="/internships">Internships</Link>
<Link to="/certificate">
  Verify Certificate
</Link>
        <Link to="/contact">Contact</Link>

      </div>

      <div style={{ display: "flex", gap: "10px" }}>

        <Link to="/login" className="secondary-btn">
          Student Login
        </Link>

        {/* <Link to="/apply" className="nav-btn">
          Apply Now
        </Link> */}

      </div>

    </nav>

  );

}

export default Navbar;