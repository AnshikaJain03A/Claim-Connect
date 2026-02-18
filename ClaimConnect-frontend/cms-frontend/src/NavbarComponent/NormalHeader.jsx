import { Link, useLocation } from "react-router-dom";

const NormalHeader = () => {
  const location = useLocation();
  const isRegisterPage = location.pathname.includes("/register");
  const isLoginPage = location.pathname.includes("/login");

  return (
    <ul className="navbar-nav ms-auto mb-2 mb-lg-0 me-3">
      {!isRegisterPage && (
        <li className="nav-item">
          <Link
            to="/user/customer/register"
            className="nav-link active nav-link-styled"
            aria-current="page"
          >
            Register
          </Link>
        </li>
      )}
      {!isLoginPage && (
        <li className="nav-item ms-2">
          <Link to="/user/login" className="nav-link active" aria-current="page">
            <span className="btn-login">Login</span>
          </Link>
        </li>
      )}
    </ul>
  );
};

export default NormalHeader;
