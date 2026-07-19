import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import API from "../api";

function Dashboard() {
  const [post, setPost] = useState({
    category: "Event",
    title: "",
    description: "",
  });

  const handleChange = (e) => {
    setPost({
      ...post,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/posts", post);

      alert("Post Created Successfully!");

      setPost({
        category: "Event",
        title: "",
        description: "",
      });

      window.location.href = "/";
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create post");
    }
  };

  return (
    <div
      style={{
        background: "var(--background)",
        minHeight: "100vh",
      }}
    >
      <div className="container py-5">

        <div className="text-center mb-5">
          <h1 className="fw-bold">Create Campus Post</h1>
          <p className="text-muted">
            Share events, resources, opportunities or projects with students.
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-6">

            <div className="dashboard-card p-4">

              <h4 className="fw-bold mb-4">
                <FaPlus className="me-2" />
                New Post
              </h4>

              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label className="form-label">Category</label>

                  <select
                    className="form-select"
                    name="category"
                    value={post.category}
                    onChange={handleChange}
                  >
                    <option value="Event">Event</option>
                    <option value="Resource">Resource</option>
                    <option value="Project">Project</option>
                    <option value="Opportunity">Opportunity</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Title</label>

                  <input
                    type="text"
                    className="form-control"
                    name="title"
                    value={post.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">Description</label>

                  <textarea
                    className="form-control"
                    rows="5"
                    name="description"
                    value={post.description}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                >
                  Create Post
                </button>

              </form>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;