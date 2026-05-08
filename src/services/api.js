import axios from "axios";

const API = axios.create({
  baseURL: "http://10.40.16.104:8000/api",
});

export default API;