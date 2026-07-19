import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

function Home() {
  const [posts, setPosts] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await API.get("/posts");
      setPosts(res.data.posts);
    } catch (err) {
      console.log(err);
    }
  };

  const deletePost = async (id) => {
    try {
      await API.delete(`/posts/${id}`);
      fetchPosts();
    } catch (err) {
      alert(err.response?.data?.message || "Delete Failed");
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case "Event":
        return "#5B4BDB";
      case "Resource":
        return "#14B8A6";
      case "Project":
        return "#F59E0B";
      case "Opportunity":
        return "#0EA5E9";
      default:
        return "#6B7280";
    }
  };

  return (
    <>
      {/* Hero */}

      <section
        className="py-5"
        style={{
          background: "var(--background)",
        }}
      >
        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-6">

              <span
                className="px-3 py-2 rounded-pill"
                style={{
                  background: "rgba(91,75,219,.12)",
                  color: "var(--primary)",
                  fontWeight: 600,
                }}
              >
                🎓 Student Community Platform
              </span>

              <h1
                className="fw-bold mt-4"
                style={{
                  fontSize: "3.8rem",
                  lineHeight: "1.15",
                }}
              >
                Connect.
                <br />
                Collaborate.
                <br />
                <span style={{ color: "var(--primary)" }}>
                  Grow Together.
                </span>
              </h1>

              <p
                className="mt-4"
                style={{
                  color: "#64748B",
                  fontSize: "1.15rem",
                }}
              >
                CampusConnect is your one-stop platform to discover campus
                events, share study resources, collaborate on projects and
                explore career opportunities.
              </p>

              {!localStorage.getItem("token") && (
                <div className="mt-4">

                  <Link
                    to="/login"
                    className="btn btn-primary me-3"
                  >
                    Login
                  </Link>

                  <Link
                    to="/signup"
                    className="btn btn-outline-primary"
                  >
                    Sign Up
                  </Link>

                </div>
              )}

            </div>

            <div className="col-lg-6 text-center mt-5 mt-lg-0">

              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900"
                alt="Students"
                className="img-fluid rounded-4"
              />

            </div>

          </div>

        </div>
      </section>

      {/* Latest Posts */}

      <section className="py-5">

        <div className="container">

          <div className="text-center mb-5">

            <h2 className="fw-bold">
              Latest Campus Posts
            </h2>

            <p className="text-muted">
              Stay updated with everything happening on campus.
            </p>

          </div>

          {posts.length === 0 ? (

            <div className="text-center py-5">
              <h4>No posts available yet.</h4>
              <p className="text-muted">
                Be the first one to share something!
              </p>
            </div>

          ) : (

            <div className="row g-4">

              {posts.map((post) => (

                <div
                  className="col-lg-4"
                  key={post._id}
                >

                  <div
                    className="dashboard-card p-4 h-100"
                    style={{
                      borderRadius: "18px",
                    }}
                  >

                    <span
                      className="badge mb-3"
                      style={{
                        background: getCategoryColor(post.category),
                        color: "#fff",
                        padding: "8px 14px",
                        borderRadius: "20px",
                      }}
                    >
                      {post.category}
                    </span>

                    <h4 className="fw-bold">
                      {post.title}
                    </h4>

                    <p className="text-muted">
                      {post.description}
                    </p>

                    <div className="d-flex justify-content-between align-items-center mt-4">

                      <small className="text-secondary">
                        👤 {post.author?.name}
                      </small>

                      <small className="text-muted">
                        {new Date(post.createdAt).toLocaleDateString()}
                      </small>

                    </div>

                    {user?.role === "admin" && (

                      <button
                        className="btn btn-danger btn-sm w-100 mt-3"
                        onClick={() => deletePost(post._id)}
                      >
                        Delete Post
                      </button>

                    )}

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </section>

      

    </>
  );
}

export default Home;