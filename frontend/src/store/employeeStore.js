import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useEmployeeStore = create(
    persist(
        (set) => ({
            employees: [],
            setEmployees: (employees) => set({ employees })
        }),
        {
            name: 'employee-storage'
        }
    )
);
