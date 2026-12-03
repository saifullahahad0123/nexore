
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const [email, setEmail] = useState("");

  const navigate = useNavigate();

  function handleLogin(e) {

    e.preventDefault();

    const applications = JSON.parse(
      localStorage.getItem("applications") || "[]"
    );

    const student = applications.find(
      (app) => app.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (!student) {
      alert("Student not found. Please apply for an internship first.");
      return;
    }

    localStorage.setItem(
      "loggedInStudent",
      student.email
    );

    navigate("/student-dashboard");

  }

  return (

    <section className="form-section">

      <form className="application-form" onSubmit={handleLogin}>

        <h1>Student Login</h1>

        <p>
          Welcome back to Nexora Technologies.
        </p>

        <input
          type="email"
          placeholder="Enter your registered email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button className="primary-btn">
          Login
        </button>

        <p style={{ marginTop: "25px" }}>
          New student?
          <Link to="/apply" className="text-link">
            Apply for Internship
          </Link>
        </p>

      </form>

    </section>

  );

}

export default Login;