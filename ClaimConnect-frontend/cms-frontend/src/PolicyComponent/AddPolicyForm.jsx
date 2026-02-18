import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

const AddPolicyForm = () => {
  let navigate = useNavigate();

  const [addRequest, setAddRequest] = useState({
    coverageDetails: [],
  });

  const [coverageDetails, setCoverageDetails] = useState([]);

  const [coverageDetail, setCoverageDetail] = useState({
    type: "",
    description: "",
    amount: "",
  });

  const [focusedField, setFocusedField] = useState("");

  const handleUserInput = (e) => {
    setAddRequest({
      ...addRequest,
      [e.target.name]: e.target.value,
    });
  };

  const handleUserCoverageInput = (e) => {
    setCoverageDetail({
      ...coverageDetail,
      [e.target.name]: e.target.value,
    });
  };

  const addCoverage = (e) => {
    e.preventDefault();
    if (
      !coverageDetail.type ||
      !coverageDetail.description ||
      !coverageDetail.amount
    ) {
      alert("Please fill in all fields");
      return;
    }

    if (Number(coverageDetail.amount) <= 0) {
      alert("Coverage amount must be a positive number");
      return;
    }

    const newCoverageDetails = [...coverageDetails];
    newCoverageDetails.push(coverageDetail);
    setCoverageDetails(newCoverageDetails);

    setCoverageDetail({
      type: "",
      description: "",
      amount: "",
    });
  };

  const addPolicy = (e) => {
    e.preventDefault();
    if (!addRequest.name) {
      alert("Please select a policy name!!!");
    } else if (!addRequest.plan) {
      alert("Please select policy plan!!!");
    } else if (!addRequest.premiumAmount || Number(addRequest.premiumAmount) <= 0) {
      alert("Premium amount must be a positive number!!!");
    } else if (!coverageDetails || coverageDetails.length === 0) {
      alert("Please add at least one Coverage Detail!!!");
    } else {
      // Check that total coverage amount is more than premium amount
      const totalCoverage = coverageDetails.reduce(
        (sum, c) => sum + Number(c.amount || 0),
        0
      );
      if (totalCoverage <= Number(addRequest.premiumAmount)) {
        alert(
          `Total coverage amount (₹${totalCoverage}) must be more than premium amount (₹${addRequest.premiumAmount})!!!`
        );
        return;
      }
      addRequest.coverageDetails = coverageDetails;
      fetch("http://localhost:9000/api/policy/add", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(addRequest),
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
              }, 2000);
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
    }
  };

  const renderField = (icon, label, name, type, handler, value, placeholder = "") => (
    <div className="ap-field">
      <label className="ap-label">{label}</label>
      <div className={`ap-input-wrap ${focusedField === name ? "ap-focused" : ""}`}>
        <span className="ap-icon">{icon}</span>
        <input
          type={type}
          className="ap-input"
          name={name}
          placeholder={placeholder}
          onChange={handler}
          onFocus={() => setFocusedField(name)}
          onBlur={() => setFocusedField("")}
          value={value}
        />
      </div>
    </div>
  );

  const renderSelect = (icon, label, name, handler, value, options) => (
    <div className="ap-field">
      <label className="ap-label">{label}</label>
      <div className={`ap-input-wrap ${focusedField === name ? "ap-focused" : ""}`}>
        <span className="ap-icon">{icon}</span>
        <select
          name={name}
          onChange={handler}
          onFocus={() => setFocusedField(name)}
          onBlur={() => setFocusedField("")}
          className="ap-input ap-select"
          value={value}
        >
          {options.map((opt, i) => (
            <option key={i} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
    </div>
  );

  return (
    <div className="ap-page">
      <div className="container-fluid" style={{ maxWidth: "1100px", padding: "2rem 1rem" }}>
        {/* Side by side cards */}
        {/* Single Add Policy Card with Coverage */}
          <div className="ap-card" style={{ maxWidth: "600px", margin: "0 auto" }}>
            <div className="ap-card-header">
              <span className="ap-card-icon">📋</span>
              <h4 className="ap-card-title">Add Policy</h4>
            </div>

            <form>
              {renderSelect("🛡️", "Policy Name", "name", handleUserInput, addRequest.name || "", [
                { value: "", label: "Select Policy Type" },
                { value: "Car Insurance", label: "Car Insurance" },
                { value: "Bike Insurance", label: "Bike Insurance" },
                { value: "Health Insurance", label: "Health Insurance" },
                { value: "Family Insurance", label: "Family Insurance" },
                { value: "Business Insurance", label: "Business Insurance" },
                { value: "Investment Plan", label: "Investment Plan" },
              ])}

              <div className="ap-field">
                <label className="ap-label">Description</label>
                <div className={`ap-input-wrap ${focusedField === "description" ? "ap-focused" : ""}`}>
                  <span className="ap-icon">📝</span>
                  <textarea
                    className="ap-input ap-textarea"
                    name="description"
                    placeholder="Describe the policy..."
                    onChange={handleUserInput}
                    onFocus={() => setFocusedField("description")}
                    onBlur={() => setFocusedField("")}
                    value={addRequest.description}
                    rows="2"
                  />
                </div>
              </div>

              {renderSelect("📅", "Policy Plan", "plan", handleUserInput, addRequest.plan || "", [
                { value: "", label: "Select Plan" },
                { value: "Monthly", label: "Monthly" },
                { value: "Quaterly", label: "Quarterly" },
                { value: "Yearly", label: "Yearly" },
              ])}

              {renderField("💰", "Premium Amount", "premiumAmount", "number", handleUserInput, addRequest.premiumAmount, "Enter amount")}

              {/* Coverage Section Divider */}
              <div className="ap-card-header" style={{ marginTop: "1.25rem" }}>
                <span className="ap-card-icon">🔒</span>
                <h4 className="ap-card-title">Add Coverage</h4>
              </div>

              {renderSelect("📂", "Coverage Type", "type", handleUserCoverageInput, coverageDetail.type, [
                { value: "", label: "Select Type" },
                { value: "Collision", label: "Collision" },
                { value: "Comprehensive", label: "Comprehensive" },
                { value: "Liability", label: "Liability" },
                { value: "Uninsured Motorist", label: "Uninsured Motorist" },
                { value: "Medical Payment", label: "Medical Payment" },
                { value: "Roadside Assistance", label: "Roadside Assistance" },
                { value: "Rental Reimbursement", label: "Rental Reimbursement" },
                { value: "Gap Insurance", label: "Gap Insurance" },
              ])}

              <div className="ap-field">
                <label className="ap-label">Description</label>
                <div className={`ap-input-wrap ${focusedField === "cov-desc" ? "ap-focused" : ""}`}>
                  <span className="ap-icon">📝</span>
                  <textarea
                    className="ap-input ap-textarea"
                    name="description"
                    placeholder="Describe the coverage..."
                    onChange={handleUserCoverageInput}
                    onFocus={() => setFocusedField("cov-desc")}
                    onBlur={() => setFocusedField("")}
                    value={coverageDetail.description}
                    rows="2"
                  />
                </div>
              </div>

              {renderField("💵", "Coverage Amount", "amount", "number", handleUserCoverageInput, coverageDetail.amount, "Enter amount")}

              <button type="button" className="ap-btn ap-btn-secondary" onClick={addCoverage}>
                Add Coverage
                <span className="ap-btn-arrow">+</span>
              </button>
            </form>

            {/* Coverage Details Table inside same card */}
            {coverageDetails.length > 0 && (
              <>
                <div className="ap-card-header" style={{ marginTop: "1.25rem" }}>
                  <span className="ap-card-icon">📊</span>
                  <h4 className="ap-card-title">Coverage Details</h4>
                </div>
                <div className="table-responsive">
                  <table className="table table-hover text-center stylish-table">
                    <thead className="stylish-thead">
                      <tr>
                        <th scope="col">Coverage Type</th>
                        <th scope="col">Description</th>
                        <th scope="col">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {coverageDetails.map((coverage, i) => (
                        <tr className="stylish-table-row" key={i}>
                          <td><b>{coverage.type}</b></td>
                          <td><b>{coverage.description}</b></td>
                          <td><b>₹{coverage.amount}</b></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {/* Final Add Policy Button */}
            <button type="button" className="ap-btn" onClick={addPolicy} style={{ marginTop: "1rem" }}>
              Add Policy
              <span className="ap-btn-arrow">→</span>
            </button>
            <ToastContainer />
          </div>
      </div>
    </div>
  );
};

export default AddPolicyForm;
