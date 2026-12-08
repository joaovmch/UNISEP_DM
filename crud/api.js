import axios from "axios";

const api = axios.create({
    baseURL: "http://172.17.3.118:8082",
});
 
export default api;