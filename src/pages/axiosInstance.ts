import axios from "axios";
export const instance = axios.create({
  baseURL: "http://localhost:2345",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});
