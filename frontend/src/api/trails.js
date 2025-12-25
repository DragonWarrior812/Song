import api from './axios';

export const trailsAPI = {
    getStatuses: async () => {
        const response = await api.get('/trails/statuses');
        return response.data;
    },
    getSuppliers: async () => {
        const response = await api.get('/trails/suppliers');
        return response.data;
    },
}