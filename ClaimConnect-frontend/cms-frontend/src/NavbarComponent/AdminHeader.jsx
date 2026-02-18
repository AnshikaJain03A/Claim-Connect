import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminHeader = () => {
  let navigate = useNavigate();

  const user = JSON.parse(sessionStorage.getItem("active-admin"));
  console.log(user);

  const adminLogout = () => {
    toast.success("logged out!!!", {
      position: "top-center",
      autoClose: 1000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
    sessionStorage.removeItem("active-admin");
    sessionStorage.removeItem("admin-jwtToken");
    setTimeout(() => {
      window.location.href = "/home";
    }, 1000);
  };
  return (
    <ul className="navbar-nav ms-auto mb-2 mb-lg-0 me-3">
      <li className="nav-item">
        <Link
          to="/admin/policy/add"
          className="nav-link active nav-link-styled"
          aria-current="page"
        >
          Add Policy
        </Link>
      </li>
      <li className="nav-item">
        <Link
          to="/admin/customer/policy/application/all"
          className="nav-link active nav-link-styled"
          aria-current="page"
        >
          Applications
        </Link>
      </li>
      <li className="nav-item">
        <Link
          to="/admin/policy/claim/view"
          className="nav-link active nav-link-styled"
          aria-current="page"
        >
          Claims
        </Link>
      </li>
      <li className="nav-item">
        <Link
          to="/user/admin/register"
          className="nav-link active nav-link-styled"
          aria-current="page"
        >
          Register Admin
        </Link>
      </li>
      <li className="nav-item">
        <Link
          to="/user/surveyor/register"
          className="nav-link active nav-link-styled"
          aria-current="page"
        >
          Register Surveyor
        </Link>
      </li>

      <li className="nav-item">
        <Link
          to="/admin/customer/all"
          className="nav-link active nav-link-styled"
          aria-current="page"
        >
          Customers
        </Link>
      </li>
      <li className="nav-item">
        <Link
          to="/admin/surveyor/all"
          className="nav-link active nav-link-styled"
          aria-current="page"
        >
          Surveyors
        </Link>
      </li>

      <li className="nav-item ms-2">
        <Link
          to=""
          className="nav-link active"
          aria-current="page"
          onClick={adminLogout}
        >
          <span className="btn-logout">Logout</span>
        </Link>
        <ToastContainer />
      </li>
    </ul>
  );
};

export default AdminHeader;
