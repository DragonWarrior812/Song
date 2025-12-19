import api from './axios';

export const employeeAPI = {
    createEmployee: async (employee) => {
        const response = await api.post('/employees', employee);
        return response.data;
    },
    getEmployees: async () => {
        const response = await api.get('/employees');
        return response.data;
    },
    updateEmployee: async (employee) => {
        const response = await api.put('/employees', employee);
        return response.data;
    },
    deleteEmployee: async (id) => {
        const response = await api.delete(`/employees/${id}`);
        return response.data;
    },
}