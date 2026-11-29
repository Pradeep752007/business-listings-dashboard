import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export const getSummary = () => API.get("/dashboard/summary");
export const getCities = () => API.get("/dashboard/cities");
export const getCategories = () => API.get("/dashboard/categories");
export const getSources = () => API.get("/dashboard/sources");
export const getListings = () => API.get("/listings");