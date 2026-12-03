import { useState } from "react";

function AdminTasks() {

  const [applications] = useState(() =>
    JSON.parse(localStorage.getItem("applications") || "[]")
  );

  const [tasks, setTasks] = useState(() =>
    JSON.parse(localStorage.getItem("internshipTasks") || "[]")
  );

  const [form, setForm] = useState({
    studentEmail: "",
    title: "",
    description: "",
    deadline: ""
  });

  function handleChange(e) {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  }

  function assignTask(e) {

    e.preventDefault();

    const student = applications.find(
      (app) => app.email === form.studentEmail
    );

    if (!student || student.status !== "Accepted") {
      alert("Select an accepted internship student.");
      return;
    }

    const newTask = {
      id: Date.now(),
      ...form,
      status: "Assigned",
      submission: ""
    };

    const updated = [...tasks, newTask];

    setTasks(updated);

    localStorage.setItem(
      "internshipTasks",
      JSON.stringify(updated)
    );

    setForm({
      studentEmail: "",
      title: "",
      description: "",
      deadline: ""
    });

    alert("Task assigned successfully!");

  }

  function reviewTask(id, status) {

    const updated = tasks.map((task) =>
      task.id === id
        ? { ...task, status }
        : task
    );

    setTasks(updated);

    localStorage.setItem(
      "internshipTasks",
      JSON.stringify(updated)
    );

  }

  return (

    <section className="section page-container">

      <div className="section-heading">

        <span>ADMIN MANAGEMENT</span>

        <h1>Internship Tasks</h1>

      </div>

      {/* Assign Task */}

      <form
        className="application-form"
        onSubmit={assignTask}
      >

        <h2>Assign New Task</h2>

        <select
          name="studentEmail"
          value={form.studentEmail}
          onChange={handleChange}
          required
        >

          <option value="">Select Student</option>

          {applications
            .filter((app) => app.status === "Accepted")
            .map((student) => (

              <option
                key={student.id}
                value={student.email}
              >
                {student.name} - {student.email}
              </option>

            ))}

        </select>

        <input
          name="title"
          placeholder="Task Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Task Description"
          value={form.description}
          onChange={handleChange}
          required
          rows="4"
        />

        <label>Deadline</label>

        <input
          type="date"
          name="deadline"
          value={form.deadline}
          onChange={handleChange}
          required
        />

        <button className="primary-btn">
          Assign Task
        </button>

      </form>

      {/* Task Management */}

      <div style={{ marginTop: "60px" }}>

        <h2>All Assigned Tasks</h2>

        {tasks.map((task) => (

          <div className="service-card dashboard-card" key={task.id}>

            <h3>{task.title}</h3>

            <p>Student: {task.studentEmail}</p>

            <p>{task.description}</p>

            <p>Deadline: {task.deadline}</p>

            <p>Status: {task.status}</p>

            {task.submission && (

              <div className="submission-box">

                <h3>Student Submission</h3>

                <p>{task.submission}</p>

              </div>

            )}

            {task.status === "Submitted" && (

              <div className="admin-buttons">

                <button
                  onClick={() => reviewTask(task.id, "Approved")}
                >
                  Approve
                </button>

                <button
                  onClick={() =>
                    reviewTask(task.id, "Revision Required")
                  }
                >
                  Request Revision
                </button>

              </div>

            )}

            {task.status === "Revision Required" && (

              <p>Waiting for student to resubmit.</p>

            )}

          </div>

        ))}

      </div>

    </section>

  );

}

export default AdminTasks;