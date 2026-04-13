import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      <Link to="/jobs">Jobs</Link> |{" "}
      <Link to="/post-job">Post Job</Link> |{" "}
      <Link to="/applications">My Applications</Link> |{" "}

      {token ? (
        <button onClick={handleLogout}>Logout</button>
      ) : (
        <>
          <Link to="/">Login</Link> |{" "}
          <Link to="/register">Register</Link>
        </>
      )}
    </div>
  );
}

export default Navbar;