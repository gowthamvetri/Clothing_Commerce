import api from '../config/api';

export const addressService = {
  getAll: () => api.get('/users/addresses'),
  add: (data) => api.post('/users/addresses', data),
  update: (id, data) => api.patch(`/users/addresses/${id}`, data),
  delete: (id) => api.delete(`/users/addresses/${id}`),
  setDefault: (id) => api.patch(`/users/addresses/${id}/default`),
};

export default addressService;
