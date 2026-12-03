import { useState } from "react";
import { Search, Download, ShieldCheck } from "lucide-react";

export default function Certificate() {
  const [referenceNo, setReferenceNo] = useState("");
  const [certificate, setCertificate] = useState(null);
  const [searched, setSearched] = useState(false);

  const verifyCertificate = (e) => {
    e.preventDefault();

    const certificates =
      JSON.parse(localStorage.getItem("certificates")) || [];

    const found = certificates.find(
      (cert) =>
        cert.referenceNo?.toLowerCase() ===
        referenceNo.trim().toLowerCase()
    );

    setCertificate(found || null);
    setSearched(true);
  };

  return (
    <div className="student-certificate-page">
      <div className="certificate-search-card">
        <ShieldCheck size={55} />

        <h1>Student Certificate Verification</h1>

        <p>
          Enter your certificate reference number to view and download
          your certificate.
        </p>

        <form onSubmit={verifyCertificate}>
          <input
            type="text"
            placeholder="Enter Reference Number"
            value={referenceNo}
            onChange={(e) => setReferenceNo(e.target.value)}
            required
          />

          <button type="submit">
            <Search size={18} />
            Find Certificate
          </button>
        </form>
      </div>

      {searched && !certificate && (
        <div className="certificate-not-found">
          <h2>Certificate Not Found</h2>
          <p>
            No certificate was found for reference number:
            {" "}{referenceNo}
          </p>
          <p>Please check your reference number.</p>
        </div>
      )}

      {certificate && (
        <div className="student-certificate-result">
          <div className="certificate-success">
            <ShieldCheck size={30} />
            <div>
              <h2>Certificate Record Found</h2>
              <p>
                A certificate record with this reference number exists.
              </p>
            </div>
          </div>

          <div className="student-details">
            <p><strong>Student:</strong> {certificate.studentName}</p>
            <p><strong>Email:</strong> {certificate.email}</p>
            <p><strong>Course:</strong> {certificate.course}</p>
            <p><strong>Reference No:</strong> {certificate.referenceNo}</p>
            <p><strong>Issue Date:</strong> {certificate.issueDate}</p>
          </div>

          <div className="certificate-image">
            <img
              src={certificate.image}
              alt="Student internship certificate"
            />
          </div>

          <a
            href={certificate.image}
            download={`${certificate.referenceNo}-Certificate.jpg`}
            className="download-certificate"
          >
            <Download size={19} />
            Download Certificate
          </a>
        </div>
      )}
    </div>
  );
}