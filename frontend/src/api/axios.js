import axios from 'axios'
import { useAuthStore } from '../store/authStore'

//const API_URL = import.meta.env.VITE_API_URL || 'http://135.181.66.174:5000/api';
const API_URL = import.meta.env.VITE_API_URL || 'https://outfit.netragon.online/api';
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

//add token to requests
api.interceptors.request.use((config) => {
    const token = useAuthStore.getState().token;
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

//Handle unauthorized responses
api.interceptors.response.use((response) => {
    return response;
}, (error) => {
    if(error.response?.status === 401 || error.response?.status === 403) {
        useAuthStore.getState().logout();
        window.location.href = '/login';
    }
    return Promise.reject(error);
});

export default api;