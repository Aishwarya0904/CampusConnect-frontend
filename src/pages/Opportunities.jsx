import { useEffect, useState } from "react";
import API from "../api";

function Opportunities() {
  const [opportunities, setOpportunities] = useState([]);

  useEffect(() => {
    fetchOpportunities();
  }, []);

  const fetchOpportunities = async () => {
    try {
      const res = await API.get("/posts?category=Opportunity");
      setOpportunities(res.data.posts);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container py-5">

      <div className="text-center mb-5">
        <h1 className="fw-bold">Opportunities</h1>
        <p className="text-muted">
          Internships, jobs, competitions and career opportunities.
        </p>
      </div>

      {opportunities.length === 0 ? (
        <div className="text-center">
          <h5>No opportunities available.</h5>
        </div>
      ) : (
        <div className="row g-4">
          {opportunities.map((item) => (
            <div className="col-lg-4" key={item._id}>
              <div className="dashboard-card p-4 h-100">

                <h4 className="fw-bold">{item.title}</h4>

                <p className="text-muted">
                  {item.description}
                </p>

                <small className="text-secondary">
                  Posted by {item.author?.name}
                </small>

              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default Opportunities;