import { Link } from "react-router-dom";
import {
  Code,
  Smartphone,
  Gamepad2,
  Brain,
  ArrowRight,
  Laptop,
  Rocket
} from "lucide-react";
import { motion } from "framer-motion";

function Home() {
  const services = [
    { icon: <Code />, title: "Web Development", desc: "Modern and responsive websites." },
    { icon: <Smartphone />, title: "App Development", desc: "Powerful mobile applications." },
    { icon: <Gamepad2 />, title: "Game Development", desc: "Creative gaming experiences." },
    { icon: <Brain />, title: "AI & ML", desc: "Intelligent software solutions." }
  ];

  return (
    <div>
      <section className="hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="badge">WELCOME TO NEXORA TECHNOLOGIES</span>

          <h1>
            We Build The <span>Digital Future</span>
          </h1>

          <p>
            We transform innovative ideas into powerful websites,
            applications, games and software solutions.
          </p>

          <div className="hero-buttons">
            <Link to="/services" className="primary-btn">
              Explore Services <ArrowRight size={18} />
            </Link>

            <Link to="/internships" className="secondary-btn">
              Explore Internships
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          animate={{ y: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
        >
          <div className="code-card">
            <Laptop size={90} />
            <h2>Innovate.</h2>
            <h2>Develop.</h2>
            <h2>Grow.</h2>
            <Rocket size={35} />
          </div>
        </motion.div>
      </section>

      <section className="section">
        <div className="section-heading">
          <span>WHAT WE DO</span>
          <h2>Our Services</h2>
          <p>Technology solutions for tomorrow's businesses.</p>
        </div>

        <div className="service-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="internship-banner">
        <div>
          <span>BUILD YOUR CAREER</span>
          <h2>Learn. Build. Experience.</h2>
          <p>
            Explore project-based internship opportunities
            and develop practical technical skills.
          </p>
        </div>

        <Link to="/internships" className="primary-btn">
          Explore Programs <ArrowRight />
        </Link>
      </section>
    </div>
  );
}

export default Home;