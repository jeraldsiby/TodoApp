import axios from 'axios';

const API_URL = 'http://localhost:6001/api/todos';

const todoApi = {
  getAll: () => axios.get(API_URL),
  getById: (id) => axios.get(`${API_URL}/${id}`),
  create: (todo) => axios.post(API_URL, todo),
  update: (id, todo) => axios.put(`${API_URL}/${id}`, todo),
  delete: (id) => axios.delete(`${API_URL}/${id}`),
};

export default todoApi;
