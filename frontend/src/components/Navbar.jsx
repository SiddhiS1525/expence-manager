import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/dashboard">Expense Manager</Link>

        <div>
          <Link className="btn btn-outline-light me-2" to="/expenses">Expenses</Link>
          <Link className="btn btn-outline-light me-2" to="/profile">Profile</Link>
          <Link
            className="btn btn-danger"
            onClick={() => {
              localStorage.removeItem("token");
              window.location.href = "/login";
            }}
          >
            Logout
          </Link>
        </div>
      </div>
    </nav>
  );
}
