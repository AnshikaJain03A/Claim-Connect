import { Link } from "react-router-dom";

const Carousel = () => {
  const customer = JSON.parse(sessionStorage.getItem("active-customer"));
  const admin = JSON.parse(sessionStorage.getItem("active-admin"));
  const surveyor = JSON.parse(sessionStorage.getItem("active-surveyor"));

  const isLoggedIn = customer || admin || surveyor;

  return (
    <div className="hero-section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <h1 className="hero-title">
              Insure Your Future Today
            </h1>
            <p className="hero-subtitle">
              From accidents to aspirations, we're here to safeguard your journey.
              Get comprehensive coverage for your family, health, and assets.
            </p>
            <div className="mb-3">
              <span className="hero-price">Starting from just ₹499/month</span>
            </div>
            {!isLoggedIn && (
              <Link to="/user/login">
                <button className="btn-hero">
                  Get Started →
                </button>
              </Link>
            )}
          </div>
          <div className="col-lg-5 text-center mt-4 mt-lg-0">
            <div style={{ fontSize: "8rem", lineHeight: 1 }}>🛡️</div>
            <p style={{ color: "#64748b", fontWeight: 500, marginTop: "0.5rem" }}>
              Trusted by thousands of families
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Carousel;
