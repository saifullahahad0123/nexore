import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    // Demo credentials only
    if (
      email === "admin@nexora.demo" &&
      password === "Demo@123"
    ) {
      localStorage.setItem("adminLoggedIn", "true");
      navigate("/admin");
    } else {
      setError("Invalid email or password.");
    }
  }

  return (
    <section className="page-container section">
      <div className="upload-card">
        <h1>Admin Login</h1>
        <p>Login to manage internship applications and certificates.</p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>
        </form>

        {error && <p style={{ color: "#ff6b6b" }}>{error}</p>}

        {/* <p style={{ marginTop: "20px" }}>
          Demo email: admin@nexora.demo
          <br />
          Demo password: Demo@123
        </p> */}
      </div>
    </section>
  );
}

export default AdminLogin;