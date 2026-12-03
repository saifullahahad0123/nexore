import { useState } from "react";
import certificates from "../data/certificates";
import "./Certificate.css";

function Certificate() {
  const [referenceNo, setReferenceNo] = useState("");
  const [certificate, setCertificate] = useState(null);
  const [error, setError] = useState("");

  function handleSearch(e) {
    e.preventDefault();

    const result = certificates.find(
      (item) =>
        item.referenceNo.toLowerCase() ===
        referenceNo.trim().toLowerCase()
    );

    if (result) {
      setCertificate(result);
      setError("");
    } else {
      setCertificate(null);
      setError("Certificate not found. Please check your reference number.");
    }
  }

  return (
    <div className="certificate-page">
      <div className="certificate-header">
        <span className="certificate-tag">NEXORE TECHNOLOGIES</span>

        <h1>Certificate Verification</h1>

        <p>
          Verify your internship certificate using your unique
          certificate reference number.
        </p>
      </div>

      <form className="certificate-search" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Enter Reference Number"
          value={referenceNo}
          onChange={(e) => setReferenceNo(e.target.value)}
          required
        />

        <button type="submit">Search Certificate</button>
      </form>

      {error && (
        <div className="certificate-error">
          {error}
        </div>
      )}

      {certificate && (
        <div className="certificate-result">
          <div className="verified-badge">
            ✓ Certificate Found
          </div>

          <h2>Certificate Details</h2>

          <div className="certificate-details">
            <p>
              <strong>Reference Number:</strong>
              <span>{certificate.referenceNo}</span>
            </p>

            <p>
              <strong>Student Name:</strong>
              <span>{certificate.studentName}</span>
            </p>

            <p>
              <strong>Course:</strong>
              <span>{certificate.course}</span>
            </p>

            <p>
              <strong>Issue Date:</strong>
              <span>{certificate.issueDate}</span>
            </p>
          </div>

          <div className="certificate-preview">
            <img
              src={certificate.image}
              alt="Student Certificate"
            />
          </div>

          <a
            href={certificate.image}
            download
            className="certificate-download"
          >
            Download Certificate ↓
          </a>
        </div>
      )}
    </div>
  );
}

export default Certificate;