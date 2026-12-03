function Contact() {
  function submitContact(e) {
    e.preventDefault();
    alert("Thank you! Your message has been received in this demo.");
    e.target.reset();
  }

  return (
    <section className="form-section">
      <form className="application-form" onSubmit={submitContact}>
        <h1>Contact Us</h1>
        <p>Let's discuss your next project.</p>

        <input placeholder="Your Name" required />

        <input type="email" placeholder="Your Email" required />

        <input placeholder="Subject" required />

        <textarea placeholder="Your Message" rows="5" required />

        <button className="primary-btn">
          Send Message
        </button>
      </form>
    </section>
  );
}

export default Contact;