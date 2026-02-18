import { useState, useEffect } from "react";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";

const UserRegister = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    emailId: "",
    password: "",
    contact: "",
    street: "",
    city: "",
    pincode: "",
    role: "",
    age: "",
    gender: "",
  });

  const [focusedField, setFocusedField] = useState("");

  useEffect(() => {
    if (document.URL.indexOf("customer") !== -1) {
      setUser(prev => ({ ...prev, role: "customer" }));
    } else if (document.URL.indexOf("surveyor") !== -1) {
      setUser(prev => ({ ...prev, role: "surveyor" }));
    } else if (document.URL.indexOf("irda") !== -1) {
      setUser(prev => ({ ...prev, role: "irda" }));
    }
  }, []);

  const getRoleLabel = () => {
    switch (user.role) {
      case "customer": return "Customer";
      case "surveyor": return "Surveyor";
      case "irda": return "IRDA";
      default: return "User";
    }
  };

  const handleUserInput = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const saveUser = (e) => {
    e.preventDefault();

    let jwtToken;

    if (!user.firstName.trim()) {
      alert("First Name is required");
    } else if (!user.lastName.trim()) {
      alert("Last Name is required");
    } else if (!user.emailId.trim()) {
      alert("Email is required");
    } else if (!user.password.trim()) {
      alert("Password is required");
    } else if (user.gender === "") {
      alert("Select Gender");
    } else if (!user.contact || Number(user.contact) <= 0) {
      alert("Phone number must be a positive number");
    } else if (user.contact.length !== 10) {
      alert("Phone number must be exactly 10 digits");
    } else if (!user.age || Number(user.age) <= 0) {
      alert("Age must be a positive number");
    } else if (!user.pincode || Number(user.pincode) <= 0) {
      alert("Pincode must be a positive number");
    } else if (!user.street.trim()) {
      alert("Street is required");
    } else if (!user.city.trim()) {
      alert("City is required");
    } else {
      fetch("http://localhost:9000/api/user/register", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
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
                navigate("/user/login");
              }, 1000);
            } else if (!res.success) {
              toast.error(res.responseMessage, {
                position: "top-center",
                autoClose: 1000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
              });

              setTimeout(() => {
                window.location.reload(true);
              }, 1000);
            } else {
              toast.error("It seems server is down", {
                position: "top-center",
                autoClose: 1000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
              });

              setTimeout(() => {
                window.location.reload(true);
              }, 1000);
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
          setTimeout(() => {
            window.location.reload(true);
          }, 1000);
        });
    }
  };

  const renderField = (icon, label, name, type = "text", placeholder = "") => (
    <div className="reg-field">
      <label className="reg-label">{label}</label>
      <div className={`reg-input-wrap ${focusedField === name ? "reg-focused" : ""}`}>
        <span className="reg-icon">{icon}</span>
        <input
          type={type}
          className="reg-input"
          name={name}
          placeholder={placeholder}
          onChange={handleUserInput}
          onFocus={() => setFocusedField(name)}
          onBlur={() => setFocusedField("")}
          value={user[name]}
        />
      </div>
    </div>
  );

  return (
    <div className="reg-page">
      {/* Background glass panels */}
      <div className="reg-bg-panel reg-bg-1"></div>
      <div className="reg-bg-panel reg-bg-2"></div>

      <div className="reg-card">
        {/* Header */}
        <div className="reg-header">
          <div className="reg-shield">🛡️</div>
          <h2 className="reg-title">Create {getRoleLabel()} Account</h2>
          <p className="reg-subtitle">Join ClaimConnect — manage policies, claims & more</p>
        </div>

        {/* Form */}
        <form onSubmit={saveUser}>
          <div className="reg-grid">
            {renderField("👤", "First Name", "firstName", "text", "John")}
            {renderField("👤", "Last Name", "lastName", "text", "Doe")}
            {renderField("📧", "Email", "emailId", "email", "you@example.com")}
            {renderField("🔒", "Password", "password", "password", "••••••••")}
            {renderField("📱", "Contact", "contact", "number", "9876543210")}
            {renderField("🎂", "Age", "age", "number", "25")}

            <div className="reg-field">
              <label className="reg-label">Gender</label>
              <div className={`reg-input-wrap ${focusedField === "gender" ? "reg-focused" : ""}`}>
                <span className="reg-icon">⚧</span>
                <select
                  name="gender"
                  onChange={handleUserInput}
                  onFocus={() => setFocusedField("gender")}
                  onBlur={() => setFocusedField("")}
                  className="reg-input reg-select"
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
            </div>

            {renderField("🏠", "Street", "street", "text", "123 Main Street")}
            {renderField("🏙️", "City", "city", "text", "Gurugram")}
            {renderField("📮", "Pincode", "pincode", "number", "400001")}
          </div>

          <button type="submit" className="reg-btn">
            Register {getRoleLabel()}
            <span className="reg-btn-arrow">→</span>
          </button>
          <ToastContainer />
        </form>

        <div className="reg-divider"><span>or</span></div>

        <div className="reg-footer-link">
          Already have an account?{" "}
          <Link to="/user/login">Sign in here</Link>
        </div>
      </div>
    </div>
  );
};

export default UserRegister;
