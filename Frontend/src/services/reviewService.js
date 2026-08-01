import api from '../config/api';

export const reviewService = {
  getAll: (params) => api.get('/reviews', { params }),
  getAllAdmin: () => api.get('/reviews/admin'),
  create: (data) => api.post('/reviews', data),
  update: (id, data) => api.patch(`/reviews/${id}`, data),
  delete: (id) => api.delete(`/reviews/${id}`),
  updateStatus: (id, status) => api.patch(`/reviews/${id}/status`, { status }),
};

export default reviewService;
