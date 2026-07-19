import { useEffect, useState } from "react";
import API from "../api";

function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await API.get("/posts?category=Project");
      setProjects(res.data.posts);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container py-5">

      <div className="text-center mb-5">
        <h1 className="fw-bold">Student Projects</h1>
        <p className="text-muted">
          Explore innovative projects built by students.
        </p>
      </div>

      {projects.length === 0 ? (
        <div className="text-center">
          <h5>No projects available.</h5>
        </div>
      ) : (
        <div className="row g-4">
          {projects.map((project) => (
            <div className="col-lg-4" key={project._id}>
              <div className="dashboard-card p-4 h-100">

                <h4 className="fw-bold">
                  {project.title}
                </h4>

                <p className="text-muted">
                  {project.description}
                </p>

                <small className="text-secondary">
                  Posted by {project.author?.name}
                </small>

              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default Projects;