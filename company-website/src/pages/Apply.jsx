import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Apply() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    domain: "",
    duration: ""
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const applications = JSON.parse(
      localStorage.getItem("applications") || "[]"
    );

    applications.push({
      ...form,
      id: Date.now(),
      status: "Pending"
    });

    localStorage.setItem(
      "applications",
      JSON.stringify(applications)
    );

    alert("Application submitted successfully!");

    navigate("/student-dashboard");
  }

  return (
    <section className="form-section">
      <form className="application-form" onSubmit={handleSubmit}>
        <h1>Internship Application</h1>
        <p>Enter your details to apply.</p>

        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <input
          name="college"
          placeholder="College Name"
          value={form.college}
          onChange={handleChange}
          required
        />

        <select
          name="domain"
          value={form.domain}
          onChange={handleChange}
          required
        >
          <option value="">Select Internship Domain</option>
          <option>React.js Development</option>
          <option>Full Stack Development</option>
          <option>Java Programming</option>
          <option>Python Programming</option>
          <option>AI & ML</option>
          <option>Game Development</option>
        </select>

        <select
          name="duration"
          value={form.duration}
          onChange={handleChange}
          required
        >
          <option value="">Select Duration</option>
          <option>1 Month</option>
          <option>2 Months</option>
          <option>3 Months</option>
          <option>6 Months</option>
        </select>

        <button className="primary-btn" type="submit">
          Submit Application
        </button>
      </form>
    </section>
  );
}

export default Apply;