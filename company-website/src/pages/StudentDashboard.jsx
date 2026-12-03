import { Link, useNavigate } from "react-router-dom";

function StudentDashboard() {

  const navigate = useNavigate();

  const loggedInEmail = localStorage.getItem("loggedInStudent");

  const applications = JSON.parse(
    localStorage.getItem("applications") || "[]"
  );

  const student = applications.find(
    (app) => app.email.toLowerCase() ===
      (loggedInEmail || "").toLowerCase()
  );

  function logout() {

    localStorage.removeItem("loggedInStudent");

    navigate("/login");

  }

  if (!student) {

    return (

      <section className="section page-container">

        <h2>Please login first.</h2>

        <Link to="/login" className="primary-btn">
          Student Login
        </Link>

      </section>

    );

  }

  <div style={{ marginTop: "25px" }}>

  <Link
    to="/internship-workspace"
    className="primary-btn"
  >
    Open Internship Workspace
  </Link>

</div>

  const certificates = JSON.parse(
    localStorage.getItem("certificates") || "[]"
  );

  const certificate = certificates.find(
    (cert) => cert.applicationId === student.id
  );

  return (

    <section className="page-container section">

      <div className="section-heading">

        <span>STUDENT PORTAL</span>

        <h1>Welcome, {student.name}</h1>

        <p>Your Internship Dashboard</p>

      </div>

      <div className="service-grid">

        <div className="service-card">

          <h3>Personal Information</h3>

          <p>Name: {student.name}</p>

          <p>Email: {student.email}</p>

          <p>Phone: {student.phone}</p>

          <p>College: {student.college}</p>

        </div>

        <div className="service-card">

          <h3>Internship Details</h3>

          <p>Domain: {student.domain}</p>

          <p>Duration: {student.duration}</p>

          <p>Status: {student.status}</p>

        </div>

        <div className="service-card">

          <h3>Certificate</h3>

          {certificate ? (

            <>
              <p>Certificate ID: {certificate.id}</p>

              <Link to="/certificate" className="text-link">
                Verify Certificate
              </Link>
            </>

          ) : (

            <p>Certificate not yet issued.</p>

          )}

        </div>

      </div>

      <div style={{ marginTop: "40px", textAlign: "center" }}>

        <button className="primary-btn" onClick={logout}>
          Logout
        </button>

      </div>

    </section>

  );

}

export default StudentDashboard;