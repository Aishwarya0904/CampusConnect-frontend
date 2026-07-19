function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div
      style={{
        background: "var(--background)",
        minHeight: "100vh",
      }}
    >
      <div className="container py-5">

        <div className="row justify-content-center">

          <div className="col-lg-6">

            <div className="dashboard-card p-5 text-center">

              <img
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
  user?.name || "User"
)}&background=5B4BDB&color=fff`}
                alt="Profile"
                className="rounded-circle mb-4"
                style={{
                  width: "120px",
                  height: "120px",
                }}
              />

              <h2 className="fw-bold">
                {user?.name}
              </h2>

              <p className="text-muted mb-4">
                {user?.email}
              </p>

              <hr />

              <div className="text-start mt-4">

                <h6>
                  <strong>Name:</strong> {user?.name}
                </h6>

                <h6 className="mt-3">
                  <strong>Email:</strong> {user?.email}
                </h6>

                <h6 className="mt-3">
                  <strong>Role:</strong> {user?.role}
                </h6>

              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Profile;