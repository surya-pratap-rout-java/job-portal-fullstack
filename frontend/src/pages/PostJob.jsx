import { useState } from "react";
import API from "../services/api";



function PostJob() {

  const [job, setJob] = useState({
    title: "",
    description: "",
    company: "",
    location: ""
  });

 const handlePostJob = async (e) => {
   e.preventDefault();

   try {
     await API.post("/jobs", job);
     alert("Job posted successfully ✅");
   } catch (error) {
     console.error(error);
     alert("Failed to post job ❌");
   }
 };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Post Job</h2>

      <input
        placeholder="Title"
        onChange={(e) => setJob({ ...job, title: e.target.value })}
      /><br /><br />

      <input
        placeholder="Company"
        onChange={(e) => setJob({ ...job, company: e.target.value })}
      /><br /><br />

      <input
        placeholder="Location"
        onChange={(e) => setJob({ ...job, location: e.target.value })}
      /><br /><br />

      <textarea
        placeholder="Description"
        onChange={(e) => setJob({ ...job, description: e.target.value })}
      /><br /><br />

      <button onClick={handlePostJob}>
              Post Job
            </button>
    </div>
  );
}

export default PostJob;