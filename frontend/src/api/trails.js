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
    getTrails: async (status, supplier, date) => {
        const response = await api.get('/trails', {
            params: {
                status: status,
                supplier: supplier,
                date: date
            }
        });
        return response.data;
    }
}