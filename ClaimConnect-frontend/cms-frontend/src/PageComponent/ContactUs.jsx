const ContactUs = () => {
  return (
    <div className="container mt-5 mb-5">
      <div className="card shadow-sm border-0" style={{ borderRadius: "1rem" }}>
        <div className="card-body p-5">
          <h2 style={{ color: "#1e293b", fontWeight: 700, marginBottom: "1.5rem" }}>
            Contact Us
          </h2>
          <p style={{ color: "#475569", fontSize: "1.05rem", lineHeight: 1.8, marginBottom: "2rem" }}>
            Have questions or need assistance? We're here to help! Reach out to us
            through any of the channels below, and our team will get back to you promptly.
          </p>

          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="text-center p-4" style={{ backgroundColor: "#f8fafc", borderRadius: "0.75rem" }}>
                <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>📧</div>
                <h6 style={{ color: "#1e293b", fontWeight: 600 }}>Email</h6>
                <p style={{ color: "#2563eb", marginBottom: 0 }}>support@claimconnect.com</p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="text-center p-4" style={{ backgroundColor: "#f8fafc", borderRadius: "0.75rem" }}>
                <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>📞</div>
                <h6 style={{ color: "#1e293b", fontWeight: 600 }}>Phone</h6>
                <p style={{ color: "#2563eb", marginBottom: 0 }}>+91 1234 567 890</p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="text-center p-4" style={{ backgroundColor: "#f8fafc", borderRadius: "0.75rem" }}>
                <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>📍</div>
                <h6 style={{ color: "#1e293b", fontWeight: 600 }}>Address</h6>
                <p style={{ color: "#2563eb", marginBottom: 0 }}>Gurugram, Maharashtra, India</p>
              </div>
            </div>
          </div>

          <div className="text-center mt-3">
            <p style={{ color: "#64748b", fontSize: "0.9rem" }}>
              Our office hours: Monday – Friday, 9:00 AM – 6:00 PM IST
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
