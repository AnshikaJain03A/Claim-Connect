import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SurveyorHeader = () => {
  let navigate = useNavigate();

  const user = JSON.parse(sessionStorage.getItem("active-surveyor"));
  console.log(user);

  const surveyorLogout = () => {
    toast.success("logged out!!!", {
      position: "top-center",
      autoClose: 1000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
    sessionStorage.removeItem("active-surveyor");
    sessionStorage.removeItem("surveyor-jwtToken");
    setTimeout(() => {
      window.location.href = "/home";
    }, 1000);
  };
  return (
    <ul className="navbar-nav ms-auto mb-2 mb-lg-0 me-3">
      <li className="nav-item">
        <Link
          to="/surveyor/policy/customer/claims"
          className="nav-link active nav-link-styled"
          aria-current="page"
        >
          Assigned Claims
        </Link>
      </li>

      <li className="nav-item ms-2">
        <Link
          to=""
          className="nav-link active"
          aria-current="page"
          onClick={surveyorLogout}
        >
          <span className="btn-logout">Logout</span>
        </Link>
        <ToastContainer />
      </li>
    </ul>
  );
};

export default SurveyorHeader;
