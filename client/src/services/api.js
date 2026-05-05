import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Notes API
export const notesAPI = {
  getAll: () => axios.get(`${API_URL}/notes`),
  getById: (id) => axios.get(`${API_URL}/notes/${id}`),
  getByCategory: (categoryId) => axios.get(`${API_URL}/notes/category/${categoryId}`),
  getByTag: (tag) => axios.get(`${API_URL}/notes/tag/${tag}`),
  create: (note) => axios.post(`${API_URL}/notes`, note),
  update: (id, note) => axios.put(`${API_URL}/notes/${id}`, note),
  delete: (id) => axios.delete(`${API_URL}/notes/${id}`),
  getAllTags: () => axios.get(`${API_URL}/notes/tags/all`),
};

// Categories API
export const categoriesAPI = {
  getAll: () => axios.get(`${API_URL}/categories`),
  getById: (id) => axios.get(`${API_URL}/categories/${id}`),
  create: (category) => axios.post(`${API_URL}/categories`, category),
  update: (id, category) => axios.put(`${API_URL}/categories/${id}`, category),
  delete: (id) => axios.delete(`${API_URL}/categories/${id}`),
};
