const API_URL = 'https://localhost:7299/api';

const api = {
    async request(endpoint, options = {}) {
        const token = localStorage.getItem('token');
        const headers = {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
            ...options.headers,
        };

        try {
            const response = await fetch(`${API_URL}${endpoint}`, {
                ...options,
                headers,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Greška prilikom zahteva');
            }

            return data;
        } catch (error) {
            throw error;
        }
    },

    auth: {
        register: (data) => api.request('/auth/register', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
        login: (data) => api.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
        googleLogin: (idToken) => api.request('/auth/google', {
            method: 'POST',
            body: JSON.stringify({ idToken }),
        }),
        verifyEmail: (token) => api.request('/auth/verify-email', {
            method: 'POST',
            body: JSON.stringify({ token }),
        }),
        resendVerification: (email) => api.request('/auth/resend-verification', {
            method: 'POST',
            body: JSON.stringify({ email }),
        }),
        forgotPassword: (email) => api.request('/auth/forgot-password', {
            method: 'POST',
            body: JSON.stringify({ email }),
        }),
        resetPassword: (token, newPassword, confirmNewPassword) => api.request('/auth/reset-password', {
            method: 'POST',
            body: JSON.stringify({ token, newPassword, confirmNewPassword }),
        }),
    },

    secrets: {
        getAll: (params) => {
            const query = new URLSearchParams(params).toString();
            return api.request(`/secrets?${query}`);
        },
        getById: (id) => api.request(`/secrets/${id}`),
        create: (data) => api.request('/secrets', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
        update: (id, data) => api.request(`/secrets/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        }),
        delete: (id) => api.request(`/secrets/${id}`, {
            method: 'DELETE',
        }),
        decrypt: (id) => api.request(`/secrets/${id}/decrypt`),
        
        // NOVI - Pravilni export sa proper headers
        exportCsv: async () => {
            const token = localStorage.getItem('token');
            try {
                const response = await fetch(`${API_URL}/secrets/export/csv`, {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });

                if (!response.ok) {
                    throw new Error('Export neuspešan');
                }

                // Preuzimanje fajla
                const blob = await response.blob();
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `secrets-export-${new Date().toISOString().split('T')[0]}.csv`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                window.URL.revokeObjectURL(url);
            } catch (error) {
                alert('Greška pri exportovanju: ' + error.message);
            }
        },
        
        exportTxt: async () => {
            const token = localStorage.getItem('token');
            try {
                const response = await fetch(`${API_URL}/secrets/export/txt`, {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });

                if (!response.ok) {
                    throw new Error('Export neuspešan');
                }

                // Preuzimanje fajla
                const blob = await response.blob();
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `secrets-export-${new Date().toISOString().split('T')[0]}.txt`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                window.URL.revokeObjectURL(url);
            } catch (error) {
                alert('Greška pri exportovanju: ' + error.message);
            }
        },
    },
};

export default api;