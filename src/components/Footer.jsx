import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaGraduationCap,
} from "react-icons/fa";

function Footer() {
  return (
    <footer
      className="mt-5"
      style={{
        background: "#111827",
        color: "white",
      }}
    >
      <div className="container py-5">

        <div className="row">

          <div className="col-lg-4 mb-4">

            <h3 className="fw-bold">
              <FaGraduationCap className="me-2" />
              CampusConnect
            </h3>

            <p className="text-light mt-3">
              A platform where students connect, collaborate,
              share resources and build projects together.
            </p>

          </div>

          <div className="col-lg-4 mb-4">

            <h5 className="fw-bold mb-3">
              Quick Links
            </h5>

            <p>Home</p>
            <p>Events</p>
            <p>Resources</p>
            <p>Projects</p>

          </div>

          <div className="col-lg-4">

            <h5 className="fw-bold mb-3">
              Follow Us
            </h5>

            <div className="d-flex gap-4 fs-4">

              <FaGithub />
              <FaLinkedin />
              <FaInstagram />

            </div>

          </div>

        </div>

        <hr />

        <p className="text-center mb-0">
          © 2026 CampusConnect. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;