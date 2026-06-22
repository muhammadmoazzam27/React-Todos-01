const contactInfo = [
  {
    icon: "📍",
    title: "Hamara Address",
    desc: "Shahrah-e-Faisal, Karachi, Sindh, Pakistan",
  },
  {
    icon: "📞",
    title: "Call Us",
    desc: "+92 300 1234567",
  },
  {
    icon: "✉️",
    title: "Email Us",
    desc: "support@brandlogo.com",
  },
];

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // form submit logic yahan add karein
  };

  return (
    <section className="contact-section">
      <div className="container">
        <div className="text-center">
          <span className="section-label">Contact Us</span>
          <h2 className="section-title">Hum se rabta karein</h2>
          <p className="section-sub mx-auto"> Koi sawal hai ya kisi project par baat karni hai? Neeche form fill karein, hum jald hi reply karenge.</p>
        </div>

        <div className="row gy-4 align-items-start">
          {/* Info side */}
          <div className="col-lg-5">
            <div className="contact-info-list">
              {contactInfo.map((item, i) => (
                <div className="contact-info-card" key={i}>
                  <div className="info-icon">{item.icon}</div>
                  <div>
                    <h6>{item.title}</h6>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="social-icons">
              <a href="#" aria-label="Facebook">F</a>
              <a href="#" aria-label="Twitter">X</a>
              <a href="#" aria-label="Instagram">I</a>
              <a href="#" aria-label="LinkedIn">L</a>
            </div>
          </div>

          {/* Form side */}
          <div className="col-lg-7">
            <div className="contact-form-card">
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <label className="form-label">Pura Naam</label>
                    <input type="text" className="form-control" placeholder="Apna naam likhein" required />
                  </div>
                  <div className="col-12 col-md-6">
                    <label className="form-label">Email Address</label>
                    <input type="email" className="form-control" placeholder="aapka@email.com" required />
                  </div>
                  <div className="col-12 col-md-6">
                    <label className="form-label">Phone Number</label>
                    <input type="tel" className="form-control" placeholder="+92 300 1234567" />
                  </div>
                  <div className="col-12 col-md-6">
                    <label className="form-label">Subject</label>
                    <select className="form-select">
                      <option>General Inquiry</option>
                      <option>Support</option>
                      <option>Partnership</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label">Aap ka Message</label>
                    <textarea className="form-control" rows="4" placeholder="Apna message yahan likhein..." required></textarea>
                  </div>
                  <div className="col-12">
                    <button className="btn btn-send" type="submit">Message Bhejen</button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact