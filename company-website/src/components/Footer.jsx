import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div>
        <h2>NEXORE</h2>
        <p>Building Digital Experiences Through Technology.</p>
      </div>

      <div>
        <h3>Quick Links</h3>
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/internships">Internships</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div>
        <h3>Student Portal</h3>
        <Link to="/student-dashboard">Student Dashboard</Link>
        <Link to="/certificate">Certificate Verification</Link>
      </div>

      <p className="copyright">
        © 2022 Nexore Technologies. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;