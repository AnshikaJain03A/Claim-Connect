import { Link } from "react-router-dom";

const Footer = () => {
  const isLoggedIn =
    sessionStorage.getItem("active-customer") ||
    sessionStorage.getItem("active-admin") ||
    sessionStorage.getItem("active-surveyor");

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 col-md-6 mb-4 mb-md-0">
            <h5 className="footer-brand">🛡️ ClaimConnect</h5>
            <p className="footer-desc">
              Your trusted partner in comprehensive insurance solutions.
              We provide coverage for health, auto, home, and business
              to protect what matters most to you.
            </p>
          </div>

          <div className="col-lg-2 col-md-6 mb-4 mb-md-0">
            <h6 className="footer-heading">Quick Links</h6>
            <ul className="list-unstyled footer-links">
              <li><Link to="/home">Home</Link></li>
              <li><Link to="/aboutus">About Us</Link></li>
              <li><Link to="/contactus">Contact Us</Link></li>
              {!isLoggedIn && <li><Link to="/user/login">Login</Link></li>}
            </ul>
          </div>

          <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
            <h6 className="footer-heading">Insurance Products</h6>
            <ul className="list-unstyled footer-links">
              <li><a href="#!">Car Insurance</a></li>
              <li><a href="#!">Health Insurance</a></li>
              <li><a href="#!">Home Insurance</a></li>
              <li><a href="#!">Business Insurance</a></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
            <h6 className="footer-heading">Contact Us</h6>
            <ul className="list-unstyled footer-links">
              <li>📧 support@claimconnect.com</li>
              <li>📞 +91 1234 567 890</li>
              <li>📍 Gurugram, India</li>
            </ul>
          </div>
        </div>

        <hr style={{ borderColor: "#cbd5e1" }} />

        <div className="text-center pb-3">
          <span style={{ color: "#64748b", fontSize: "0.85rem" }}>
            © 2025 ClaimConnect. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
