import api from './axios';

export const productAPI = {
    getProducts: async (params) => {
        const response = await api.get(`/products`, {
            params: {
                    startDate: params.startDate,
                    endDate: params.endDate,
                    employeeId: params.employeeId
                }
            });
        return response.data;
    },
    getCategories: async () => {
        const response = await api.get(`/products/categories`);
        return response.data;
    },
    createProduct: async (product) => {
        const response = await api.post(`/products`, product);
        return response.data;
    },
    updateProduct: async (product) => {
        const response = await api.put(`/products/${product.id}`, product);
        return response.data;
    },
    deleteProduct: async (id) => {
        const response = await api.delete(`/products/${id}`);
        return response.data;
    },
}