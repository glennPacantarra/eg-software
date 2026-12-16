import axios from "axios";
// soon to be put in ENV File
const api = axios.create({
  baseURL: "http://127.0.0.1:8000/v1/api/scraps",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
