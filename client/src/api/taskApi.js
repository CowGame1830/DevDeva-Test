import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const fetchTasks = async (params) => {
  const response = await axios.get(`${API_BASE_URL}/tasks`, { params });
  return response.data;
};

export const createTask = async (taskData) => {
  const response = await axios.post(`${API_BASE_URL}/tasks`, taskData);
  return response.data;
};

export const updateTask = async (id, taskData) => {
  const response = await axios.put(`${API_BASE_URL}/tasks/${id}`, taskData);
  return response.data;
};

export const deleteTask = async (id) => {
  await axios.delete(`${API_BASE_URL}/tasks/${id}`);
};
