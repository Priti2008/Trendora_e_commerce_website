import axios from "axios";
import { apiUrl } from "../utils/api";

export const createOrder = async (orderData) => {
  const response = await axios.post(apiUrl("/api/orders"), orderData);
  return response.data;
};

export const getOrders = async () => {
  const response = await axios.get(apiUrl("/api/admin/orders"));
  return response.data;
};