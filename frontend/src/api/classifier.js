import api from './axios';

export const classifierAPI = {
    createClassifier: async (classifier) => {
        const response = await api.post('/classifier', classifier);
        return response.data;
    },
    getEmployees: async () => {
        const response = await api.get('/classifier/employees');
        return response.data;
    },
    getClaProcesses: async () => {
        const response = await api.get('/classifier/getClaProcesses');
        return response.data;
    },
    getClaCategories: async () => {
        const response = await api.get('/classifier/getClaCategories');
        return response.data;
    },
    getClassifiers: async (params) => {
        const response = await api.get(`/classifier`, {
            params: {
                startDate: params.startDate,
                endDate: params.endDate,
                employeeId: params.employeeId
            }
        });
        return response.data;
    },
    updateClassifier: async (classifier) => {
        const response = await api.put('/classifier', classifier);
        return response.data;
    },
}

export default classifierAPI;