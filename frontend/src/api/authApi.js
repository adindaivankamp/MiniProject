import axiosInstance from "./axiosInstance";

export const loginApi = async (data) => {
  const response = await axiosInstance.post("/login", data);
  return response.data;
};