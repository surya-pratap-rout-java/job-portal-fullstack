import { useEffect, useState } from "react";
import API from "../services/api";
import { getJobs, applyJob } from "../services/jobService";
import { useNavigate } from "react-router-dom";


function Jobs() {
     const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);

 useEffect(() => {
   fetchJobs();
   fetchApplications();
 }, []);

  const fetchJobs = async () => {
    try {
      const res = await API.get("/jobs");
      setJobs(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch jobs ");
    }
  };
const fetchApplications = async () => {
  try {
    const res = await API.get("/applications");

    // extract job IDs
    const appliedIds = res.data.map(app => app.job.id);

    setAppliedJobs(appliedIds);
  } catch (err) {
    console.error(err);
  }
};
const handleApply = async (jobId) => {
  try {
    const token = localStorage.getItem("token");
    const email = localStorage.getItem("email");

    await applyJob(jobId, email, token);
    setAppliedJobs(prev => [...prev, jobId]);

    alert("Applied successfully ✅");
  } catch (error) {
    console.error(error);
    alert("Failed to apply ❌");
  }
};

 return (
   <div style={{ padding: "20px" }}>
     <h2>Available Jobs</h2>

     {jobs.length === 0 ? (
       <p>No jobs found</p>
     ) : (
       jobs.map((job) => (
         <div key={job.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
           <h3>{job.title}</h3>
           <p><b>Company:</b> {job.company}</p>
           <p><b>Location:</b> {job.location}</p>
           <p>{job.description}</p>

           {appliedJobs.includes(job.id) ? (
             <button disabled style={{ background: "gray", color: "white" }}>
               Applied ✅
             </button>
           ) : (
             <button onClick={() => handleApply(job.id)}>
               Apply
             </button>
           )}
           <button onClick={() => navigate("/post-job")}>
             Post Job
           </button>
         </div>
       ))
     )}
   </div>
 );
}

export default Jobs;