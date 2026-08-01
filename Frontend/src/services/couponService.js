import api from '../config/api';

export const couponService = {
  validate: (code, orderAmount) => api.post('/coupons/validate', { code, orderAmount }),
  getAll: () => api.get('/coupons'),
  getById: (id) => api.get(`/coupons/${id}`),
  create: (data) => api.post('/coupons', data),
  update: (id, data) => api.patch(`/coupons/${id}`, data),
  delete: (id) => api.delete(`/coupons/${id}`),
};

export default couponService;
