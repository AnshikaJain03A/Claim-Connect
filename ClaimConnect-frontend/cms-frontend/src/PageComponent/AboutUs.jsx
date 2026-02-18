const AboutUs = () => {
  return (
    <div className="container mt-5 mb-5">
      <div className="card shadow-sm border-0" style={{ borderRadius: "1rem" }}>
        <div className="card-body p-5">
          <h2 style={{ color: "#1e293b", fontWeight: 700, marginBottom: "1.5rem" }}>
            About Us
          </h2>
          <p style={{ color: "#475569", fontSize: "1.05rem", lineHeight: 1.8 }}>
            Welcome to <strong style={{ color: "#2563eb" }}>ClaimConnect</strong> — your trusted
            partner in comprehensive insurance solutions. We are dedicated to providing
            secure, reliable, and easy-to-manage insurance policies designed to protect
            what matters most to you.
          </p>
          <p style={{ color: "#475569", fontSize: "1.05rem", lineHeight: 1.8 }}>
            With years of experience in the insurance industry, we offer a wide range
            of coverage options including health, car, home, and business insurance.
            Our platform is built to simplify the insurance process, making it easy for
            customers to browse, apply for, and manage their policies — all from one place.
          </p>

          <div className="row mt-4">
            <div className="col-md-4 text-center mb-3">
              <div style={{ fontSize: "2.5rem" }}>🛡️</div>
              <h5 style={{ color: "#1e293b", fontWeight: 600, marginTop: "0.5rem" }}>Trusted Coverage</h5>
              <p style={{ color: "#64748b", fontSize: "0.9rem" }}>Comprehensive protection for every need</p>
            </div>
            <div className="col-md-4 text-center mb-3">
              <div style={{ fontSize: "2.5rem" }}>⚡</div>
              <h5 style={{ color: "#1e293b", fontWeight: 600, marginTop: "0.5rem" }}>Fast Claims</h5>
              <p style={{ color: "#64748b", fontSize: "0.9rem" }}>Quick and hassle-free claim processing</p>
            </div>
            <div className="col-md-4 text-center mb-3">
              <div style={{ fontSize: "2.5rem" }}>💬</div>
              <h5 style={{ color: "#1e293b", fontWeight: 600, marginTop: "0.5rem" }}>24/7 Support</h5>
              <p style={{ color: "#64748b", fontSize: "0.9rem" }}>Dedicated customer service team</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
