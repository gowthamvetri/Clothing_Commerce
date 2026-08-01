import api from '../config/api';

export const wishlistService = {
  get: () => api.get('/wishlist'),
  add: (data) => api.post('/wishlist', data),
  remove: (itemId) => api.delete(`/wishlist/${itemId}`),
};

export default wishlistService;
