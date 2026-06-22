const checklistItems = [
  "10+ saal ka tajurba is industry me",
  "Expert team jo aap ke goals samajhti hai",
  "Transparent pricing, koi hidden charges nahi",
  "24/7 dedicated customer support",
];

const About = () => {
  return (
    <section className="about-section">
      <div className="container">
        <div className="row align-items-center gy-5">
          {/* Visual side */}
          <div className="col-lg-6 order-lg-1 order-2">
            <div className="about-visual">
              <div className="about-image-card">
                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80" alt="Our team working together" />
              </div>
              <div className="floating-card">
                <div className="floating-icon">🏆</div>
                <div>
                  <h4>8+ Saal</h4>
                  <span>Industry Experience</span>
                </div>
              </div>
            </div>
          </div>

          {/* Text side */}
          <div className="col-lg-6 order-lg-2 order-1">
            <span className="section-label">About Us</span>
            <h2 className="section-title"> Hum aap ki kahani ko <span>digital success</span> me badalte hain</h2>
            <p className="about-text"> Hum ek passionate team hain jo businesses ko grow karne aur apne customers tak behtar tareeqe se pohanchne me madad karte hain. Hamara maqsad hai aap ko simple, reliable aur powerful tools dena jo waqai kaam karein.</p>

            <ul className="about-checklist">
              {checklistItems.map((item, i) => (
                <li key={i}>
                  <span className="check-icon">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button className="btn btn-about" type="button">Hamare Baray Me Jaanein</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default  About