// Authentication Utility Functions

/**
 * Store JWT token in localStorage
 */
function setToken(token) {
    localStorage.setItem('jwt_token', token);
}

/**
 * Get JWT token from localStorage
 */
function getToken() {
    return localStorage.getItem('jwt_token');
}

/**
 * Store user data in localStorage
 */
function setUserData(userData) {
    localStorage.setItem('user_data', JSON.stringify(userData));
}

/**
 * Get user data from localStorage
 */
function getUserData() {
    const userData = localStorage.getItem('user_data');
    return userData ? JSON.parse(userData) : null;
}

/**
 * Remove token and user data, then redirect to login
 */
function logout() {
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('user_data');
    window.location.href = 'index.html';
}

/**
 * Check if user is authenticated
 */
function isAuthenticated() {
    const token = getToken();
    const userData = getUserData();

    // Need both token and user data
    if (!token || !userData) {
        return false;
    }

    return true;
}

/**
 * Get current user info from localStorage
 */
function getUserInfo() {
    return getUserData();
}

/**
 * Get current user role
 */
function getUserRole() {
    const userData = getUserData();
    return userData ? userData.role : null;
}

/**
 * Get current user ID
 */
function getUserId() {
    const userData = getUserData();
    return userData ? userData.id : null;
}

/**
 * Check if user has required role
 */
function hasRole(allowedRoles) {
    const role = getUserRole();
    return allowedRoles.includes(role);
}

/**
 * Redirect to login if not authenticated
 */
function requireAuth() {
    if (!isAuthenticated()) {
        window.location.href = 'index.html';
        return false;
    }
    return true;
}

/**
 * Require specific roles, redirect if not authorized
 */
function requireRole(allowedRoles) {
    if (!requireAuth()) return false;

    if (!hasRole(allowedRoles)) {
        showAlert('error', 'You do not have permission to access this page');
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
        return false;
    }
    return true;
}

/**
 * Redirect to dashboard if already authenticated
 */
function redirectIfAuthenticated() {
    if (isAuthenticated()) {
        window.location.href = 'dashboard.html';
    }
}
