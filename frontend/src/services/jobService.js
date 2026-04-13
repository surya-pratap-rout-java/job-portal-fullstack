import axios from "axios";

const BASE_URL = "http://localhost:8080";


export const getJobs = (token) => {
  return axios.get(`${BASE_URL}/jobs`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};


export const applyJob = (jobId, email, token) => {
  return axios.post(
    `${BASE_URL}/applications/${jobId}?email=${email}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};