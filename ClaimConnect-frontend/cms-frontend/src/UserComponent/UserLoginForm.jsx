import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate, Link } from "react-router-dom";

const UserLoginForm = () => {
  let navigate = useNavigate();

  const [loginRequest, setLoginRequest] = useState({
    emailId: "",
    password: "",
    role: "",
  });

  const [focusedField, setFocusedField] = useState("");

  const handleUserInput = (e) => {
    setLoginRequest({ ...loginRequest, [e.target.name]: e.target.value });
  };

  const loginAction = (e) => {
    fetch("http://localhost:9000/api/user/login", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(loginRequest),
    })
      .then((result) => {
        console.log("result", result);
        result.json().then((res) => {
          if (res.success) {
            toast.success(res.responseMessage, {
              position: "top-center",
              autoClose: 1000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
            });
            setTimeout(() => {
              window.location.href = "/home";
            }, 1000);

            if (res.user.role === "admin") {
              sessionStorage.setItem("active-admin", JSON.stringify(res.user));
              sessionStorage.setItem("admin-jwtToken", res.jwtToken);
            } else if (res.user.role === "customer") {
              sessionStorage.setItem(
                "active-customer",
                JSON.stringify(res.user)
              );
              sessionStorage.setItem("customer-jwtToken", res.jwtToken);
            } else if (res.user.role === "surveyor") {
              sessionStorage.setItem(
                "active-surveyor",
                JSON.stringify(res.user)
              );
              sessionStorage.setItem("surveyor-jwtToken", res.jwtToken);
            }
          } else {
            toast.error(res.responseMessage, {
              position: "top-center",
              autoClose: 1000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
            });
          }
        });
      })
      .catch((error) => {
        console.error(error);
        toast.error("It seems server is down", {
          position: "top-center",
          autoClose: 1000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
      });
    e.preventDefault();
  };

  return (
    <div className="login-page">
      {/* Animated background orbs */}
      <div className="login-orb login-orb-1"></div>
      <div className="login-orb login-orb-2"></div>
      <div className="login-orb login-orb-3"></div>

      <div className="login-container">
        {/* Left side - Illustration */}
        <div className="login-illustration">
          <div className="login-illustration-content">
            <div className="login-shield-icon">🛡️</div>
            <h2 className="login-illust-title">Welcome Back</h2>
            <p className="login-illust-subtitle">
              Secure your future with ClaimConnect's comprehensive coverage.
              Login to manage your policies, claims, and more.
            </p>
            <div className="login-features">
              <div className="login-feature-item">
                <span className="login-feature-icon">✓</span>
                <span>Instant Policy Access</span>
              </div>
              <div className="login-feature-item">
                <span className="login-feature-icon">✓</span>
                <span>Quick Claim Processing</span>
              </div>
              <div className="login-feature-item">
                <span className="login-feature-icon">✓</span>
                <span>24/7 Support Available</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right side - Form */}
        <div className="login-form-side">
          <div className="login-glass-card">
            <div className="login-card-header">
              <h3 className="login-card-title">Sign In</h3>
              <p className="login-card-subtitle">Enter your credentials to continue</p>
            </div>

            <form onSubmit={loginAction}>
              <div className="login-field-group">
                <label className="login-label">User Role</label>
                <div className={`login-input-wrapper ${focusedField === "role" ? "focused" : ""}`}>
                  <span className="login-input-icon">👤</span>
                  <select
                    onChange={handleUserInput}
                    onFocus={() => setFocusedField("role")}
                    onBlur={() => setFocusedField("")}
                    className="login-input login-select"
                    name="role"
                  >
                    <option value="0">Select Role</option>
                    <option value="admin">Admin</option>
                    <option value="customer">Customer</option>
                    <option value="surveyor">Surveyor</option>
                  </select>
                </div>
              </div>

              <div className="login-field-group">
                <label className="login-label">Email Address</label>
                <div className={`login-input-wrapper ${focusedField === "email" ? "focused" : ""}`}>
                  <span className="login-input-icon">📧</span>
                  <input
                    type="email"
                    className="login-input"
                    name="emailId"
                    placeholder="you@example.com"
                    onChange={handleUserInput}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField("")}
                    value={loginRequest.emailId}
                  />
                </div>
              </div>

              <div className="login-field-group">
                <label className="login-label">Password</label>
                <div className={`login-input-wrapper ${focusedField === "password" ? "focused" : ""}`}>
                  <span className="login-input-icon">🔒</span>
                  <input
                    type="password"
                    className="login-input"
                    name="password"
                    placeholder="••••••••"
                    onChange={handleUserInput}
                    onFocus={() => setFocusedField("password")}
                    onBlur={() => setFocusedField("")}
                    value={loginRequest.password}
                    autoComplete="on"
                  />
                </div>
              </div>

              <button type="submit" className="login-btn">
                Sign In
                <span className="login-btn-arrow">→</span>
              </button>
              <ToastContainer />
            </form>

            <div className="login-divider">
              <span>or</span>
            </div>

            <div className="login-register-link">
              New user?{" "}
              <Link to="/user/customer/register">
                Create an account
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserLoginForm;
