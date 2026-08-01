import api from '../config/api';

export const bannerService = {
  getActive: () => api.get('/banners'),
  getAllAdmin: () => api.get('/banners/admin'),
  create: (data) => api.post('/banners/admin', data),
  update: (id, data) => api.patch(`/banners/admin/${id}`, data),
  delete: (id) => api.delete(`/banners/admin/${id}`),
};

export default bannerService;
