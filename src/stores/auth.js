import { create } from 'zustand';
export const useAuthStore = create((set) => ({
    user: {
        id: '1',
        name: 'Demo Instructor',
        email: 'instructor@example.com',
        role: 'instructor',
    },
    isAuthenticated: true,
    login: (userData) => {
        // Mock login - in production, call auth API
        set({
            user: {
                id: '1',
                name: userData.email.split('@')[0],
                email: userData.email,
                role: 'instructor',
            },
            isAuthenticated: true,
        });
    },
    logout: () => {
        set({
            user: {
                id: '',
                name: '',
                email: '',
                role: 'instructor',
            },
            isAuthenticated: false,
        });
    },
}));
