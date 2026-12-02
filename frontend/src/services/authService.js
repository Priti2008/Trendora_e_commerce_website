import axios from "axios";
import { apiUrl } from "../utils/api";

export const registerUser = (userData) => {
  return axios.post(apiUrl("/api/register"), userData);
};

export const loginUser = (userData) => {
  return axios.post(apiUrl("/api/login"), userData);
};