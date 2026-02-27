import axios from 'axios';

export const API_URL = 'http://localhost:8000';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to attach the token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('access_token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add a response interceptor to handle 401 errors (optional but good practice)
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        if (error.response && error.response.status === 401) {
            // Handle token expiration or unauthorized access (e.g., redirect to login)
            localStorage.removeItem('access_token');
            // window.location.href = '/login'; // Optional: Redirect immediately
        }
        return Promise.reject(error);
    }
);

export const authService = {
    register: async (userData) => {
        const response = await api.post('/auth/register', userData);
        return response.data;
    },
    login: async (credentials) => {
        const response = await api.post('/auth/login', credentials);
        if (response.data.access_token) {
            localStorage.setItem('access_token', response.data.access_token);
            if (response.data.refresh_token) {
                localStorage.setItem('refresh_token', response.data.refresh_token);
            }
        }
        return response.data;
    },
    logout: () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        // Call server-side logout if needed, but usually client-side is enough for JWT
    },
    getCurrentUser: async () => {
        const response = await api.get('/auth/me');
        return response.data;
    },
};

export const complaintService = {
    createComplaint: async (startData) => {
        const response = await api.post('/complaints/', startData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },
    getMyComplaints: async () => {
        const response = await api.get('/complaints/my');
        return response.data;
    },
    getAllComplaints: async () => {
        const response = await api.get('/complaints/');
        return response.data;
    },
    getComplaint: async (id) => {
        const response = await api.get(`/complaints/${id}`);
        return response.data;
    },
    updateStatus: async (id, status) => {
        const response = await api.patch(`/complaints/${id}/status?status=${status}`);
        return response.data;
    },
    elaborateComplaint: async (data) => {
        const response = await api.post('/complaints/elaborate', data, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },

    // Department Officer APIs
    getDepartmentComplaints: async (status, priority) => {
        const params = new URLSearchParams();
        if (status) params.append('status', status);
        if (priority) params.append('priority', priority);
        const response = await api.get(`/department/complaints?${params.toString()}`);
        return response.data;
    },
    getDepartmentMasterTickets: async (status, priority) => {
        const params = new URLSearchParams();
        if (status) params.append('status', status);
        // if (priority) params.append('priority', priority); // Backend didn't implement priority filter for Master yet, but safe to ignore or add later
        const response = await api.get(`/department/master-tickets?${params.toString()}`);
        return response.data;
    },
    getMasterTicketComplaints: async (masterId) => {
        const response = await api.get(`/department/master-tickets/${masterId}/complaints`);
        return response.data;
    },
    updateMasterTicketStatus: async (id, status) => {
        const response = await api.patch(`/department/master-tickets/${id}/status?status=${status}`);
        return response.data;
    },
    getDepartmentWorkers: async () => {
        const response = await api.get('/department/workers');
        return response.data;
    },
    createWorker: async (workerData) => {
        const response = await api.post('/department/workers', workerData);
        return response.data;
    },
    deleteWorker: async (workerId) => {
        const response = await api.delete(`/department/workers/${workerId}`);
        return response.data;
    },
    assignWorker: async (ticketId, workerId) => {
        const response = await api.put(`/department/master-tickets/${ticketId}/assign`, { worker_id: workerId });
        return response.data;
    },
    uploadImage: async (file) => {
        const formData = new FormData();
        formData.append('file', file);
        const response = await api.post('/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },
    updateResolution: async (id, status) => {
        // Re-using existing status update logic but routed correctly if needed
        // The backend `department_routes` has `PATCH /department/complaints/{id}/status`
        const response = await api.patch(`/department/complaints/${id}/status?status=${status}`);
        return response.data;
    },

    // Master Admin APIs
    getAdminComplaints: async (filters = {}) => {
        const params = new URLSearchParams();
        Object.keys(filters).forEach(key => {
            if (filters[key]) params.append(key, filters[key]);
        });
        const response = await api.get(`/admin/complaints?${params.toString()}`);
        return response.data;
    },
    getUsers: async () => {
        const response = await api.get('/admin/users');
        return response.data;
    },
    adminOverride: async (id, data) => {
        const params = new URLSearchParams();
        if (data.department) params.append('department', data.department);
        if (data.priority) params.append('priority', data.priority);
        if (data.status) params.append('status', data.status);

        const response = await api.put(`/admin/complaints/${id}/override?${params.toString()}`);
        return response.data;
    }
};


export default api;
