const projects = [
  {
    name: "FunnRide",
    category: "Transport Booking",
    description: "A shared transport booking and passenger matching platform."
  },
  {
    name: "Student Management",
    category: "Web Application",
    description: "A platform to manage student information and activities."
  },
  {
    name: "E-Commerce Platform",
    category: "Online Shopping",
    description: "A modern online shopping platform."
  },
  {
    name: "AI Chatbot",
    category: "Artificial Intelligence",
    description: "An intelligent chatbot interface."
  }
];

function Projects() {
  return (
    <section className="section page-container">
      <div className="section-heading">
        <span>OUR WORK</span>
        <h1>Featured Projects</h1>
      </div>

      <div className="service-grid">
        {projects.map((project, index) => (
          <div className="service-card project-card" key={index}>
            <span>{project.category}</span>
            <h2>{project.name}</h2>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;