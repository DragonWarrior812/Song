import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useEmployeeStore = create(
    persist(
        (set) => ({
            employees: [],
            setEmployeesStore: (employees) => set({ employees }),
            clearEmployees: () => set({ employees: [] })// localStorage.removeItem('employee-storage')
        }),
        {
            name: 'employee-storage'
        }
    )
);
