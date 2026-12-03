import { useState } from "react";
import { jsPDF } from "jspdf";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const [applications, setApplications] = useState(() =>
    JSON.parse(localStorage.getItem("applications") || "[]")
  );

  function updateStatus(id, status) {
    const updated = applications.map((app) =>
      app.id === id ? { ...app, status } : app
    );

    setApplications(updated);

    localStorage.setItem("applications", JSON.stringify(updated));
  }

  function issueCertificate(app) {
    if (app.status !== "Completed") {
      alert("Complete the internship and review the student's work first.");
      return;
    }

    const certificates = JSON.parse(
      localStorage.getItem("certificates") || "[]"
    );

    const existing = certificates.find(
      (cert) => cert.applicationId === app.id
    );

    if (existing) {
      alert("Certificate has already been issued.");
      return;
    }

    const certificateId = "NEX-" + Date.now().toString().slice(-8);

    const certificate = {
      id: certificateId,
      applicationId: app.id,
      name: app.name,
      domain: app.domain,
      duration: app.duration,
      issueDate: new Date().toLocaleDateString(),
      company: "Nexora Technologies"
    };

    certificates.push(certificate);

    localStorage.setItem(
      "certificates",
      JSON.stringify(certificates)
    );

    alert("Certificate issued successfully!");

    generatePDF(certificate);
  }

  function generatePDF(cert) {
    const doc = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "a4"
    });

    doc.setDrawColor(65, 105, 255);
    doc.setLineWidth(2);
    doc.rect(8, 8, 281, 194);

    doc.setDrawColor(150, 100, 255);
    doc.setLineWidth(0.7);
    doc.rect(13, 13, 271, 184);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(28);
    doc.setTextColor(65, 105, 255);

    doc.text(cert.company, 148, 40, { align: "center" });

    doc.setFontSize(30);
    doc.setTextColor(20, 20, 40);

    doc.text("CERTIFICATE OF COMPLETION", 148, 75, {
      align: "center"
    });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(16);

    doc.text("This certificate is awarded to", 148, 95, {
      align: "center"
    });

    doc.setFont("helvetica", "bold");
    doc.setFontSize(25);
    doc.setTextColor(65, 105, 255);

    doc.text(cert.name, 148, 112, { align: "center" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(15);
    doc.setTextColor(50, 50, 50);

    doc.text(
      `For successfully completing the ${cert.domain} internship program.`,
      148,
      130,
      { align: "center" }
    );

    doc.text(`Duration: ${cert.duration}`, 148, 143, {
      align: "center"
    });

    doc.text(`Issue Date: ${cert.issueDate}`, 148, 155, {
      align: "center"
    });

    doc.setFontSize(12);

    doc.text(`Certificate ID: ${cert.id}`, 148, 177, {
      align: "center"
    });

    doc.setFontSize(11);

    doc.text("Authorized Supervisor", 148, 188, {
      align: "center"
    });

    doc.save(`${cert.name}-Certificate.pdf`);
  }

  return (
    <section className="page-container section">
      <div className="section-heading">
        <span>ADMIN PANEL</span>
        <h1>Internship Management</h1>
      </div>

      <button
        onClick={() => navigate("/admin/upload-certificate")}
        className="upload-certificate-btn"
      >
        Upload Student Certificate
      </button>

      <button
        onClick={() => navigate("/admin/tasks")}
        className="primary-btn"
      >
        Manage Internship Tasks
      </button>

      <h3>Total Applications: {applications.length}</h3>

      {applications.map((app) => (
        <div className="service-card dashboard-card" key={app.id}>
          <h2>{app.name}</h2>

          <p>Email: {app.email}</p>
          <p>College: {app.college}</p>
          <p>Domain: {app.domain}</p>
          <p>Duration: {app.duration}</p>

          <p>
            Status: <strong>{app.status}</strong>
          </p>

          <div className="admin-buttons">
            <button onClick={() => updateStatus(app.id, "Accepted")}>
              Accept
            </button>

            <button onClick={() => updateStatus(app.id, "Rejected")}>
              Reject
            </button>

            <button onClick={() => updateStatus(app.id, "Completed")}>
              Mark Completed
            </button>

            <button onClick={() => issueCertificate(app)}>
              Issue Certificate
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}

export default AdminDashboard;