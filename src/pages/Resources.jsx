import { useEffect, useState } from "react";
import API from "../api";

function Resources() {
  const [resources, setResources] = useState([]);

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    try {
      const res = await API.get("/posts?category=Resource");
      setResources(res.data.posts);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container py-5">

      <div className="text-center mb-5">
        <h1 className="fw-bold">Study Resources</h1>
        <p className="text-muted">
          Notes, PDFs and study materials shared by students.
        </p>
      </div>

      {resources.length === 0 ? (
        <div className="text-center">
          <h5>No resources available.</h5>
        </div>
      ) : (
        <div className="row g-4">
          {resources.map((resource) => (
            <div className="col-lg-4" key={resource._id}>
              <div className="dashboard-card p-4 h-100">

                <h4 className="fw-bold">
                  {resource.title}
                </h4>

                <p className="text-muted">
                  {resource.description}
                </p>

                <small className="text-secondary">
                  Posted by {resource.author?.name}
                </small>

              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default Resources;