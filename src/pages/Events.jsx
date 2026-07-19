import { useEffect, useState } from "react";

function Events() {

  const [events, setEvents] = useState([]);

  const token = localStorage.getItem("token");


  useEffect(() => {
    fetchEvents();
  }, []);


  const fetchEvents = async () => {

    try {

      const res = await fetch("http://localhost:5000/api/events", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await res.json();

      setEvents(data);

    } catch(error) {

      console.log(error);

    }

  };


  const registerEvent = async(id)=>{

    try{

      const res = await fetch(
        `http://localhost:5000/api/events/${id}/register`,
        {
          method:"POST",
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      );


      const data = await res.json();

      alert(data.message);


    }catch(error){

      console.log(error);

    }

  };


  return (

    <div>

      <h1>Campus Events</h1>


      {
        events.length === 0 ? (

          <p>No events available</p>

        ) : (

          events.map((event)=>(

            <div key={event._id}>

              <h2>{event.title}</h2>

              <p>{event.description}</p>

              <p>
                Date: {new Date(event.date).toDateString()}
              </p>

              <p>
                Venue: {event.venue}
              </p>


              <button onClick={()=>registerEvent(event._id)}>
                Register
              </button>


              <hr/>

            </div>

          ))

        )
      }


    </div>

  );

}

export default Events;