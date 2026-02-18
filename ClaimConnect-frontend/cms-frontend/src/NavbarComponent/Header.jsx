import { Link, useLocation } from "react-router-dom";
import RoleNav from "./RoleNav";

const Header = () => {
  const location = useLocation();
  const isDarkPage =
    location.pathname.includes("/login") ||
    location.pathname.includes("/register");

  return (
    <div>
      <nav className={`navbar navbar-expand-lg navbar-main ${isDarkPage ? "navbar-dark-page" : ""}`}>
        <div className="container-fluid">
          <Link to="/" className="navbar-brand">
            <span className="navbar-brand-text">
              🛡️ ClaimConnect
            </span>
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <RoleNav />
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Header;
