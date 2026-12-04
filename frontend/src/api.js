import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// Attach customer token for user/cart requests and admin token for admin/write requests
API.interceptors.request.use(
  (config) => {
    const method = config.method ? config.method.toLowerCase() : 'get';
    const url = config.url || '';
    const isWriteRequest = ['post', 'put', 'delete'].includes(method);
    const isAdminRoute =
      url.startsWith('/admin') ||
      (isWriteRequest && (url.startsWith('/categories') || url.startsWith('/products')));

    const token = isAdminRoute
      ? localStorage.getItem('adminToken')
      : localStorage.getItem('token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

API.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data?.errors?.map((e) => e.msg).join(', ') ||
      error.message ||
      'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

export const registerUser = (data) => API.post('/auth/register', data);
export const loginUser = (data) => API.post('/auth/login', data);
export const getProfile = () => API.get('/auth/profile');

export const adminLogin = (data) => API.post('/admin/login', data);
export const getAdminProfile = () => API.get('/admin/profile');

export const getCategories = () => API.get('/categories');
export const getCategory = (id) => API.get(`/categories/${id}`);
export const createCategory = (data) => API.post('/categories', data);
export const updateCategory = (id, data) => API.put(`/categories/${id}`, data);
export const deleteCategory = (id) => API.delete(`/categories/${id}`);

export const getProducts = (categoryId) => {
  const params = categoryId ? { category: categoryId } : {};
  return API.get('/products', { params });
};
export const getProductsByCategory = (categoryId) =>
  API.get(`/products/category/${categoryId}`);
export const getProduct = (id) => API.get(`/products/${id}`);
export const createProduct = (data) => API.post('/products', data);
export const updateProduct = (id, data) => API.put(`/products/${id}`, data);
export const deleteProduct = (id) => API.delete(`/products/${id}`);

export const getCart = () => API.get('/cart');
export const addToCart = (productId, quantity) =>
  API.post('/cart/items', { productId, quantity });
export const updateCartItem = (itemId, quantity) =>
  API.patch(`/cart/items/${itemId}`, { quantity });
export const removeCartItem = (itemId) => API.delete(`/cart/items/${itemId}`);
export const clearCart = () => API.delete('/cart');

export default API;
