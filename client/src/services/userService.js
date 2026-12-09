import api from "./api";

export const getUserById = async (idUser) => {
  const response = await api.get(`/users/${idUser}`);
  return response.data;
};