import logo from "../assets/images/hurballog1.png";
import logo1 from "../assets/images/hurballog1.png";
import { store } from "../Redux/store";
import axios from "axios";

export const MainContent = {
  name: "Herbal Life Rise",
  logo: logo,
  logo1: logo1,
  email: "info@herbaliferise.in"
};

export const backendConfig = {
  // base: "http://192.168.1.57:6067/api",
  // origin: "http://192.168.1.57:6067",

  // base: "https://0pqstr5s-6067.inc1.devtunnels.ms/api",
  // origin: "https://0pqstr5s-6067.inc1.devtunnels.ms/",


  // base: "https://adm.api.smartchainstudio.in/api",
  // origin: "https://adm.api.smartchainstudio.in",
  
  // base: "http://localhost:6069/api",
  // base:"https://herbaliferise-backend-main-36e7.onrender.com/api",
  // origin: "https://herbaliferise-backend-main-36e7.onrender.com/",

  // origin: "api.herbaliferuse.in",
  // base: "api.herbaliferuse.in/api",
  origin: "https://api.herbaliferise.in/",
  base: "https://api.herbaliferise.in/api",
};

export const backendConfig1 = {
  //  origin: "https://herbaliferise-backend-main-36e7.onrender.com",

  // origin: "http://localhost:6069",

  // origin: "https://adm.api.smartchainstudio.in",
  // origin: "http://localhost:6067/api",
};


export const Axios = axios.create({
  baseURL: backendConfig.base,
  withCredentials: true,
});

Axios.interceptors.request.use(
  (config) => {
    const state = store.getState();
    const token = state?.auth?.token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
