import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const HeaderCustomer = () => {
  let navigate = useNavigate();

  const user = JSON.parse(sessionStorage.getItem("active-customer"));

  const userLogout = () => {
    toast.success("logged out!!!", {
      position: "top-center",
      autoClose: 1000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
    sessionStorage.removeItem("active-customer");
    sessionStorage.removeItem("customer-jwtToken");
    setTimeout(() => {
      window.location.href = "/home";
    }, 1000);
  };

  const viewProfile = () => {
    navigate("/user/profile/detail", { state: user });
  };

  return (
    <ul className="navbar-nav ms-auto mb-2 mb-lg-0 me-3">
      <li className="nav-item">
        <Link
          to="/customer/policy/application/view"
          className="nav-link active nav-link-styled"
          aria-current="page"
        >
          My Policies
        </Link>
      </li>
      <li className="nav-item">
        <Link
          to="/customer/policy/claim/view"
          className="nav-link active nav-link-styled"
          aria-current="page"
        >
          My Claims
        </Link>
      </li>

      <li className="nav-item ms-2">
        <Link
          to=""
          className="nav-link active"
          aria-current="page"
          onClick={userLogout}
        >
          <span className="btn-logout">Logout</span>
        </Link>
        <ToastContainer />
      </li>
    </ul>
  );
};

export default HeaderCustomer;
