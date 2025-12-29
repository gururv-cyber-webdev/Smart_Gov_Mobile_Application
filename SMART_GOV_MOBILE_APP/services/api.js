import axios from 'axios';

const api = axios.create({
  baseURL: 'http://192.168.68.127:5000/api', // change to your backend IP and port
});

export default api;
