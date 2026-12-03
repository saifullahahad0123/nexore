import { useState } from "react";
import { Upload, CheckCircle } from "lucide-react";

export default function AdminUploadCertificate() {
  const [form, setForm] = useState({
    referenceNo: "",
    studentName: "",
    email: "",
    course: "",
  });

  const [image, setImage] = useState(null);
  const [message, setMessage] = useState("");

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setMessage("Please upload a JPG or PNG image.");
      setImage(null);
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessage("Image must be smaller than 2 MB.");
      setImage(null);
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result);
      setMessage("");
    };

    reader.readAsDataURL(file);
  };

  const publishCertificate = (e) => {
    e.preventDefault();

    if (!image) {
      setMessage("Please upload a certificate image.");
      return;
    }

    const certificates =
      JSON.parse(localStorage.getItem("certificates")) || [];

    const exists = certificates.some(
      (cert) =>
        cert.referenceNo?.toLowerCase() ===
        form.referenceNo.trim().toLowerCase()
    );

    if (exists) {
      setMessage("This reference number already exists.");
      return;
    }

    const newCertificate = {
      ...form,
      referenceNo: form.referenceNo.trim(),
      studentName: form.studentName.trim(),
      email: form.email.trim(),
      course: form.course.trim(),
      image,
      issueDate: new Date().toLocaleDateString(),
    };

    certificates.push(newCertificate);

    try {
      localStorage.setItem(
        "certificates",
        JSON.stringify(certificates)
      );

      setMessage("Certificate published successfully!");

      setForm({
        referenceNo: "",
        studentName: "",
        email: "",
        course: "",
      });

      setImage(null);
    } catch (error) {
      setMessage(
        "Storage limit reached. Use smaller certificate images."
      );
    }
  };

  return (
    <div className="admin-certificate-page">
      <div className="upload-card">
        <Upload size={45} />

        <h1>Upload Student Certificate</h1>

        <p>Upload and publish a student's internship certificate.</p>

        <form onSubmit={publishCertificate}>
          <label>Student Name</label>
          <input
            type="text"
            value={form.studentName}
            onChange={(e) =>
              setForm({ ...form, studentName: e.target.value })
            }
            required
          />

          <label>Student Email</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            required
          />

          <label>Course / Internship Domain</label>
          <input
            type="text"
            value={form.course}
            onChange={(e) =>
              setForm({ ...form, course: e.target.value })
            }
            required
          />

          <label>Certificate Reference Number</label>
          <input
            type="text"
            placeholder="Example: NEX-2026-001"
            value={form.referenceNo}
            onChange={(e) =>
              setForm({ ...form, referenceNo: e.target.value })
            }
            required
          />

          <label>Upload Certificate Photo</label>
          <input
            type="file"
            accept="image/png,image/jpeg"
            onChange={handleImage}
            required
          />

          {image && (
            <div className="upload-preview">
              <p>Certificate Preview</p>
              <img src={image} alt="Certificate preview" />
            </div>
          )}

          <button type="submit">
            <CheckCircle size={18} />
            Publish Certificate
          </button>
        </form>

        {message && <p className="upload-message">{message}</p>}
      </div>
    </div>
  );
}