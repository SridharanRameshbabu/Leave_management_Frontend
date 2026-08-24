// API Service Layer

/**
 * Make API call with automatic JWT token handling
 */
async function apiCall(endpoint, method = 'GET', data = null, isFormData = false) {
    const url = `${API_BASE_URL}${endpoint}`;
    const token = getToken();

    const headers = {};

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    if (!isFormData && data) {
        headers['Content-Type'] = 'application/json';
    }

    const options = {
        method,
        headers
    };

    if (data) {
        if (isFormData) {
            options.body = data; // FormData for file uploads
        } else {
            options.body = JSON.stringify(data);
        }
    }

    try {
        const response = await fetch(url, options);

        // Handle 401 Unauthorized - token expired or invalid
        if (response.status === 401) {
            showAlert('error', 'Session expired. Please login again.');
            setTimeout(() => logout(), 1500);
            throw new Error('Unauthorized');
        }

        // Parse JSON response
        const responseData = await response.json();

        // Handle error responses
        if (!response.ok) {
            throw new Error(responseData.message || responseData.error || 'API request failed');
        }

        return responseData;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

/**
 * Authentication API calls
 */
const AuthAPI = {
    login: (email, password) => apiCall('/auth/login', 'POST', { email, password }),
    signup: (userData) => apiCall('/auth/signup', 'POST', userData),
    getMe: () => apiCall('/auth/me', 'GET'),
    forgotPassword: (email) => apiCall('/auth/forgot-password', 'POST', { email }),
    verifyOtp: (email, otp) => apiCall('/auth/verify-otp', 'POST', { email, otp }),
    resetPassword: (email, newPassword) => apiCall('/auth/reset-password', 'POST', { email, newPassword })
};

/**
 * User Management API calls
 */
const UserAPI = {
    create: (formData) => apiCall('/users/create', 'POST', formData, true),
    getAll: () => apiCall('/users/all-employee', 'GET'),
    getById: (id) => apiCall(`/users/get/${id}`, 'GET'),
    update: (id, formData) => apiCall(`/users/update/${id}`, 'PUT', formData, true),
    delete: (id) => apiCall(`/users/delete/${id}`, 'DELETE'),
    updateOwnProfile: (formData) => apiCall('/users/update-own-profile', 'POST', formData, true),
    getStatusBoard: () => apiCall('/users/status-board', 'GET')
};

/**
 * Leave Request API calls
 */
const LeaveAPI = {
    apply: (leaveData) => apiCall('/leave-requests/apply', 'POST', leaveData),
    getMyRequests: () => apiCall('/leave-requests/my-requests', 'GET'),
    getPending: () => apiCall('/leave-requests/pending', 'GET'),
    updateStatus: (id, formData) => apiCall(`/leave-requests/status/${id}`, 'PUT', formData, true),
    submitMedical: (formData) => apiCall('/leave-requests/medical-submission', 'POST', formData, true)
};

/**
 * Leave Policy API calls
 */
const PolicyAPI = {
    create: (policyData) => apiCall('/leave-policies/create', 'POST', policyData),
    getAll: () => apiCall('/leave-policies/all', 'GET'),
    getById: (id) => apiCall(`/leave-policies/get/${id}`, 'GET'),
    update: (id, policyData) => apiCall(`/leave-policies/update/${id}`, 'PUT', policyData),
    delete: (id) => apiCall(`/leave-policies/delete/${id}`, 'DELETE')
};

/**
 * Leave Balance API calls
 */
const BalanceAPI = {
    allocate: (employeeId, balanceData) => apiCall(`/leave-balance/allocate/${employeeId}`, 'POST', balanceData),
    getMy: () => apiCall('/leave-balance/me', 'GET'),
    getEmployee: (employeeId) => apiCall(`/leave-balance/employee/${employeeId}`, 'GET'),
    update: (employeeId, balanceData) => apiCall(`/leave-balance/update/${employeeId}`, 'PUT', balanceData)
};

/**
 * Company Settings API calls
 */
const SettingsAPI = {
    get: () => apiCall('/company-settings', 'GET'),
    update: (settingsData) => apiCall('/company-settings', 'PUT', settingsData)
};
