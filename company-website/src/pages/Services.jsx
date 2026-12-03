import {
  Globe,
  Smartphone,
  Gamepad2,
  Code,
  Brain,
  Palette
} from "lucide-react";

function Services() {
  const services = [
    { icon: <Globe />, title: "Website Development", desc: "Business, portfolio and e-commerce websites." },
    { icon: <Smartphone />, title: "Mobile Applications", desc: "Android and iOS application development." },
    { icon: <Gamepad2 />, title: "Game Development", desc: "2D and 3D game development." },
    { icon: <Code />, title: "Software Development", desc: "Custom software for businesses." },
    { icon: <Brain />, title: "AI & Machine Learning", desc: "AI-based digital solutions." },
    { icon: <Palette />, title: "UI/UX Design", desc: "Modern and user-friendly interfaces." }
  ];

  return (
    <section className="section page-container">
      <div className="section-heading">
        <span>OUR EXPERTISE</span>
        <h1>What We Offer</h1>
      </div>

      <div className="service-grid">
        {services.map((item, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;