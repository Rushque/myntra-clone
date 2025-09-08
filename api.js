import axios from "axios";

const api = axios.create({
  baseURL: "https://myntra-clone-dq14.onrender.com",
  timeout: 120000,
});

export default api;
