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
    getClassifiers: async (date) => {
        const response = await api.get(`/classifier`, {
            params: {
                startDate: date.startDate,
                endDate: date.endDate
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