import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "../NavbarComponent/Footer";

const AdminCategoryPolicies = () => {
  const { categoryName } = useParams();
  const [policies, setPolicies] = useState([]);
  const [loading, setLoading] = useState(true);
  const admin_jwtToken = sessionStorage.getItem("admin-jwtToken");

  const categoryIcons = {
    Car: "🚗",
    Bike: "🏍️",
    Health: "💊",
    Family: "👨‍👩‍👧‍👦",
    Business: "🏢",
    Home: "🏠",
  };

  const fetchPolicies = async () => {
    try {
      const response = await axios.get(
        "http://localhost:9000/api/policy/fetch/all"
      );
      if (response.data && response.data.policies) {
        const filtered = response.data.policies.filter((p) =>
          p.name?.toLowerCase().includes(categoryName.toLowerCase())
        );
        setPolicies(filtered);
      }
    } catch (error) {
      console.error("Error fetching policies:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPolicies();
  }, [categoryName]);

  const deletePolicy = async (policyId, policyName) => {
    if (!window.confirm(`Are you sure you want to delete "${policyName}"?`)) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:9000/api/policy/delete/${policyId}`,
        {
          method: "DELETE",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: "Bearer " + admin_jwtToken,
          },
        }
      );
      const res = await response.json();
      if (res.success) {
        toast.success(res.responseMessage || "Policy deleted successfully", {
          position: "top-center",
          autoClose: 1000,
        });
        // Remove from list without re-fetching
        setPolicies((prev) => prev.filter((p) => p.id !== policyId));
      } else {
        toast.error(res.responseMessage || "Failed to delete policy", {
          position: "top-center",
          autoClose: 2000,
        });
      }
    } catch (error) {
      console.error("Error deleting policy:", error);
      toast.error("It seems server is down", {
        position: "top-center",
        autoClose: 2000,
      });
    }
  };

  return (
    <div className="ap-page" style={{ minHeight: "80vh" }}>
      <div
        className="container-fluid"
        style={{ maxWidth: "1000px", padding: "2rem 1rem" }}
      >
        {/* Header */}
        <div className="ap-card" style={{ marginBottom: "1.5rem" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            <div
              style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}
            >
              <span style={{ fontSize: "2.5rem" }}>
                {categoryIcons[categoryName] || "🛡️"}
              </span>
              <div>
                <h3
                  style={{ margin: 0, color: "#1e293b", fontWeight: 700 }}
                >
                  {categoryName} Insurance
                </h3>
                <p
                  style={{
                    margin: 0,
                    color: "#64748b",
                    fontSize: "0.9rem",
                  }}
                >
                  {policies.length}{" "}
                  {policies.length === 1 ? "policy" : "policies"} available
                  &nbsp;•&nbsp; Admin View
                </p>
              </div>
            </div>
            <Link
              to="/home"
              className="ap-btn"
              style={{
                width: "auto",
                padding: "0.5rem 1.25rem",
                marginTop: 0,
                fontSize: "0.85rem",
              }}
            >
              ← Back to Home
            </Link>
          </div>
        </div>

        {/* Policies Grid */}
        {loading ? (
          <div
            className="ap-card"
            style={{ textAlign: "center", padding: "3rem" }}
          >
            <p style={{ color: "#64748b", fontSize: "1rem" }}>
              Loading policies...
            </p>
          </div>
        ) : policies.length > 0 ? (
          <div className="row row-cols-1 row-cols-md-2 g-4">
            {policies.map((policy) => (
              <div className="col" key={policy.id}>
                <div
                  className="card car-card h-100"
                  style={{ textDecoration: "none" }}
                >
                  <div className="card-body">
                    <h5 className="policy-card-name">{policy.name}</h5>
                    <p className="policy-card-detail">
                      <b>Description:</b> {policy.description}
                    </p>
                    <p className="policy-card-detail">
                      <b>Plan:</b> {policy.plan}
                    </p>
                    <p className="policy-card-amount">
                      Premium: ₹{policy.premiumAmount}
                    </p>
                    <div
                      style={{
                        display: "flex",
                        gap: "0.75rem",
                        marginTop: "1rem",
                      }}
                    >
                      <Link
                        to={`/policy/${policy.id}/detail`}
                        className="ap-btn"
                        style={{
                          width: "auto",
                          padding: "0.45rem 1.1rem",
                          marginTop: 0,
                          fontSize: "0.85rem",
                          textDecoration: "none",
                        }}
                      >
                        👁️ View Details
                      </Link>
                      <button
                        onClick={() => deletePolicy(policy.id, policy.name)}
                        style={{
                          padding: "0.45rem 1.1rem",
                          fontSize: "0.85rem",
                          fontWeight: 700,
                          border: "none",
                          borderRadius: "0.75rem",
                          background:
                            "linear-gradient(135deg, #dc2626 0%, #ef4444 100%)",
                          color: "#ffffff",
                          cursor: "pointer",
                          transition: "all 0.25s ease",
                        }}
                        onMouseOver={(e) => {
                          e.target.style.transform = "translateY(-2px)";
                          e.target.style.boxShadow =
                            "0 6px 20px rgba(220, 38, 38, 0.35)";
                        }}
                        onMouseOut={(e) => {
                          e.target.style.transform = "translateY(0)";
                          e.target.style.boxShadow = "none";
                        }}
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div
            className="ap-card"
            style={{ textAlign: "center", padding: "3rem" }}
          >
            <span
              style={{
                fontSize: "3rem",
                display: "block",
                marginBottom: "1rem",
              }}
            >
              📭
            </span>
            <h4 style={{ color: "#1e293b", marginBottom: "0.5rem" }}>
              No Policies Found
            </h4>
            <p style={{ color: "#64748b" }}>
              There are no {categoryName} insurance policies at the moment.
            </p>
            <Link
              to="/home"
              className="ap-btn ap-btn-secondary"
              style={{
                width: "auto",
                display: "inline-flex",
                padding: "0.5rem 1.5rem",
                marginTop: "0.5rem",
              }}
            >
              Browse All Categories
            </Link>
          </div>
        )}
      </div>
      <ToastContainer />
      <Footer />
    </div>
  );
};

export default AdminCategoryPolicies;
