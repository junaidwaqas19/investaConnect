import axios from "axios";

//instance base url setup 
const baseURl = process.env.REACT_APP_SERVER_URL_DEV


const axiosClient = axios.create({
  baseURL: baseURl
});

axiosClient.interceptors.request.use((config) => {
  if (localStorage.getItem("ACCESS_TOKEN")) {
    // Bearer token Decryption
    const token = localStorage.getItem("ACCESS_TOKEN");
    config.headers.Authorization = `Bearer ${token}`;
    config.headers.responseType = "blob";
  }
  console.log('working')
  return config;
});

axiosClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const { response } = error;
    if (response.status === 401) {
      localStorage.removeItem("ACCESS_TOKEN");
      localStorage.removeItem("user");
    } else if (response.status === 404) {
      //Show not found
    }

    throw error;
  }
);

export default axiosClient;
