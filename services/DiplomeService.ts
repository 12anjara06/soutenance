import axios from "axios";

const API_URL = "http://localhost:5000"; // ou l'IP de ton PC si Expo Go sur mobile

export const getDiplomes = async () => {
  const res = await axios.get(`${API_URL}/diplomes`);
  return res.data;
};

export const addDiplome = async (diplome: any) => {
  const res = await axios.post(`${API_URL}/diplomes`, diplome);
  return res.data;
};

export const updateDiplome = async (id: number, diplome: any) => {
  const res = await axios.put(`${API_URL}/diplomes/${id}`, diplome);
  return res.data;
};

export const deleteDiplome = async (id: number) => {
  const res = await axios.delete(`${API_URL}/diplomes/${id}`);
  return res.data;
};
