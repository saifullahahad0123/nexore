import { Link } from "react-router-dom";

const internships = [
  "Frontend Development",
  "React.js Development",
  "Full Stack Development",
  "Java Programming",
  "Python Programming",
  "Artificial Intelligence",
  "Data Science",
  "Game Development",
  "UI/UX Design"
];

function Internships() {
  return (
    <section className="section page-container">
      <div className="section-heading">
        <span>CAREER OPPORTUNITIES</span>
        <h1>Internship Programs</h1>
        <p>Learn through practical projects and guided development.</p>
      </div>

      <div className="service-grid">
        {internships.map((item, index) => (
          <div className="service-card" key={index}>
            <h3>{item}</h3>
            <p>Project-based learning and practical experience.</p>
            <Link to="/apply" className="text-link">
              Apply Now →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Internships;