export default function Footer() {
  return (
    <footer className="custom-footer">
      <div className="container">
        <div className="row gy-4">
          {/* Brand + tagline */}
          <div className="col-12 col-md-6 col-lg-4">
            <h3 className="footer-brand">
              Brand<span>Logo</span>
            </h3>
            <p className="footer-tagline">
              Aap ke liye behtareen products aur services laane ka waada,
              har din thori behtar.
            </p>
            <div className="social-icons">
              <a href="#" aria-label="Facebook">F</a>
              <a href="#" aria-label="Twitter">X</a>
              <a href="#" aria-label="Instagram">I</a>
              <a href="#" aria-label="LinkedIn">L</a>
            </div>
          </div>

          {/* Quick links */}
          <div className="col-6 col-md-3 col-lg-2">
            <h6 className="footer-heading">Company</h6>
            <ul className="footer-links">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h6 className="footer-heading">Support</h6>
            <ul className="footer-links">
              <li><a href="#">Help Center</a></li>
              <li><a href="#">FAQs</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Use</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-12 col-md-12 col-lg-4">
            <h6 className="footer-heading">Stay Updated</h6>
            <p className="footer-tagline">
              Naye updates aur offers seedha apni email pe paayen.
            </p>
            <div className="d-flex footer-newsletter">
              <input
                type="email"
                className="form-control"
                placeholder="Apna email likhein"
              />
              <button className="btn btn-subscribe" type="button">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <hr />

        <div className="footer-bottom d-flex flex-column flex-md-row justify-content-between align-items-center">
          <span>&copy; 2026 BrandLogo. All rights reserved.</span>
          <div className="footer-bottom-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}