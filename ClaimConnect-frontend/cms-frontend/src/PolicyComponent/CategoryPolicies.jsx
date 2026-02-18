import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import PolicyCard from "./PolicyCard";
import Footer from "../NavbarComponent/Footer";

const CategoryPolicies = () => {
  const { categoryName } = useParams();
  const [policies, setPolicies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
    fetchPolicies();
  }, [categoryName]);

  const categoryIcons = {
    Car: "🚗",
    Bike: "🏍️",
    Health: "💊",
    Family: "👨‍👩‍👧‍👦",
    Business: "🏢",
    Home: "🏠",
  };

  return (
    <div className="ap-page" style={{ minHeight: "80vh" }}>
      <div className="container-fluid" style={{ maxWidth: "1000px", padding: "2rem 1rem" }}>
        {/* Header */}
        <div className="ap-card" style={{ marginBottom: "1.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <span style={{ fontSize: "2.5rem" }}>{categoryIcons[categoryName] || "🛡️"}</span>
              <div>
                <h3 style={{ margin: 0, color: "#1e293b", fontWeight: 700 }}>
                  {categoryName} Insurance
                </h3>
                <p style={{ margin: 0, color: "#64748b", fontSize: "0.9rem" }}>
                  {policies.length} {policies.length === 1 ? "policy" : "policies"} available
                </p>
              </div>
            </div>
            <Link to="/home" className="ap-btn" style={{ width: "auto", padding: "0.5rem 1.25rem", marginTop: 0, fontSize: "0.85rem" }}>
              ← Back to Home
            </Link>
          </div>
        </div>

        {/* Policies Grid */}
        {loading ? (
          <div className="ap-card" style={{ textAlign: "center", padding: "3rem" }}>
            <p style={{ color: "#64748b", fontSize: "1rem" }}>Loading policies...</p>
          </div>
        ) : policies.length > 0 ? (
          <div className="row row-cols-1 row-cols-md-2 g-4">
            {policies.map((policy) => (
              <PolicyCard item={policy} key={policy.id} />
            ))}
          </div>
        ) : (
          <div className="ap-card" style={{ textAlign: "center", padding: "3rem" }}>
            <span style={{ fontSize: "3rem", display: "block", marginBottom: "1rem" }}>📭</span>
            <h4 style={{ color: "#1e293b", marginBottom: "0.5rem" }}>No Policies Found</h4>
            <p style={{ color: "#64748b" }}>
              There are no {categoryName} insurance policies available at the moment.
            </p>
            <Link to="/home" className="ap-btn ap-btn-secondary" style={{ width: "auto", display: "inline-flex", padding: "0.5rem 1.5rem", marginTop: "0.5rem" }}>
              Browse All Categories
            </Link>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default CategoryPolicies;
