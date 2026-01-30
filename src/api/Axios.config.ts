import axios from "axios";

export const api = axios.create({
  baseURL: "https://localhost:7130",
  headers: {
    "Content-Type": "application/json",
  },
});