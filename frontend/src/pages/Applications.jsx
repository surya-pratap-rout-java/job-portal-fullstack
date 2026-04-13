import { useEffect, useState } from "react";
import API from "../services/api";

function Applications() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await API.get("/applications");
      setApplications(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch applications");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Applications</h2>

     {applications.length === 0 ? (
       <p>No applications found</p>
     ) : (
       applications.map((app) => (
         <div key={app.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>

           <h3>{app.job?.title}</h3>
           <p><b>Company:</b> {app.job?.company}</p>
           <p><b>Location:</b> {app.job?.location}</p>
           <p><b>Your Email:</b> {app.userEmail}</p>

         </div>
       ))
     )}
    </div>
  );
}

export default Applications;