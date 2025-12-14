import { create } from 'zustand';

export const useEmployeeStore = create((set) => ({
    employees: [],
    setEmployees: (employees) => set({ employees }),
}));