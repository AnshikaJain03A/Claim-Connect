import { useState } from "react";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";

const AdminRegisterForm = () => {
  const navigate = useNavigate();
  const admin_jwtToken = sessionStorage.getItem("admin-jwtToken");

  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    emailId: "",
    password: "",
    contact: "",
    street: "",
    city: "",
    pincode: "",
    role: "admin",
    age: "",
    gender: "",
  });

  const [focusedField, setFocusedField] = useState("");

  const handleUserInput = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const registerAdmin = (e) => {
    e.preventDefault();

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
      fetch("http://localhost:9000/api/user/admin/register", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: "Bearer " + admin_jwtToken,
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
                navigate("/home");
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
          <h2 className="reg-title">Create Admin Account</h2>
          <p className="reg-subtitle">Register a new administrator for ClaimConnect</p>
        </div>

        {/* Form */}
        <form onSubmit={registerAdmin}>
          <div className="reg-grid">
            {renderField("👤", "First Name", "firstName", "text", "John")}
            {renderField("👤", "Last Name", "lastName", "text", "Doe")}
            {renderField("📧", "Email", "emailId", "email", "admin@example.com")}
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
            Register Admin
            <span className="reg-btn-arrow">→</span>
          </button>
          <ToastContainer />
        </form>
      </div>
    </div>
  );
};

export default AdminRegisterForm;
