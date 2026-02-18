import React from "react";
import Carousel from "./Carousel";
import Footer from "../NavbarComponent/Footer";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  const customer = JSON.parse(sessionStorage.getItem("active-customer"));
  const admin = JSON.parse(sessionStorage.getItem("active-admin"));
  const surveyor = JSON.parse(sessionStorage.getItem("active-surveyor"));

  const isLoggedIn = customer || admin || surveyor;
  const isCustomer = !!customer;

  const categories = [
    { icon: "🚗", name: "Car", label: "Insurance" },
    { icon: "🏍️", name: "Bike", label: "Insurance" },
    { icon: "💊", name: "Health", label: "Insurance", badge: "Upto 25% Off*" },
    { icon: "👨‍👩‍👧‍👦", name: "Family", label: "Health", badge: "Save On Tax*" },
    { icon: "🏢", name: "Business", label: "Insurance", badge: "NEW" },
    { icon: "🏠", name: "Home", label: "Insurance" },
  ];

  return (
    <div
      className="container-fluid"
      style={{
        backgroundColor: "#f5f7fa",
        padding: 0,
      }}
    >
      <Carousel />

      {/* Insurance Category Grid - visible to customers and guests */}
      {(isCustomer || !isLoggedIn) && (
        <div className="category-section">
          <h3 className="category-title">What are you looking for?</h3>
          <div className="row g-3">
            {categories.map((cat, index) => (
              <div className="col-6 col-md-3" key={index}>
                <div
                  className="category-card"
                  onClick={() => navigate(`/policies/category/${cat.name}`)}
                  style={{ cursor: "pointer" }}
                >
                  {cat.badge && (
                    <span className="category-badge">{cat.badge}</span>
                  )}
                  <span className="category-icon">{cat.icon}</span>
                  <div className="category-name">{cat.name}</div>
                  <div className="category-label">{cat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Policies Category Grid - visible to admin */}
      {!!admin && (
        <div className="category-section">
          <h3 className="category-title">Policies</h3>
          <div className="row g-3">
            {categories.map((cat, index) => (
              <div className="col-6 col-md-3" key={index}>
                <div
                  className="category-card"
                  onClick={() => navigate(`/admin/policies/category/${cat.name}`)}
                  style={{ cursor: "pointer" }}
                >
                  {cat.badge && (
                    <span className="category-badge">{cat.badge}</span>
                  )}
                  <span className="category-icon">{cat.icon}</span>
                  <div className="category-name">{cat.name}</div>
                  <div className="category-label">{cat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default HomePage;
