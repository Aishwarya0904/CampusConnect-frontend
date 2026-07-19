import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "var(--background)",
      }}
    >
      <div className="text-center">

        <h1
          className="fw-bold"
          style={{
            fontSize: "6rem",
            color: "var(--primary)",
          }}
        >
          404
        </h1>

        <h3 className="fw-bold mb-3">
          Page Not Found
        </h3>

        <p className="text-muted mb-4">
          The page you're looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="btn btn-primary px-4"
        >
          Go Home
        </Link>

      </div>
    </div>
  );
}

export default NotFound;