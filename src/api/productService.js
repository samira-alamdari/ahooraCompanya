import { axiosInstance } from './axiosInstance';

export const getProducts = async () => {
  try {
    const response = await axiosInstance.get('/products');
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to fetch products.');
  }
};

export const deleteProduct = async (id) => {
    await axiosInstance.delete(`/products/${id}`);
    return id;
};