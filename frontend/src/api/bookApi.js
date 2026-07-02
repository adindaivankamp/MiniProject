import axiosInstance from "./axiosInstance";

export const getBooksApi = async () => {
  const response = await axiosInstance.get("/books");
  return response.data;
};

export const createBookApi = async (data) => {
  const response = await axiosInstance.post("/books", data);
  return response.data;
};

export const updateBookApi = async (id, data) => {
  const response = await axiosInstance.put(`/books/${id}`, data);
  return response.data;
};

export const deleteBookApi = async (id) => {
  const response = await axiosInstance.delete(`/books/${id}`);
  return response.data;
};