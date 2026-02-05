import axios from "axios";

const axiosInstance = axios.create({
  baseURL: 'https://api.metasalt.io/prod/'
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      if (window.location.href !== "/session/signin")
        window.location.href = "/session/signin";
    }
    if (error.response && error.response.status === 403) {
      if (window.location.href !== "/session/signin")
        window.location.href = "/session/signin";
    }
    Promise.reject(error.response || "Something went wrong!");
  }
);

export default axiosInstance;
