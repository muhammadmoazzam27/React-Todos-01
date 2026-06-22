const features = [
  {
    icon: "⚡",
    title: "Fast Performance",
    desc: "Lightning speed loading times jo aapke users ko engaged rakhte hain, har platform par.",
  },
  {
    icon: "🔒",
    title: "Secure by Design",
    desc: "End-to-end encryption aur best security practices, aapka data hamesha protected.",
  },
  {
    icon: "📈",
    title: "Smart Analytics",
    desc: "Real-time insights aur reports jo aapko behtar decisions lene me madad karte hain.",
  },
  {
    icon: "🤝",
    title: "24/7 Support",
    desc: "Hamari team hamesha available hai, kisi bhi waqt madad ke liye.",
  },
  {
    icon: "🎨",
    title: "Fully Customizable",
    desc: "Apni brand ke mutabiq har component ko easily customize karein.",
  },
  {
    icon: "🚀",
    title: "Easy Scalability",
    desc: "Chote business se enterprise tak, hamara platform aap ke saath grow karta hai.",
  },
];

const Home = () => {
  return (
    <>

      <main className="home-page">
        {/* HERO SECTION */}
        <section className="hero-section">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <span className="hero-badge">🚀 Naya Launch — v2.0</span>
                <h1>Apna business <span>aagay le jayen</span> smart tareeqe se</h1>
                <p className="lead"> Hamara platform aap ko har wo tool deta hai jo aap ko apna business grow karne, customers manage karne aur results achieve karne ke liye chahiye.</p>
                <div>
                  <button className="btn btn-hero-primary" type="button">Get Started Free</button>
                  <button className="btn btn-hero-secondary" type="button">Watch Demo</button>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="hero-visual">
                  <div className="hero-card">
                    <div className="stat-row">
                      <div className="stat-box">
                        <h3>98%</h3>
                        <span>Satisfaction</span>
                      </div>
                      <div className="stat-box">
                        <h3>24/7</h3>
                        <span>Support</span>
                      </div>
                      <div className="stat-box">
                        <h3>10k+</h3>
                        <span>Users</span>
                      </div>
                    </div>
                    <div className="progress-bar-custom">
                      <div style={{ width: "85%" }}></div>
                    </div>
                    <div className="progress-bar-custom">
                      <div style={{ width: "65%" }}></div>
                    </div>
                    <div className="progress-bar-custom">
                      <div style={{ width: "92%" }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS STRIP */}
        <section className="stats-strip">
          <div className="container">
            <div className="row">
              <div className="col-6 col-md-3 stat-item">
                <h2>10<span>k+</span></h2>
                <p>Active Users</p>
              </div>
              <div className="col-6 col-md-3 stat-item">
                <h2>250<span>+</span></h2>
                <p>Projects Done</p>
              </div>
              <div className="col-6 col-md-3 stat-item">
                <h2>98<span>%</span></h2>
                <p>Client Satisfaction</p>
              </div>
              <div className="col-6 col-md-3 stat-item">
                <h2>15<span>+</span></h2>
                <p>Countries Reached</p>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="features-section">
          <div className="container text-center">
            <span className="section-label">Why Choose Us</span>
            <h2 className="section-title">Sab kuch jo aap ko chahiye</h2>
            <p className="section-sub">Hamare features design kiye gaye hain taake aap ka kaam asaan,fast aur secure ho — bilkul shuru se end tak.</p>

            <div className="row g-4">
              {features.map((f, i) => (
                <div className="col-12 col-md-6 col-lg-4" key={i}>
                  <div className="feature-card text-start">
                    <div className="feature-icon">{f.icon}</div>
                    <h5>{f.title}</h5>
                    <p>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="cta-section">
          <div className="container">
            <h2>Aaj hi shuru karein, bilkul free</h2>
            <p> Koi credit card nahi chahiye. 14-din ka free trial lein aur khud dekhein ke hum aap ki kaise madad kar sakte hain.</p>
            <button className="btn btn-cta" type="button">Start Free Trial</button>
          </div>
        </section>
      </main>

    </>
  );
}


export default Home