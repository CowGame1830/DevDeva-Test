import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const fetchGraphData = async () => {
  const response = await axios.get(`${API_BASE_URL}/graph-data`);
  return response.data;
};
