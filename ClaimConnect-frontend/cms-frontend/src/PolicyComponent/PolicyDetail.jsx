import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import axios from "axios";

const PolicyDetail = () => {
  let navigate = useNavigate();

  const { policyId } = useParams();

  const customer = JSON.parse(sessionStorage.getItem("active-customer"));

  const [policy, setPolicy] = useState({});

  const retrievePolicy = async () => {
    const response = await axios.get(
      "http://localhost:9000/api/policy/fetch?policyId=" + policyId
    );
    return response.data;
  };

  useEffect(() => {
    const getAllPolicy = async () => {
      const res = await retrievePolicy();
      if (res) {
        setPolicy(res.policies[0]);
      }
    };
    getAllPolicy();
  }, []);

  const applyPolicy = (policyId) => {
    if (!customer) {
      alert("Please login as Customer");
    } else {
      fetch("http://localhost:9000/api/policy/application/add", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerId: customer.id,
          policyId: policyId,
        }),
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

  return (
    <div className="ap-page">
      <div className="container-fluid" style={{ maxWidth: "900px", padding: "2rem 1rem" }}>
        {/* Policy Details Card */}
        <div className="ap-card" style={{ maxWidth: "700px", margin: "0 auto" }}>
          <div className="ap-card-header">
            <span className="ap-card-icon">📋</span>
            <h4 className="ap-card-title">Policy Details</h4>
          </div>

          <div className="pd-info-grid">
            <div className="pd-info-item">
              <span className="pd-info-icon">🛡️</span>
              <div>
                <div className="pd-info-label">Policy Name</div>
                <div className="pd-info-value">{policy.name}</div>
              </div>
            </div>
            <div className="pd-info-item">
              <span className="pd-info-icon">🔖</span>
              <div>
                <div className="pd-info-label">Policy ID</div>
                <div className="pd-info-value">{policy.policyId}</div>
              </div>
            </div>
            <div className="pd-info-item">
              <span className="pd-info-icon">📝</span>
              <div>
                <div className="pd-info-label">Description</div>
                <div className="pd-info-value">{policy.description}</div>
              </div>
            </div>
            <div className="pd-info-item">
              <span className="pd-info-icon">📅</span>
              <div>
                <div className="pd-info-label">Plan</div>
                <div className="pd-info-value">{policy.plan}</div>
              </div>
            </div>
            <div className="pd-info-item">
              <span className="pd-info-icon">💰</span>
              <div>
                <div className="pd-info-label">Premium Amount</div>
                <div className="pd-info-value">₹{policy.premiumAmount}</div>
              </div>
            </div>
          </div>

          {/* Coverage Details */}
          {policy.coverageDetailsList && policy.coverageDetailsList.length > 0 && (
            <>
              <div className="ap-card-header" style={{ marginTop: "1.5rem" }}>
                <span className="ap-card-icon">🔒</span>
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
                    {policy.coverageDetailsList.map((coverage, i) => (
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

          {/* Apply Button */}
          {customer && (
            <button
              onClick={() => applyPolicy(policy.id)}
              className="ap-btn"
              style={{ marginTop: "1.25rem" }}
            >
              Apply for this Policy
              <span className="ap-btn-arrow">→</span>
            </button>
          )}
          <ToastContainer />
        </div>
      </div>
    </div>
  );
};

export default PolicyDetail;
