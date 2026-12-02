import axios from "axios";
import { apiUrl } from "../utils/api";

const API_URL = apiUrl("/api/products");

export const getProducts = async (search = "") => {
  const params = search.trim() ? { search: search.trim() } : {};
  const response = await axios.get(API_URL, { params });
  return response.data;
};
