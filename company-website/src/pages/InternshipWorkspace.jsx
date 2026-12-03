import { useState } from "react";
import { useNavigate } from "react-router-dom";

function InternshipWorkspace() {

  const navigate = useNavigate();

  const email = localStorage.getItem("loggedInStudent");

  const applications = JSON.parse(
    localStorage.getItem("applications") || "[]"
  );

  const student = applications.find(
    (app) => app.email.toLowerCase() === (email || "").toLowerCase()
  );

  const [tasks, setTasks] = useState(() => {

    const allTasks = JSON.parse(
      localStorage.getItem("internshipTasks") || "[]"
    );

    return allTasks.filter(
      (task) => task.studentEmail === email
    );

  });

  const [attendance, setAttendance] = useState(() => {

    const records = JSON.parse(
      localStorage.getItem("attendance") || "[]"
    );

    return records.filter(
      (record) => record.studentEmail === email
    );

  });

  if (!student) {

    return (
      <section className="section page-container">
        <h2>Please login first.</h2>

        <button
          className="primary-btn"
          onClick={() => navigate("/login")}
        >
          Login
        </button>
      </section>
    );

  }

  // Mark attendance

  function markAttendance() {

    const today = new Date().toISOString().split("T")[0];

    const allRecords = JSON.parse(
      localStorage.getItem("attendance") || "[]"
    );

    const alreadyMarked = allRecords.some(
      (record) =>
        record.studentEmail === email &&
        record.date === today
    );

    if (alreadyMarked) {
      alert("Attendance already marked for today.");
      return;
    }

    const newRecord = {
      studentEmail: email,
      date: today,
      status: "Present"
    };

    const updated = [...allRecords, newRecord];

    localStorage.setItem(
      "attendance",
      JSON.stringify(updated)
    );

    setAttendance(
      updated.filter(
        (record) => record.studentEmail === email
      )
    );

    alert("Attendance marked successfully!");

  }

  // Submit task

  function submitTask(taskId) {

    const submission = prompt(
      "Enter your project or task submission details:"
    );

    if (!submission || !submission.trim()) return;

    const allTasks = JSON.parse(
      localStorage.getItem("internshipTasks") || "[]"
    );

    const updated = allTasks.map((task) => {

      if (task.id === taskId) {

        return {
          ...task,
          submission: submission.trim(),
          status: "Submitted"
        };

      }

      return task;

    });

    localStorage.setItem(
      "internshipTasks",
      JSON.stringify(updated)
    );

    setTasks(
      updated.filter(
        (task) => task.studentEmail === email
      )
    );

    alert("Task submitted successfully!");

  }

  const completedTasks = tasks.filter(
    (task) => task.status === "Approved"
  ).length;

  const progress = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;

  const presentDays = attendance.length;

  return (

    <section className="section page-container">

      <div className="section-heading">

        <span>INTERNSHIP WORKSPACE</span>

        <h1>Hello, {student.name}</h1>

        <p>Manage your internship activities.</p>

      </div>

      {/* Internship Information */}

      <div className="service-grid">

        <div className="service-card">

          <h3>Internship Domain</h3>

          <p>{student.domain}</p>

        </div>

        <div className="service-card">

          <h3>Internship Duration</h3>

          <p>{student.duration}</p>

        </div>

        <div className="service-card">

          <h3>Application Status</h3>

          <p>{student.status}</p>

        </div>

      </div>

      {/* Attendance */}

      <div className="service-card dashboard-card">

        <h2>Daily Attendance</h2>

        <p>Present Days: {presentDays}</p>

        <button
          className="primary-btn"
          onClick={markAttendance}
        >
          Mark Today's Attendance
        </button>

      </div>

      {/* Progress */}

      <div className="service-card dashboard-card">

        <h2>Internship Progress</h2>

        <h1>{progress}%</h1>

        <div className="progress-bar">

          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />

        </div>

        <p>
          {completedTasks} out of {tasks.length} tasks approved.
        </p>

      </div>

      {/* Tasks */}

      <div className="dashboard-card">

        <h2>Assigned Tasks</h2>

        {tasks.length === 0 ? (

          <div className="service-card">
            <p>No tasks assigned yet.</p>
          </div>

        ) : (

          tasks.map((task) => (

            <div className="service-card" key={task.id}>

              <h3>{task.title}</h3>

              <p>{task.description}</p>

              <p>
                Deadline: {task.deadline || "Not specified"}
              </p>

              <p>
                Status: <strong>{task.status}</strong>
              </p>

              {task.status === "Assigned" && (

                <button
                  className="primary-btn"
                  onClick={() => submitTask(task.id)}
                >
                  Submit Task
                </button>

              )}

              {task.status === "Submitted" && (
                <p>Waiting for supervisor review.</p>
              )}

              {task.status === "Approved" && (
                <p>Task approved successfully!</p>
              )}

              {task.status === "Revision Required" && (
                <p>Supervisor requested a revision.</p>
              )}

            </div>

          ))

        )}

      </div>

      {/* Attendance History */}

      <div className="dashboard-card">

        <h2>Attendance History</h2>

        {attendance.map((record, index) => (

          <div className="service-card" key={index}>

            <p>Date: {record.date}</p>

            <p>Status: {record.status}</p>

          </div>

        ))}

      </div>

    </section>

  );

}

export default InternshipWorkspace;