const services = [
  {
    icon: "💻",
    title: "Web Development",
    desc: "Modern, fast aur responsive websites jo har device par perfectly chalti hain.",
  },
  {
    icon: "📱",
    title: "App Development",
    desc: "iOS aur Android ke liye smooth, user-friendly mobile applications.",
  },
  {
    icon: "🎯",
    title: "Digital Marketing",
    desc: "SEO, social media aur ads se apni brand ki reach barhayen.",
  },
  {
    icon: "🛠️",
    title: "UI/UX Design",
    desc: "Aesthetic aur functional designs jo users ko engage rakhte hain.",
  },
  {
    icon: "☁️",
    title: "Cloud Solutions",
    desc: "Scalable aur secure cloud infrastructure aap ke business ke liye.",
  },
  {
    icon: "🔧",
    title: "Maintenance & Support",
    desc: "Hamesha available technical support aur regular updates.",
  },
];

const Services = () => {
  return (
    <section className="services-section">
      <div className="container">
        <span className="section-label">Our Services</span>
        <h2 className="section-title">Hum kya offer karte hain</h2>
        <p className="section-sub"> Hamari services aap ke business ki har zaroorat ko poora karne ke liye design ki gayi hain — shuru se le kar growth tak.</p>

        <div className="row g-4">
          {services.map((s, i) => (
            <div className="col-12 col-md-6 col-lg-4" key={i}>
              <div className="service-card">
                <span className="service-number">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="service-icon">{s.icon}</div>
                <h5>{s.title}</h5>
                <p>{s.desc}</p>
                <a href="#" className="service-link">Learn More →</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services