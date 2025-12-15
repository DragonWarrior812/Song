import api from './axios';

export const categoryAPI = {
    getCategories: async () => {
        const response = await api.get('/categories');
        return response.data;
    },
    createCategory: async (category) => {
        const response = await api.post('/categories', category);
        return response.data;
    },
    updateCategory: async (category) => {
        const response = await api.put('/categories', category);
        return response.data;
    },
    deleteCategory: async (id) => {
        const response = await api.delete(`/categories/${id}`);
        return response.data;
    },
}
