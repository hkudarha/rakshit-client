import axios from "axios";
// import logo from "../assets/images/logo.png";
// import logo1 from "../assets/images/logo.png";
// import bansodlogo from "../assets/logo.png"
import logo from "../assets/newlogo.png";
import { useSelector } from "react-redux";
export const MainContent = {
  name: "Rakhshit Biodiversity Plan",
  logo: logo,
  logo1: logo,
};

export const backendConfig = {
  base: "https://api.bansod.starchainlabs.in/api",
  origin:"https://api.bansod.starchainlabs.in",

  // base: "http://192.168.1.11:6005/api",
  // origin: "http://192.168.1.11:6005",

  // base: "http://10.41.198.24:6005/api",
  // origin: "http://10.41.198.24:6005",

  // base: "https://api.yakaawaonline.com",
  // origin: "https://api.yakaawaonline.com/api",
};


// Create Axios instance
export const Axios = axios.create({
  baseURL: backendConfig.base,
  withCredentials: true,  // For sending cookies (if required)
});

// Add interceptor to attach token dynamically
Axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // You can use Redux here if needed
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    // Handle request error
    return Promise.reject(error);
  }
);

